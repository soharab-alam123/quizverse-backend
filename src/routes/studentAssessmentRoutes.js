const express =require('express');
const router = express.Router();
const { 
    getStudentsAssessments,
    getStudentsAssessmentIdDetails,
    StudentsAssessmentStart,
    StudentsAssessmentByIdQuestion,
    StudentsAssessmentByIdAnswer,
    StudentsAssessmentByIdSubmit,
    StudentsAssessmentByIdResult,
    StudentsAssessmentHistory,
    StudentsIncompleteAssessment
} = require('../controllers/studentsAssessmentControllers');
const { roleProtected, protected } = require('../middleware/protected');

// protected routes
router.use(protected(), roleProtected(['student']));
router.get('/assign', getStudentsAssessments);
router.get('/:id/details', getStudentsAssessmentIdDetails);
router.post('/:id/start', StudentsAssessmentStart);
router.get('/:id/questions', StudentsAssessmentByIdQuestion);
router.post('/:id/answer', StudentsAssessmentByIdAnswer);
router.post('/:id/submit', StudentsAssessmentByIdSubmit);
router.get('/:assessmentId/:studentId/result', StudentsAssessmentByIdResult);
router.get('/history', StudentsAssessmentHistory);
router.get('/resume', StudentsIncompleteAssessment);

module.exports = router