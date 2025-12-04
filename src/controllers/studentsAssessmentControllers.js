const mongoose = require("mongoose");
const Assessment = require("../models/assessmentsModels");
const Question = require("../models/questionModels");
const Result = require("../models/resultModels");

const getStudentsAssessments = async (req, res) => {
  try {
    const student = req.user;
    const assessments = await Assessment.find({ students: student._id });
    res.status(200).json({ assessments });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getStudentsAssessmentIdDetails = async (req, res) => {
  try {
    const studentId = req.params.id;
    console.log("studentId:", studentId);

    const student = await Assessment.findById(studentId);
    console.log("student:", student);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const StudentsAssessmentStart = async (req, res) => {
  try {
    const newStudent = await Assessment.create(req.body);
    console.log("newStudent:", newStudent);
    res.status(201).json(newStudent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const StudentsAssessmentByIdQuestion = async (req, res) => {
  try {
    const studentId = req.params.id;
    console.log("studentId:", studentId);
    const student = await Assessment.findById(studentId);
    console.log("student:", student);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// StudentsAssessmentByIdAnswer
const StudentsAssessmentByIdAnswer = async (req, res) => {
  try {
    const { _id: studentId } = req.user;
    const { questionId, correctAnswer } = req.body;

    if (!studentId || !questionId || !correctAnswer) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const existingQuestion = await Question.findById(questionId);
    if (!existingQuestion) {
      return res.status(404).json({ message: "Question not found" });
    }

    const existingAnswer = await Result.findOne({
      studentId,
      "answers.questionId": questionId,
    });

    if (existingAnswer) {
      return res.status(400).json({
        message: "You have already submitted an answer for this question",
      });
    }

    const updatedResult = await Result.updateOne(
      { studentId, assessmentId: existingQuestion.assessmentId },
      {
        $inc: {
          totalQuestions: 1,
          score:
            existingQuestion.correctAnswer === correctAnswer
              ? existingQuestion.points
              : 0,
          correctAnswers:
            existingQuestion.correctAnswer === correctAnswer ? 1 : 0,
        },
        $push: {
          answers: {
            questionId,
            selectedAnswer: correctAnswer,
            isCorrect: existingQuestion.correctAnswer === correctAnswer,
          },
        },
        $setOnInsert: {
          studentId,
          status: "in-progress",
          startedAt: new Date(),
        },
      },
      { upsert: true, new: true }
    );

    res.status(201).json({
      message: "Answer submitted successfully",
      result: updatedResult,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const StudentsAssessmentByIdSubmit = async (req, res) => {
  try {
    const assessmentId = req.params.id;
    const { _id: studentId } = req.user;

    const result = await Result.findOne({ studentId, assessmentId });
    if (!result) {
      return res
        .status(404)
        .json({ message: "No answers found for this assessment" });
    }

    const questions = await Question.find({
      assessmentId: new mongoose.Types.ObjectId(assessmentId),
    });
    if (!questions.length) {
      return res
        .status(404)
        .json({ message: "No questions found for this assessment" });
    }

    if (!Array.isArray(result.answers) || result.answers.length === 0) {
      return res.status(400).json({ message: "No answers submitted" });
    }

    result.endTime = new Date();
    result.submittedAt = result.endTime;

    if (!result.startTime) {
      console.warn(`Missing startTime for result ${result._id}`);
      result.startTime = new Date(result.endTime.getTime() - 60 * 1000);
    }

    result.duration = Math.floor(
      (result.endTime - new Date(result.startTime)) / 1000
    );

    const totalPoints = questions.reduce((acc, q) => acc + (q.points || 0), 0);

    const score = result.answers.reduce((acc, answer) => {
      const question = questions.find(
        (q) => q._id.toString() === answer.questionId.toString()
      );
      if (question && answer.selectedAnswer === question.correctAnswer) {
        return acc + (question.points || 0);
      }
      return acc;
    }, 0);

    result.score = score;
    result.correctAnswers = result.answers.filter((a) =>
      questions.some(
        (q) =>
          q._id.toString() === a.questionId.toString() &&
          a.selectedAnswer === q.correctAnswer
      )
    ).length;

    result.totalQuestions = questions.length;
    result.percentage =
      totalPoints > 0 ? Number(((score / totalPoints) * 100).toFixed(2)) : 0;

    result.answers = result.answers.map((a) => ({
      ...(typeof a.toObject === "function" ? a.toObject() : a),
      selectedAnswer: a.selectedAnswer || "Not Answered",
      timeSpent: a.timeSpent || 0,
    }));

    result.status = "completed";

    await result.save();

    res.status(200).json({
      message: "Assessment submitted successfully",
      score,
      result,
    });
  } catch (error) {
    console.error("Error submitting assessment:", error);
    res.status(500).json({ message: error.message });
  }
};

const StudentsAssessmentByIdResult = async (req, res) => {
  try {
    const assessmentId = req.params.assessmentId;
    const studentId = req.params.studentId;

    const result = await Result.findOne({ studentId, assessmentId });
    if (!result) {
      return res
        .status(404)
        .json({ message: "Result not found for this student" });
    }

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const StudentsAssessmentHistory = async (req, res) => {
  try {
    const studentId = req.user._id;

    // Check if student has any assessments
    const assessments = await Assessment.find({ students: studentId }).lean();
    if (!assessments.length) {
      return res
        .status(404)
        .json({ message: "No assessments found for this student" });
    }

    // Get all results for this student
    const resultAssessments = await Result.find({
      studentId,
      assessmentId: { $in: assessments.map((a) => a._id) },
    }).lean();
    assessments.forEach((assessment) => {
      const result = resultAssessments.find(
        (r) => r.assessmentId.toString() === assessment._id.toString()
      );
      if (result) {
        assessment.result = result;
      } else {
        assessment.result = null;
      }
    });

    res.status(200).json({ assessments });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const StudentsIncompleteAssessment = async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      return res.status(400).json({ message: "Student ID missing" });
    }

    const { assessmentId } = req.params;

    // Check student result
    const completeAssessmentResult = await Result.findOne({
      studentId: req.user._id,
      status: "incomplete",
      assessmentId,
    }).lean();

    if (!completeAssessmentResult) {
      return res.status(404).json({ message: "No incomplete result found for this assessment" });
    }

    // Find all questions for this assessment
    const questions = await Question.find({ assessmentId }).lean();

    // Find unanswered questions
    const unansweredQuestions = questions.filter((question) => {
      return !completeAssessmentResult.answers?.some(
        (answer) => answer.questionId.toString() === question._id.toString()
      );
    });

    // If no unanswered questions, return completed
    if (!unansweredQuestions.length) {
      return res.status(200).json({ message: "Assessment completed", unansweredQuestions: [] });
    }

    // Find incomplete assessments for student
    const studentId = new mongoose.Types.ObjectId(req.user._id);

    const incompleteAssessments = await Assessment.find({
      students: studentId,
      status: "incomplete",
    })
      .select("title description dueDate")
      .lean();

    res.status(200).json({
      message: "Incomplete assessments found",
      unansweredQuestions,
      incompleteAssessments,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};




module.exports = {
  getStudentsAssessments,
  getStudentsAssessmentIdDetails,
  StudentsAssessmentStart,
  StudentsAssessmentByIdQuestion,
  StudentsAssessmentByIdAnswer,
  StudentsAssessmentByIdSubmit,
  StudentsAssessmentByIdResult,
  StudentsAssessmentHistory,
  StudentsIncompleteAssessment,
};
