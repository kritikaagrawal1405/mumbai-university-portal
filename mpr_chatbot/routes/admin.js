const express = require('express');
const { adminAuth } = require('../middleware/auth');
const User = require('../models/User');
const Conversation = require('../models/Conversation');
const College = require('../models/College');

const router = express.Router();

// Get dashboard statistics
router.get('/dashboard', adminAuth, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'student' });
    const totalConversations = await Conversation.countDocuments({ isActive: true });
    const totalColleges = await College.countDocuments({ isActive: true });
    
    // Get recent conversations
    const recentConversations = await Conversation.find({ isActive: true })
      .populate('userId', 'firstName lastName email')
      .sort({ updatedAt: -1 })
      .limit(10)
      .select('title messages userId createdAt updatedAt satisfaction');

    // Get user registration stats (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    const newUsers = await User.countDocuments({
      role: 'student',
      createdAt: { $gte: thirtyDaysAgo }
    });

    // Get conversation satisfaction stats
    const satisfactionStats = await Conversation.aggregate([
      { $match: { 'satisfaction.rating': { $exists: true } } },
      {
        $group: {
          _id: null,
          averageRating: { $avg: '$satisfaction.rating' },
          totalRatings: { $sum: 1 },
          ratings: {
            $push: '$satisfaction.rating'
          }
        }
      }
    ]);

    const stats = {
      totalUsers,
      totalConversations,
      totalColleges,
      newUsers,
      recentConversations,
      satisfaction: satisfactionStats[0] || { averageRating: 0, totalRatings: 0 }
    };

    res.json(stats);
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({ message: 'Failed to get dashboard statistics' });
  }
});

// Get all users
router.get('/users', adminAuth, async (req, res) => {
  try {
    const { page = 1, limit = 20, search = '' } = req.query;
    const skip = (page - 1) * limit;

    let query = { role: 'student' };
    if (search) {
      query.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const users = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await User.countDocuments(query);

    res.json({
      users,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: 'Failed to get users' });
  }
});

// Get user details
router.get('/users/:id', adminAuth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Get user's conversations
    const conversations = await Conversation.find({ userId: req.params.id })
      .sort({ updatedAt: -1 })
      .limit(10);

    res.json({ user, conversations });
  } catch (error) {
    console.error('Get user details error:', error);
    res.status(500).json({ message: 'Failed to get user details' });
  }
});

// Get all conversations
router.get('/conversations', adminAuth, async (req, res) => {
  try {
    const { page = 1, limit = 20, search = '' } = req.query;
    const skip = (page - 1) * limit;

    let query = { isActive: true };
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { 'messages.content': { $regex: search, $options: 'i' } }
      ];
    }

    const conversations = await Conversation.find(query)
      .populate('userId', 'firstName lastName email')
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .select('title messages userId createdAt updatedAt satisfaction');

    const total = await Conversation.countDocuments(query);

    res.json({
      conversations,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Get conversations error:', error);
    res.status(500).json({ message: 'Failed to get conversations' });
  }
});

// Get conversation details
router.get('/conversations/:id', adminAuth, async (req, res) => {
  try {
    const conversation = await Conversation.findById(req.params.id)
      .populate('userId', 'firstName lastName email profile');

    if (!conversation) {
      return res.status(404).json({ message: 'Conversation not found' });
    }

    res.json(conversation);
  } catch (error) {
    console.error('Get conversation details error:', error);
    res.status(500).json({ message: 'Failed to get conversation details' });
  }
});

// Manage colleges
router.get('/colleges', adminAuth, async (req, res) => {
  try {
    const { page = 1, limit = 20, search = '' } = req.query;
    const skip = (page - 1) * limit;

    let query = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { 'location.city': { $regex: search, $options: 'i' } },
        { 'location.state': { $regex: search, $options: 'i' } }
      ];
    }

    const colleges = await College.find(query)
      .sort({ name: 1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await College.countDocuments(query);

    res.json({
      colleges,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Get colleges error:', error);
    res.status(500).json({ message: 'Failed to get colleges' });
  }
});

// Add new college
router.post('/colleges', adminAuth, async (req, res) => {
  try {
    const college = new College(req.body);
    await college.save();

    res.status(201).json(college);
  } catch (error) {
    console.error('Add college error:', error);
    res.status(500).json({ message: 'Failed to add college' });
  }
});

// Update college
router.put('/colleges/:id', adminAuth, async (req, res) => {
  try {
    const college = await College.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!college) {
      return res.status(404).json({ message: 'College not found' });
    }

    res.json(college);
  } catch (error) {
    console.error('Update college error:', error);
    res.status(500).json({ message: 'Failed to update college' });
  }
});

// Delete college
router.delete('/colleges/:id', adminAuth, async (req, res) => {
  try {
    const college = await College.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!college) {
      return res.status(404).json({ message: 'College not found' });
    }

    res.json({ message: 'College deleted successfully' });
  } catch (error) {
    console.error('Delete college error:', error);
    res.status(500).json({ message: 'Failed to delete college' });
  }
});

// Get analytics
router.get('/analytics', adminAuth, async (req, res) => {
  try {
    const { period = '30' } = req.query;
    const days = parseInt(period);
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    // User registration trends
    const userTrends = await User.aggregate([
      {
        $match: {
          role: 'student',
          createdAt: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
            day: { $dayOfMonth: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 } }
    ]);

    // Conversation trends
    const conversationTrends = await Conversation.aggregate([
      {
        $match: {
          isActive: true,
          createdAt: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
            day: { $dayOfMonth: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 } }
    ]);

    // Popular topics (from message content)
    const popularTopics = await Conversation.aggregate([
      { $unwind: '$messages' },
      { $match: { 'messages.role': 'user' } },
      {
        $group: {
          _id: '$messages.content',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    res.json({
      userTrends,
      conversationTrends,
      popularTopics
    });
  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({ message: 'Failed to get analytics' });
  }
});

module.exports = router;
