const socketIo = require('socket.io');
const Conversation = require('../models/Conversation');
const aiService = require('../services/aiService');

let io;

const initializeSocket = (server) => {
  io = socketIo(server, {
    cors: {
      origin: process.env.CLIENT_URL || "http://localhost:3000",
      methods: ["GET", "POST"]
    }
  });

  io.on('connection', (socket) => {
    console.log(`Socket ${socket.id} connected`);

    // Handle joining conversation room
    socket.on('join_conversation', (conversationId) => {
      socket.join(`conversation_${conversationId}`);
      console.log(`Socket ${socket.id} joined conversation ${conversationId}`);
    });

    // Handle leaving conversation room
    socket.on('leave_conversation', (conversationId) => {
      socket.leave(`conversation_${conversationId}`);
      console.log(`Socket ${socket.id} left conversation ${conversationId}`);
    });

    // Handle real-time chat messages
    socket.on('send_message', async (data) => {
      console.log('Received send_message event:', data);
      try {
        const { conversationId, content } = data;
        
        // Validate input
        if (!conversationId || !content || typeof content !== 'string' || content.trim().length === 0) {
          console.error('Validation failed:', { conversationId, content, contentType: typeof content });
          socket.emit('error', { message: 'Invalid message data' });
          return;
        }
        
        // Find conversation
        const conversation = await Conversation.findOne({
          _id: conversationId
        });

        if (!conversation) {
          socket.emit('error', { message: 'Conversation not found' });
          return;
        }

        const trimmedContent = content.trim();

        // Add user message
        await conversation.addMessage('user', trimmedContent);

        // Emit user message to conversation room
        io.to(`conversation_${conversationId}`).emit('message_received', {
          role: 'user',
          content: trimmedContent,
          timestamp: new Date(),
          conversationId
        });

        // If this is the first message, generate a title
        if (conversation.messages.length === 1) {
          try {
            const generatedTitle = await aiService.generateConversationTitle(trimmedContent);
            conversation.title = generatedTitle;
            await conversation.save();
            
            // Emit title update to all clients
            io.to(`conversation_${conversationId}`).emit('conversation_title_updated', {
              conversationId,
              title: generatedTitle
            });
          } catch (error) {
            console.error('Error generating title:', error);
            // Continue even if title generation fails
          }
        }

        // Show typing indicator
        io.to(`conversation_${conversationId}`).emit('typing', { isTyping: true });

        // Generate AI response
        const startTime = Date.now();
        console.log('Generating AI response for message:', trimmedContent);
        const aiResponse = await aiService.generateResponse(
          trimmedContent,
          { ...conversation.toObject(), startTime }
        );
        console.log('AI response generated successfully');

        // Add AI response to conversation
        await conversation.addMessage('assistant', aiResponse.content, aiResponse.metadata);

        // Hide typing indicator
        io.to(`conversation_${conversationId}`).emit('typing', { isTyping: false });

        // Emit AI response to conversation room
        io.to(`conversation_${conversationId}`).emit('message_received', {
          role: 'assistant',
          content: aiResponse.content,
          timestamp: new Date(),
          conversationId,
          metadata: aiResponse.metadata
        });

      } catch (error) {
        console.error('Real-time message error:', error);
        console.error('Error stack:', error.stack);
        console.error('Error details:', {
          message: error.message,
          name: error.name,
          data: data
        });
        socket.emit('error', { message: 'Failed to send message' });
        
        // Hide typing indicator on error
        if (data && data.conversationId) {
          io.to(`conversation_${data.conversationId}`).emit('typing', { isTyping: false });
        }
      }
    });

    // Handle typing indicators
    socket.on('typing_start', (conversationId) => {
      socket.to(`conversation_${conversationId}`).emit('user_typing', {
        socketId: socket.id,
        isTyping: true
      });
    });

    socket.on('typing_stop', (conversationId) => {
      socket.to(`conversation_${conversationId}`).emit('user_typing', {
        socketId: socket.id,
        isTyping: false
      });
    });

    // Handle document analysis requests
    socket.on('analyze_document', async (data) => {
      try {
        const { documentText, documentType } = data;
        
        // Show processing indicator
        socket.emit('document_processing', { isProcessing: true });

        // Analyze document
        const analysis = await aiService.analyzeDocument(documentText, documentType);

        // Hide processing indicator
        socket.emit('document_processing', { isProcessing: false });

        // Send analysis results
        socket.emit('document_analysis', {
          analysis,
          documentType,
          timestamp: new Date()
        });

      } catch (error) {
        console.error('Document analysis error:', error);
        socket.emit('document_processing', { isProcessing: false });
        socket.emit('error', { message: 'Failed to analyze document' });
      }
    });

    // Handle disconnection
    socket.on('disconnect', () => {
      console.log(`Socket ${socket.id} disconnected`);
    });
  });

  return io;
};

module.exports = {
  initializeSocket
};
