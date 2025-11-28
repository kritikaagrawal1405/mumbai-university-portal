const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  role: {
    type: String,
    enum: ['user', 'assistant', 'system'],
    required: true
  },
  content: {
    type: String,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  metadata: {
    tokens: Number,
    model: String,
    processingTime: Number
  }
});

const conversationSchema = new mongoose.Schema({
  title: {
    type: String,
    default: 'New Conversation'
  },
  messages: [messageSchema],
  context: {
    academicLevel: String,
    interests: [String],
    preferredMajors: [String],
    currentStep: {
      type: String,
      enum: ['initial', 'profile_setup', 'exploring_options', 'application_guidance', 'document_review', 'follow_up'],
      default: 'initial'
    },
    userGoals: [String],
    documents: [{
      name: String,
      type: String,
      url: String,
      uploadedAt: Date
    }]
  },
  isActive: {
    type: Boolean,
    default: true
  },
  tags: [String],
  satisfaction: {
    rating: {
      type: Number,
      min: 1,
      max: 5
    },
    feedback: String,
    ratedAt: Date
  }
}, {
  timestamps: true
});

// Index for efficient queries
conversationSchema.index({ createdAt: -1 });
conversationSchema.index({ 'messages.timestamp': -1 });

// Virtual for message count
conversationSchema.virtual('messageCount').get(function() {
  return this.messages.length;
});

// Method to add message
conversationSchema.methods.addMessage = function(role, content, metadata = {}) {
  this.messages.push({
    role,
    content,
    metadata,
    timestamp: new Date()
  });
  return this.save();
};

// Method to get recent messages
conversationSchema.methods.getRecentMessages = function(limit = 10) {
  return this.messages
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, limit)
    .reverse();
};

module.exports = mongoose.model('Conversation', conversationSchema);
