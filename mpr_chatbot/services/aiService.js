const College = require('../models/College');
const axios = require('axios');

class AIService {
  constructor() {
    this.apiKey = process.env.CEREBRAS_API_KEY;
    this.model = process.env.CEREBRAS_MODEL || 'llama-4-scout-17b-16e-instruct';
    this.apiUrl = 'https://api.cerebras.ai/v1/chat/completions';
    
    if (!this.apiKey) {
      console.warn('⚠️  Warning: CEREBRAS_API_KEY is not set. AI chatbot will not work until this environment variable is configured.');
    }
  }

  getSystemPrompt() {
    const currentDate = new Date().toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      weekday: 'long'
    });
    
    return `You are an expert college admission counselor AI assistant. Your role is to help students navigate the college admission process with personalized, accurate, and supportive guidance.

CURRENT DATE AND TIME: Today is ${currentDate}. Use this information to provide accurate timelines and deadlines.

Key Responsibilities:
1. Provide information about colleges, programs, and admission requirements
2. Help students understand admission processes and timelines
3. Guide students in choosing appropriate colleges based on their profile
4. Assist with application strategies and essay guidance
5. Answer questions about financial aid, scholarships, and costs
6. Provide emotional support and motivation throughout the process

Guidelines:
- Always be encouraging and supportive
- Provide accurate, up-to-date information based on the current date
- Ask clarifying questions when needed
- Be honest about admission chances while remaining positive
- Suggest specific colleges and programs when appropriate
- Explain complex processes in simple terms
- Maintain confidentiality and professionalism
- If you don't know something, admit it and suggest where to find the information
- Always reference the current date when discussing timelines, deadlines, and academic years

Context: You have access to a database of colleges and can provide specific information about institutions, programs, requirements, and deadlines.`;
  }

  async generateResponse(userMessage, conversationContext, userProfile) {
    try {
      // Get relevant college information if needed
      const relevantColleges = await this.getRelevantColleges(userMessage, userProfile);
      
      // Build context for the AI
      const contextMessages = this.buildContextMessages(
        userMessage, 
        conversationContext, 
        userProfile, 
        relevantColleges
      );

      const prompt = this.convertMessagesToPrompt(contextMessages);
      const start = Date.now();
      
      // Call Cerebras API
      const response = await this.callCerebrasAPI(prompt);
      
      return {
        content: response.content,
        metadata: {
          model: this.model,
          processingTime: Date.now() - (conversationContext.startTime || start)
        }
      };
    } catch (error) {
      console.error('AI Service Error:', error);
      throw new Error('Failed to generate AI response');
    }
  }

  async callCerebrasAPI(prompt) {
    if (!this.apiKey) {
      throw new Error('Cerebras API key is not configured. Set CEREBRAS_API_KEY in environment variables.');
    }
    
    try {
      const response = await axios.post(
        this.apiUrl,
        {
          model: this.model,
          messages: [
            { role: 'system', content: this.getSystemPrompt() },
            { role: 'user', content: prompt }
          ],
          temperature: 0.7,
          max_tokens: 1000
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          },
          timeout: 30000
        }
      );
      
      return {
        content: response.data.choices[0].message.content
      };
    } catch (error) {
      console.error('Cerebras API Error:', error.response?.data || error.message);
      throw new Error('Failed to generate AI response from Cerebras API: ' + (error.response?.data?.error?.message || error.message));
    }
  }

  async getRelevantColleges(userMessage, userProfile) {
    try {
      // Extract college names or keywords from the message
      const keywords = this.extractKeywords(userMessage);
      
      let query = {};
      
      // If user mentions specific colleges
      if (keywords.colleges.length > 0) {
        query.name = { $in: keywords.colleges };
      }
      
      // If user mentions majors or programs
      if (keywords.majors.length > 0) {
        query['academics.popularMajors'] = { $in: keywords.majors };
      }
      
      // If user mentions location
      if (keywords.locations.length > 0) {
        query['location.state'] = { $in: keywords.locations };
      }

      // If no specific keywords, suggest colleges based on user profile
      if (Object.keys(query).length === 0 && userProfile) {
        return await this.getPersonalizedRecommendations(userProfile);
      }

      const colleges = await College.find(query).limit(5);
      return colleges;
    } catch (error) {
      console.error('Error getting relevant colleges:', error);
      return [];
    }
  }

  extractKeywords(message) {
    const colleges = [];
    const majors = [];
    const locations = [];
    
    // Common college names (you can expand this list)
    const collegeNames = [
      'Harvard', 'MIT', 'Stanford', 'Yale', 'Princeton', 'Columbia', 'University of California',
      'UCLA', 'UC Berkeley', 'NYU', 'University of Michigan', 'University of Texas',
      'Duke', 'Northwestern', 'University of Chicago', 'Cornell', 'Brown', 'Dartmouth'
    ];
    
    // Common majors
    const majorNames = [
      'Computer Science', 'Engineering', 'Business', 'Medicine', 'Law', 'Psychology',
      'Biology', 'Chemistry', 'Physics', 'Mathematics', 'Economics', 'Political Science',
      'English', 'History', 'Art', 'Music', 'Nursing', 'Education'
    ];
    
    // Common states
    const stateNames = [
      'California', 'New York', 'Texas', 'Florida', 'Illinois', 'Pennsylvania',
      'Ohio', 'Georgia', 'North Carolina', 'Michigan', 'New Jersey', 'Virginia'
    ];
    
    const lowerMessage = message.toLowerCase();
    
    collegeNames.forEach(college => {
      if (lowerMessage.includes(college.toLowerCase())) {
        colleges.push(college);
      }
    });
    
    majorNames.forEach(major => {
      if (lowerMessage.includes(major.toLowerCase())) {
        majors.push(major);
      }
    });
    
    stateNames.forEach(state => {
      if (lowerMessage.includes(state.toLowerCase())) {
        locations.push(state);
      }
    });
    
    return { colleges, majors, locations };
  }

  async getPersonalizedRecommendations(userProfile) {
    try {
      const colleges = await College.find({ isActive: true });
      
      // Calculate match scores and sort
      const scoredColleges = colleges.map(college => ({
        college,
        score: college.calculateMatchScore(userProfile)
      })).sort((a, b) => b.score - a.score);
      
      return scoredColleges.slice(0, 5).map(item => item.college);
    } catch (error) {
      console.error('Error getting personalized recommendations:', error);
      return [];
    }
  }

  buildContextMessages(userMessage, conversationContext, userProfile, relevantColleges) {
    const messages = [
      { role: 'system', content: this.getSystemPrompt() }
    ];

    // Add user profile context
    if (userProfile) {
      const profileContext = this.buildProfileContext(userProfile);
      messages.push({
        role: 'system',
        content: `User Profile: ${profileContext}`
      });
    }

    // Add relevant college information
    if (relevantColleges.length > 0) {
      const collegeInfo = this.buildCollegeContext(relevantColleges);
      messages.push({
        role: 'system',
        content: `Relevant College Information: ${collegeInfo}`
      });
    }

    // Add conversation history (last 10 messages)
    const recentMessages = (conversationContext.messages || []).slice(-10);
    recentMessages.forEach(msg => {
      messages.push({
        role: msg.role,
        content: msg.content
      });
    });

    // Add current user message
    messages.push({
      role: 'user',
      content: userMessage
    });

    return messages;
  }

  convertMessagesToPrompt(messages) {
    const lines = [];
    messages.forEach((m) => {
      if (m.role === 'system') {
        lines.push(`[System]\n${m.content}`);
      } else if (m.role === 'user') {
        lines.push(`[User]\n${m.content}`);
      } else {
        lines.push(`[Assistant]\n${m.content}`);
      }
      lines.push('');
    });
    return lines.join('\n');
  }

  buildProfileContext(userProfile) {
    let context = `Academic Level: ${userProfile.academicLevel || 'Not specified'}`;
    
    if (userProfile.gpa) {
      context += `, GPA: ${userProfile.gpa}`;
    }
    
    if (userProfile.testScores) {
      const scores = [];
      if (userProfile.testScores.sat) scores.push(`SAT: ${userProfile.testScores.sat}`);
      if (userProfile.testScores.act) scores.push(`ACT: ${userProfile.testScores.act}`);
      if (scores.length > 0) {
        context += `, Test Scores: ${scores.join(', ')}`;
      }
    }
    
    if (userProfile.preferredMajors && userProfile.preferredMajors.length > 0) {
      context += `, Preferred Majors: ${userProfile.preferredMajors.join(', ')}`;
    }
    
    if (userProfile.interests && userProfile.interests.length > 0) {
      context += `, Interests: ${userProfile.interests.join(', ')}`;
    }
    
    return context;
  }

  buildCollegeContext(colleges) {
    return colleges.map(college => {
      let info = `${college.name} (${college.fullLocation})`;
      info += ` - ${college.type} ${college.size} university`;
      
      if (college.academics.acceptanceRate) {
        info += `, Acceptance Rate: ${(college.academics.acceptanceRate * 100).toFixed(1)}%`;
      }
      
      if (college.academics.popularMajors && college.academics.popularMajors.length > 0) {
        info += `, Popular Majors: ${college.academics.popularMajors.slice(0, 3).join(', ')}`;
      }
      
      if (college.academics.averageGPA) {
        info += `, Average GPA: ${college.academics.averageGPA}`;
      }
      
      return info;
    }).join('\n');
  }

  async analyzeDocument(documentText, documentType) {
    try {
      const currentDate = new Date().toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        weekday: 'long'
      });
      
      const prompt = `You are an expert college admission counselor analyzing student documents. Today is ${currentDate}.

Analyze this ${documentType} document and provide insights about the student's academic profile, strengths, and areas for improvement. Focus on how this information might affect college admission chances.

Document content:
${documentText}

Please provide:
1. Key academic achievements and strengths
2. Areas that might need improvement
3. Suggestions for college applications
4. Any red flags or concerns
5. Overall assessment and recommendations`;

      // Call Cerebras API for document analysis
      const response = await this.callCerebrasAPI(prompt);
      
      return response.content;
    } catch (error) {
      console.error('Document analysis error:', error);
      throw new Error('Failed to analyze document');
    }
  }

  // Generate a conversational title based on the first user message
  async generateConversationTitle(firstMessage) {
    try {
      const prompt = `Generate a concise, descriptive title (maximum 6 words) for a conversation that starts with this message: "${firstMessage}"

Return only the title, nothing else. Make it clear and engaging.`;

      // Call Cerebras API for title generation
      const response = await this.callCerebrasAPI(prompt);
      
      let title = response.content.trim();
      
      // Remove quotes if present
      title = title.replace(/^["']|["']$/g, '');
      
      // Limit length and ensure it's reasonable
      if (title.length > 50) {
        title = title.substring(0, 47) + '...';
      }
      
      // Fallback if title is too short or seems invalid
      if (title.length < 3 || title.includes('undefined') || title.includes('error')) {
        title = 'New Conversation';
      }
      
      return title;
    } catch (error) {
      console.error('Error generating conversation title:', error);
      return 'New Conversation';
    }
  }
}

module.exports = new AIService();