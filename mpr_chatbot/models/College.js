const mongoose = require('mongoose');

const collegeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  description: {
    type: String,
    required: true
  },
  location: {
    city: String,
    state: String,
    country: {
      type: String,
      default: 'USA'
    }
  },
  type: {
    type: String,
    enum: ['public', 'private', 'community', 'for-profit'],
    required: true
  },
  size: {
    type: String,
    enum: ['small', 'medium', 'large'],
    required: true
  },
  studentPopulation: {
    undergraduate: Number,
    graduate: Number,
    total: Number
  },
  academics: {
    acceptanceRate: Number,
    averageGPA: Number,
    averageSAT: Number,
    averageACT: Number,
    popularMajors: [String],
    programs: [{
      name: String,
      level: {
        type: String,
        enum: ['undergraduate', 'graduate', 'certificate', 'associate']
      },
      duration: String,
      requirements: [String]
    }]
  },
  admissions: {
    applicationDeadline: Date,
    earlyDecisionDeadline: Date,
    earlyActionDeadline: Date,
    regularDecisionDeadline: Date,
    requirements: [String],
    documents: [String],
    applicationFee: Number,
    interviewRequired: Boolean,
    portfolioRequired: Boolean
  },
  financial: {
    tuition: {
      inState: Number,
      outOfState: Number,
      international: Number
    },
    roomAndBoard: Number,
    averageFinancialAid: Number,
    scholarships: [{
      name: String,
      amount: Number,
      requirements: [String]
    }]
  },
  campus: {
    setting: {
      type: String,
      enum: ['urban', 'suburban', 'rural']
    },
    housing: {
      onCampus: Boolean,
      capacity: Number,
      guaranteed: Boolean
    },
    facilities: [String],
    athletics: [String],
    clubs: [String]
  },
  contact: {
    website: String,
    phone: String,
    email: String,
    address: String
  },
  ranking: {
    national: Number,
    regional: Number,
    programRankings: [{
      program: String,
      rank: Number
    }]
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Indexes for efficient searching
collegeSchema.index({ name: 'text', description: 'text' });
collegeSchema.index({ 'location.state': 1 });
collegeSchema.index({ 'academics.acceptanceRate': 1 });
collegeSchema.index({ 'academics.averageGPA': 1 });
collegeSchema.index({ type: 1, size: 1 });

// Virtual for full location
collegeSchema.virtual('fullLocation').get(function() {
  return `${this.location.city}, ${this.location.state}`;
});

// Method to calculate match score
collegeSchema.methods.calculateMatchScore = function(userProfile) {
  let score = 0;
  let factors = 0;

  // GPA match
  if (userProfile.gpa && this.academics.averageGPA) {
    const gpaDiff = Math.abs(userProfile.gpa - this.academics.averageGPA);
    score += Math.max(0, 20 - (gpaDiff * 10));
    factors++;
  }

  // Test scores match
  if (userProfile.testScores?.sat && this.academics.averageSAT) {
    const satDiff = Math.abs(userProfile.testScores.sat - this.academics.averageSAT);
    score += Math.max(0, 20 - (satDiff / 50));
    factors++;
  }

  // Major interests match
  if (userProfile.preferredMajors && this.academics.popularMajors) {
    const matchingMajors = userProfile.preferredMajors.filter(major =>
      this.academics.popularMajors.some(popularMajor =>
        popularMajor.toLowerCase().includes(major.toLowerCase())
      )
    );
    score += (matchingMajors.length / userProfile.preferredMajors.length) * 30;
    factors++;
  }

  // Location preference (if specified)
  if (userProfile.locationPreference && this.location.state) {
    if (userProfile.locationPreference.includes(this.location.state)) {
      score += 15;
    }
    factors++;
  }

  return factors > 0 ? score / factors : 0;
};

module.exports = mongoose.model('College', collegeSchema);
