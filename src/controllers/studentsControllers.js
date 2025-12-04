 const getStudents = async (req,res)=>{
    try {
        const students = await Student.find();
        res.status(200).json({ students });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
 }


 const getStudentById = async (req,res)=>{
    try {
        const studentId = req.params.id;
        const student = await Student.findById(studentId);
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.status(200).json(student);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
 }

 const createStudent = async (req, res) => {
    try {
      const newStudent = await Student.create(req.body);
      res.status(201).json(newStudent);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };


  const updateStudent = async (req, res) => {
    try {
      const studentId = req.params.id;
      const updatedStudent = await Student.findByIdAndUpdate(studentId, req.body, { new: true });
      if (!updatedStudent) {
        return res.status(404).json({ message: 'Student not found' });
      }
      res.status(200).json(updatedStudent);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };

  const deleteStudent = async (req, res) => {
    try {
      const studentId = req.params.id;
      const deletedStudent = await Student.findByIdAndDelete(studentId);
      if (!deletedStudent) {
        return res.status(404).json({ message: 'Student not found' });
      }
      res.status(200).json({ message: 'Student deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };

  const studentsBulkImport = async (req, res) => {
    try {
      const students = await Student.insertMany(req.body);
      res.status(201).json(students);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };

  const studentsIdAssessment = async (req,res)=>{
    try {
        const studentId = req.params.id;
        const student = await Student.findById(studentId).populate('assessment');
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.status(200).json(student);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
  }

  const studentsIdResults = async (req,res)=>{
    try {
        const studentId = req.params.id;
        const student = await Student.findById(studentId).populate('results');
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.status(200).json(student);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
  }

  const studentsIdAssignAssessments = async (req,res)=>{
    try {
        const studentId = req.params.id;
        const student = await Student.findById(studentId).populate('assignedAssessments');
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.status(200).json(student);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
  }

  module.exports = {
    getStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent,
    studentsBulkImport,
    studentsIdAssessment,
    studentsIdResults,
    studentsIdAssignAssessments
  };