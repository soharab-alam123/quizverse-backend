const express = require('express');
const router = express.Router();
const { roleProtected, protected } = require('../middleware/protected');
const {
   getDashboard, getAssessmentById, analyticsAssessments , performance, getTopScores, fastestSubmissions, getQuestionWiseAnalytics
} = require('../controllers/anylaticsControllers');

// protected routes
router.use(protected(), roleProtected(['admin', 'operator']));
router.get('/', getDashboard);
router.get('/:id', getAssessmentById);
router.get('/:id/analytics', analyticsAssessments);
router.get('/:id/performance', performance);
router.get('/:id/top-scores', getTopScores);
router.get('/:id/fastest-submissions', fastestSubmissions);
router.get('/:id/question-wise-analytics', getQuestionWiseAnalytics);

module.exports = router;