const express = require("express");
const router = express.Router();

const {
  getAllQuestions,
  createQuestion,
  getQuestionById,
  updateQuestion,
  deleteQuestion,
  studentsBulkImport,
  updateQuestionsOrder,
  duplicateQuestion,
} = require("../controllers/questionControllers");

const upload = require("../middleware/uploads");

const { roleProtected, protected } = require("../middleware/protected");

// protected routes
router.use(protected(), roleProtected(["admin", "operator"]));
router.post(
  "/bulk-import/:assessmentId",
  upload.single("file"),
  (req, res, next) => {
    console.log("Uploaded file:", req.file);
    next();
  },
  studentsBulkImport
);
router.get("/:assessmentId", getAllQuestions);
router.get("/:questionId", getQuestionById);
router.post("/:assessmentId", createQuestion);
router.put("/:questionId", updateQuestion);
router.delete("/:questionId", roleProtected(["admin"]), deleteQuestion);
router.put("/order/:questionId", updateQuestionsOrder);
router.post("/duplicate/:questionId", duplicateQuestion);
module.exports = router;
