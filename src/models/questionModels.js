const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: true
    },
    options: {
        type: [String],
        required: true
    },
    correctAnswer: {
        enum : ['A', 'B', 'C', 'D'],
        type: String,
        required: true
    },

    points :{
        type: Number,
        required: true
    },

    order: {
        type: Number,
        required: true
    },
    assessmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'assessments', required: true }
    
},{ timestamps: true });

const Question = mongoose.model('Question', questionSchema);

module.exports = Question;