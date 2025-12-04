const mongoose = require('mongoose');

const assessmentSchema = new mongoose.Schema({

    title:{
        type: String,
        required: true
    },

    description:{
        type: String,
        required: true
    },
    duration:{
        type: Number,
        required: true
    },
    totalQuestions :{
        type: Number,
        required: true
    },

    passingScore :{
        type: Number,
        required: true
    },
    status :{
        enum : ['active', 'inactive'],
        type: String,
        default: 'active'
    },
    startDate :{
        type: Date,
        default: Date.now(),
        required: true
    },
    endDate:{
        type: Date,
        default:() => new Date(Date.now() + 30 * 60000),
        required: true
    },
    allowRetake :{
        type: Boolean,
        default: false
    },
    shuffleQuestions :{
        type: Boolean,
        default: false
    },
    students: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
},
{    timestamps:true}
);

const Assessment = mongoose.model('Assessment', assessmentSchema);
module.exports = Assessment