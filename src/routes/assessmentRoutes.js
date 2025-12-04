const express = require('express');
const { getAllAssessments, getAssessmentById, createAssessment, updateAssessment, deleteAssessment, assignAssessments, getAssignStudents, statusAssessments, duplicateAssessments, analyticsAssessments } = require('../controllers/assessmentsController');
const { roleProtected, protected } = require('../middleware/protected');
const router = express.Router();

// protected routes
router.use(protected(), roleProtected(['admin', 'operator']));
router.get('/', getAllAssessments);
router.get('/:id', getAssessmentById);
router.get("/:id/students", getAssignStudents);
router.put('/:id/status', statusAssessments);
router.post('/:id/duplicate', duplicateAssessments);
router.get('/:id/analytics', analyticsAssessments);
router.post('/create', createAssessment);
router.put('/:id',updateAssessment);
router.delete('/:id', roleProtected(['admin']), deleteAssessment);
router.post('/:id', assignAssessments);


module.exports = router;