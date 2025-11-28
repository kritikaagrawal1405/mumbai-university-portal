const express = require('express');
const multer = require('multer');
const pdfParse = require('pdf-parse');
const path = require('path');
const fs = require('fs').promises;
const mongoose = require('mongoose');
const Conversation = require('../models/Conversation');
const aiService = require('../services/aiService');

const router = express.Router();

// In-memory storage for conversations when MongoDB is not available
const inMemoryConversations = new Map();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['application/pdf', 'text/plain', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PDF, TXT, DOC, and DOCX files are allowed.'));
    }
  }
});

// Get user's conversations (simplified without authentication)
router.get('/conversations', async (req, res) => {
  try {
    // Check if we're using MongoDB
    if (mongoose.connection.readyState === 1) {
      const conversations = await Conversation.find({ 
        isActive: true 
      })
      .sort({ updatedAt: -1 })
      .select('title messages context createdAt updatedAt');

      res.json(conversations);
    } else {
      // Return in-memory conversations
      const conversations = Array.from(inMemoryConversations.values())
        .filter(conv => conv.isActive)
        .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
      
      res.json(conversations);
    }
  } catch (error) {
    console.error('Get conversations error:', error);
    res.status(500).json({ message: 'Failed to get conversations' });
  }
});

// Get specific conversation
router.get('/conversations/:id', async (req, res) => {
  try {
    // Check if we're using MongoDB
    if (mongoose.connection.readyState === 1) {
      const conversation = await Conversation.findOne({
        _id: req.params.id
      });

      if (!conversation) {
        return res.status(404).json({ message: 'Conversation not found' });
      }

      res.json(conversation);
    } else {
      // Check in-memory storage
      const conversation = inMemoryConversations.get(req.params.id);
      if (!conversation) {
        return res.status(404).json({ message: 'Conversation not found' });
      }
      res.json(conversation);
    }
  } catch (error) {
    console.error('Get conversation error:', error);
    res.status(500).json({ message: 'Failed to get conversation' });
  }
});

// Create new conversation
router.post('/conversations', async (req, res) => {
  try {
    const { title } = req.body;
    
    // Check if we're using MongoDB
    if (mongoose.connection.readyState === 1) {
      const conversation = new Conversation({
        title: title || 'New Conversation'
      });

      await conversation.save();
      res.status(201).json(conversation);
    } else {
      // Use in-memory storage
      const id = Date.now().toString();
      const conversation = {
        _id: id,
        id: id,
        title: title || 'New Conversation',
        messages: [],
        context: {},
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      
      inMemoryConversations.set(id, conversation);
      res.status(201).json(conversation);
    }
  } catch (error) {
    console.error('Create conversation error:', error);
    res.status(500).json({ message: 'Failed to create conversation' });
  }
});

// Send message
router.post('/conversations/:id/messages', async (req, res) => {
  try {
    const { content } = req.body;
    const conversationId = req.params.id;

    // Validate input
    if (!content || typeof content !== 'string' || content.trim().length === 0) {
      return res.status(400).json({ message: 'Message content is required' });
    }

    let conversation;
    
    // Check if we're using MongoDB
    if (mongoose.connection.readyState === 1) {
      // Find conversation
      conversation = await Conversation.findOne({
        _id: conversationId
      });

      if (!conversation) {
        return res.status(404).json({ message: 'Conversation not found' });
      }
    } else {
      // Check in-memory storage
      conversation = inMemoryConversations.get(conversationId);
      if (!conversation) {
        return res.status(404).json({ message: 'Conversation not found' });
      }
    }

    const trimmedContent = content.trim();

    // Add user message
    const userMessage = {
      role: 'user',
      content: trimmedContent,
      timestamp: new Date()
    };
    
    if (mongoose.connection.readyState === 1) {
      await conversation.addMessage('user', trimmedContent);
    } else {
      conversation.messages.push(userMessage);
      conversation.updatedAt = new Date();
    }

    // If this is the first message, generate a title
    if (conversation.messages.length === 1) {
      try {
        const generatedTitle = await aiService.generateConversationTitle(trimmedContent);
        conversation.title = generatedTitle;
        if (mongoose.connection.readyState === 1) {
          await conversation.save();
        }
      } catch (error) {
        console.error('Error generating title:', error);
        // Continue even if title generation fails
      }
    }

    // Generate AI response
    const startTime = Date.now();
    const aiResponse = await aiService.generateResponse(
      trimmedContent,
      { ...conversation, startTime }
    );

    // Add AI response
    const aiMessage = {
      role: 'assistant',
      content: aiResponse.content,
      timestamp: new Date(),
      metadata: aiResponse.metadata
    };
    
    if (mongoose.connection.readyState === 1) {
      await conversation.addMessage('assistant', aiResponse.content, aiResponse.metadata);
      // Get updated conversation with all messages
      const updatedConversation = await Conversation.findById(conversationId);
      res.json({
        success: true,
        conversation: updatedConversation,
        userMessage,
        aiMessage
      });
    } else {
      conversation.messages.push(aiMessage);
      conversation.updatedAt = new Date();
      inMemoryConversations.set(conversationId, conversation);
      res.json({
        success: true,
        conversation,
        userMessage,
        aiMessage
      });
    }
  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({ message: 'Failed to send message' });
  }
});

// Upload and analyze document
router.post('/documents/analyze', upload.single('document'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const filePath = req.file.path;
    const fileType = req.file.mimetype;
    let documentText = '';

    try {
      // Extract text based on file type
      if (fileType === 'application/pdf') {
        const pdfBuffer = await fs.readFile(filePath);
        const pdfData = await pdfParse(pdfBuffer);
        documentText = pdfData.text;
      } else if (fileType === 'text/plain') {
        documentText = await fs.readFile(filePath, 'utf8');
      } else {
        // For DOC/DOCX files, you might need additional libraries like mammoth
        return res.status(400).json({ message: 'Document type not supported for analysis' });
      }

      // Analyze document with AI
      const analysis = await aiService.analyzeDocument(documentText, fileType);

      // Clean up uploaded file
      await fs.unlink(filePath);

      res.json({
        analysis,
        documentType: fileType,
        extractedText: documentText.substring(0, 500) + '...' // Preview of extracted text
      });
    } catch (parseError) {
      console.error('Document parsing error:', parseError);
      // Clean up file on error
      try {
        await fs.unlink(filePath);
      } catch (unlinkError) {
        console.error('File cleanup error:', unlinkError);
      }
      res.status(400).json({ message: 'Failed to parse document' });
    }
  } catch (error) {
    console.error('Document analysis error:', error);
    res.status(500).json({ message: 'Failed to analyze document' });
  }
});

// Test AI service directly (no database required)
router.post('/test-ai', async (req, res) => {
  try {
    const { content } = req.body;
    
    if (!content || typeof content !== 'string' || content.trim().length === 0) {
      return res.status(400).json({ message: 'Message content is required' });
    }
    
    // Generate AI response without database context
    const aiResponse = await aiService.generateResponse(
      content.trim(),
      { messages: [] } // Empty context
    );
    
    res.json({
      success: true,
      content: aiResponse.content,
      metadata: aiResponse.metadata
    });
  } catch (error) {
    console.error('AI test error:', error);
    res.status(500).json({ message: 'Failed to generate AI response' });
  }
});

module.exports = router;