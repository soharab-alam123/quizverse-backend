const express = require('express');
const router = express.Router();
const { roleProtected, protected } = require('../middleware/protected');
const {
    getresults,
    getResultById,
    createResult,
    deleteResult,
     updateResult
} = require('../controllers/resultControllers');


// protected routes
router.use(protected(), roleProtected(['admin', 'operator']));
router.get('/', getresults);
router.get('/student/:studentId', getResultById);
router.post('/', createResult);
router.put('/:id', updateResult);
router.delete('/:id', roleProtected(['admin']), deleteResult);


module.exports = router;