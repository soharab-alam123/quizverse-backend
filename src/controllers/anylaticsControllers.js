
// get method for dashboard
const getDashboard = (req, res) => {
    res.status(200).json({ message: 'Dashboard data' });
}

// get assessment id

const getAssessmentById = async (req, res) => {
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
};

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
};

// performance

const performance = async (req, res) => {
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
};


// get top scores

const getTopScores = async (req, res) => {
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

// fastest submissions

const fastestSubmissions = async (req, res) => {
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

// get question wise anylatics
const getQuestionWiseAnalytics = async (req, res) => {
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
module.exports = { getDashboard, getAssessmentById, analyticsAssessments , performance, getTopScores, fastestSubmissions, getQuestionWiseAnalytics};