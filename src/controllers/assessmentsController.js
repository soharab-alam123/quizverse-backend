const Assessment = require('../models/assessmentsModels');

// controllers for creating assessment
const createAssessment = async (req, res) => {
  try {
    const {
      title,
      description,
      startDate,
      endDate,
      passingScore,
      totalQuestions,
      duration
    } = req.body;

    const assessment = new Assessment({
      title,
      description,
      startDate,
      endDate,
      passingScore,
      totalQuestions,
      duration
    });

    await assessment.save();
    res.status(201).json({ message: 'Assessment created successfully', assessment });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Controllers for all assessments
const getAllAssessments = async (req, res) => {
    try {
        const assessments = await Assessment.find();
        res.status(200).json({ assessments });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// controllers for single assessment
const getAssessmentById = async (req, res) => {
    try {
        const assessmentId = req.params.id;
        const assessment = await Assessment.findById(assessmentId);
        if (!assessment) {
            return res.status(404).json({ message: 'Assessment not found' });
        }
        res.status(200).json(assessment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// controllers for updating assessment

const updateAssessment = async (req, res) => {
    try {
        const assessmentId = req.params.id;
        const updatedAssessment = await Assessment.findByIdAndUpdate(assessmentId, req.body, { new: true });
        if (!updatedAssessment) {
            return res.status(404).json({ message: 'Assessment not found' });
        }
        res.status(200).json(updatedAssessment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// controllers for deleting assessment
const deleteAssessment = async (req, res) => {
    try {
        const assessmentId = req.params.id;
        const deletedAssessment = await Assessment.findByIdAndDelete(assessmentId);
        if (!deletedAssessment) {
            return res.status(404).json({ message: 'Assessment not found' });
        }
        res.status(200).json({ message: 'Assessment deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const assignAssessments = async (req, res) => {
    try {
        
        const assessmentId = req.params.id;
        const {studentIds} = req.body;

        const assessment = await Assessment.findById(assessmentId)

        if (!assessment) {
            return res.status(404).json({ message: 'Assessment not found' });
        }
        await Assessment.updateOne({_id: assessmentId}, {$push: {students: studentIds}});

        res.status(200).json(assessment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


const getAssignStudents = async (req, res) => {
    try {
        const assessmentId = req.params.id;
        const assessment = await Assessment.findById(assessmentId).populate('students');
        if (!assessment) {
            return res.status(404).json({ message: 'Assessment not found' });
        }
        res.status(200).json({students: assessment.students});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const statusAssessments = async (req, res) => {
    try {
        
        const status = req.body.status;
        console.log(status);  
        const assessmentId = req.params.id;
        const assessment = await Assessment.findById(assessmentId).populate('students');
        if (!assessment) {
            return res.status(404).json({ message: 'Assessment not found' });
        }

        assessment.status = status;
        await assessment.save();
        res.status(200).json(assessment);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const duplicateAssessments = async (req, res) => {
    try {
        const assessmentId = req.params.id;
        const assessment = await Assessment.findById(assessmentId).populate('students');
        if (!assessment) {
            return res.status(404).json({ message: 'Assessment not found' });
        }
        // dublicate assessment 
        const newAssessment = new Assessment({
            title: assessment.title,
            name: assessment.name,
            description: assessment.description,
            totalQuestions: assessment.totalQuestions,
            duration: assessment.duration,
            status: assessment.status,
            students: assessment.students,
            passingScore: assessment.passingScore,
            startDate: assessment.startDate,
            endDate: assessment.endDate
        });
        await newAssessment.save();
        res.status(200).json(assessment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const analyticsAssessments = async (req, res) => {
    try {
        const assessmentId = req.params.id;
        const assessment = await Assessment.findById(assessmentId).populate('students');
        if (!assessment) {
            return res.status(404).json({ message: 'Assessment not found' });
        }
        res.status(200).json(assessment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = {
    getAllAssessments,
    getAssessmentById,
    createAssessment,
    updateAssessment,
    deleteAssessment,
    assignAssessments,
    getAssignStudents,
    statusAssessments,
    duplicateAssessments,
    analyticsAssessments
};
