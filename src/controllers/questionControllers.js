// const mongoose= require('mongoose');
const XLSX = require("xlsx");
const fs = require("fs");
const Question = require("../models/questionModels");
const Assessment = require("../models/assessmentsModels");

// Controllers for all questions
const getAllQuestions = async (req, res) => {
  try {
    const questions = await Question.find({
      assessmentId: req.params.assessmentId,
    });
    res.status(200).json({ questions });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Controllers for single question
const createQuestion = async (req, res) => {
  try {
    const { assessmentId } = req.params;
    const assessmentExists = await Assessment.findById(assessmentId);
    if (!assessmentExists) {
      return res.status(404).json({ message: "Assessment not found" });
    }
    const { question, options, correctAnswer, points, order } = req.body;

    const newQuestion = new Question({
      question,
      options,
      correctAnswer,
      points,
      order,
      assessmentId: assessmentExists._id,
    });

    await newQuestion.save();

    res.status(201).json({
      message: "Question created successfully",
      question: newQuestion,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error });
  }
};

// Controllers for single question
const getQuestionById = async (req, res) => {
  try {
    const questionId = req.params.questionId;
    const question = await Question.findById(questionId);
    if (!question) {
      return res.status(404).json({ message: "Question not found" });
    }
    res.status(200).json(question);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Controllers for single question
const updateQuestion = async (req, res) => {
  try {
    const questionId = req.params.questionId;
    const updatedQuestion = await Question.findByIdAndUpdate(
      questionId,
      req.body,
      { new: true }
    );
    if (!updatedQuestion) {
      return res.status(404).json({ message: "Question not found" });
    }
    res.status(200).json(updatedQuestion);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Controllers for single question
const deleteQuestion = async (req, res) => {
  try {
    const questionId = req.params.questionId;
    const deletedQuestion = await Question.findByIdAndDelete(questionId);
    if (!deletedQuestion) {
      return res.status(404).json({ message: "Question not found" });
    }
    res.status(200).json({ message: "Question deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// bulk import questions for excel file

const studentsBulkImport = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }

  const filePath = req.file.path;
  console.log("File path:", filePath);

  try {
    // Read the Excel file
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const data = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);

    console.log("Parsed Excel data:", data);

    if (!Array.isArray(data) || data.length === 0) {
      fs.unlinkSync(filePath);
      return res.status(400).json({ message: "Excel file is empty" });
    }

    const firstRow = data[0];
    if (
      !firstRow.question ||
      !firstRow.options ||
      !firstRow.correctAnswer ||
      !firstRow.points
    ) {
      fs.unlinkSync(filePath);
      return res.status(400).json({
        message:
          "Invalid file format — headers must be: question, options, correctAnswer, points",
      });
    }

    // Save the data to the database
    const questions = data.map((item) => {
      const correct = ["A", "B", "C", "D"];
      const correntIndex = item.options.split(", ").findIndex(option => option === item.correctAnswer);
      return{
      question: item.question,
      options: typeof item.options === "string" ? item.options.split(",") : [],
      correctAnswer: correct[correntIndex],
      points: Number(item.points),
      order: 1,
      assessmentId: req.params.assessmentId,
    }});

    await Question.insertMany(questions);
    await Assessment.updateOne(
      { _id: req.params.assessmentId },
      { $inc: { totalQuestions: questions.length } }
    );

    fs.unlinkSync(filePath);

    res.status(200).json({
      message: "Questions imported successfully",
      questions,
    });
  } catch (error) {
    console.error("Bulk import error:", error);
    // Delete file if it still exists
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};


// update questions order
const updateQuestionsOrder = async (req, res) => {
  try {
    const { order } = req.body;
    console.log("questions", order);
    const { questionId } = req.params;
    console.log("questionId:", questionId);
    if (!questionId) {
      return res.status(404).json({ message: "Question not found" });
    }
    const result = await Question.updateOne({ _id: questionId }, { order });
    console.log("result:", result);

    res.status(200).json({
      message: "Questions order updated successfully",
      result,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// dublicate question
const duplicateQuestion = async (req, res) => {
  try {
    const questionId = req.params.questionId;
    console.log("questionId:", questionId);
    const question = await Question.findById(questionId).lean();
    console.log("question:", question);
    if (!question) {
      return res.status(404).json({ message: "Question not found" });
    }
    
    // delete _id
    delete question._id;
// dublicate question
    const newQuestion = new Question(question);
    await newQuestion.save();
     res.status(201).json({
      message: "Question duplicated successfully",
      newQuestion
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllQuestions,
  createQuestion,
  getQuestionById,
  updateQuestion,
  deleteQuestion,
  studentsBulkImport,
  updateQuestionsOrder,
  duplicateQuestion,
};
