const mongoose = require('mongoose');
const { Schema } = mongoose;

const answerSchema = new Schema({
  questionId: {
    type: Schema.Types.ObjectId,
    required: true,
    ref: 'Question'
  },
  selectedAnswer: { type: String, required: false },

  isCorrect: {
    type: Boolean,
    required: true
  },
  timeSpent: {
    type: Number, 
    required: true
  }
}, { _id: false });

const assessmentResultSchema = new Schema({
  studentId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  assessmentId: {
    type: Schema.Types.ObjectId,
    ref: 'Assessment',
    required: true
  },
  answers: {
    type: [answerSchema],
    required: true
  },
  score: {
    type: Number,
    required: true,
    default: 0
  },
  percentage: {
    type: Number,
    required: true,
    default: 0,
  },
  totalQuestions: {
    type: Number,
    required: true,
    default: 0
  },
  correctAnswers: {
    type: Number,
    required: true,
    default: 0,
  },
  startTime: {
    type: Date,
    required: true
  },
  endTime: {
    type: Date,
    required: true
  },
  duration: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'in-progress', 'completed','submitted'],
    default: 'incomplete'
  },
  submittedAt: {
    type: Date
  }
}, { timestamps: true });

const Result = mongoose.model('Result', assessmentResultSchema);


module.exports = Result;