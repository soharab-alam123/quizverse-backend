const express = require('express');
const router = express.Router(); 

const {
    getStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent,
    studentsBulkImport,
    studentsIdAssessment,
    studentsIdResults,
    studentsIdAssignAssessments,

} = require('../controllers/studentsControllers');

const { roleProtected, protected } = require('../middleware/protected');


// protected routes
router.use(protected(), roleProtected(['admin', 'operator']));
router.get('/', getStudents);
router.get('/:id', getStudentById);
router.post('/', createStudent);
router.put('/:id', updateStudent);
router.delete('/:id', roleProtected(['admin']), deleteStudent);
router.post('/bulk-import', studentsBulkImport);
router.get('/:id/assessment', studentsIdAssessment);
router.get('/:id/results', studentsIdResults);
router.get('/:id/assign-assessments', studentsIdAssignAssessments);

module.exports = router;