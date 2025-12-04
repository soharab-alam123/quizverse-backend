
const Assessment = require("../models/assessmentsModels");
const Question = require("../models/questionModels");
const Result = require("../models/resultModels");


// controllers for  all results
const getresults = async (req, res) => {
    try {
        const results = await Result.find();
        res.status(200).json({ results });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// controllers for single result
const getResultById = async (req, res) => {
    try {
        const studentId = req.params.studentId;
        console.log(studentId);
        const results = await Result.find({ studentId });
        if (!results || results.length === 0) {
            return res.status(404).json({ message: 'No results found for this student' });
        }
        res.status(200).json(results);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};




// controllers for creating result
const createResult = async (req, res) => {
    try {
        const newResult = await Result.create(req.body);
        res.status(201).json(newResult);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// controllers for deleting result
const deleteResult = async (req, res) => {
    try {
        const resultId = req.params.id;
        const deletedResult = await Result.findByIdAndDelete(resultId);
        if (!deletedResult) {
            return res.status(404).json({ message: 'Result not found' });
        }
        res.status(200).json({ message: 'Result deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// controllers for updating result
const updateResult = async (req, res) => {
    try {
        const resultId = req.params.id;
        const updatedResult = await Result.findByIdAndUpdate(resultId, req.body, { new: true });
        if (!updatedResult) {
            return res.status(404).json({ message: 'Result not found' });
        }
        res.status(200).json(updatedResult);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}



module.exports = {getresults,getResultById,createResult,deleteResult,updateResult}
