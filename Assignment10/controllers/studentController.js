let students = [
    { id: 1, name: "Ankit", course: "BCA", marks: 88 },
    { id: 2, name: "Riya", course: "MCA", marks: 92 }
];


// HOME PAGE
export const homePage = (req, res) => {
    res.render("index", { students });
};


// ABOUT PAGE
export const aboutPage = (req, res) => {
    res.render("about");
};


// CONTACT PAGE
export const contactPage = (req, res) => {
    res.render("contact");
};


// SHOW ADD FORM
export const addStudentForm = (req, res) => {
    res.render("add");
};


// SAVE STUDENT
export const saveStudent = (req, res) => {

    const newStudent = {
        id: students.length
            ? students[students.length - 1].id + 1
            : 1,

        name: req.body.name,
        course: req.body.course,
        marks: req.body.marks
    };

    students.push(newStudent);

    res.redirect("/");
};


// EDIT FORM
export const editStudentForm = (req, res) => {

    const id = parseInt(req.params.id);

    const student = students.find(
        s => s.id === id
    );

    if (!student) {
        return res.send("Student not found");
    }

    res.render("edit", { student });
};


// UPDATE STUDENT
export const updateStudent = (req, res) => {

    const id = parseInt(req.params.id);

    const student = students.find(
        s => s.id === id
    );

    if (!student) {
        return res.send("Student not found");
    }

    student.name = req.body.name;
    student.course = req.body.course;
    student.marks = req.body.marks;

    res.redirect("/");
};


// DELETE STUDENT
export const deleteStudent = (req, res) => {

    const id = parseInt(req.params.id);

    students = students.filter(
        s => s.id !== id
    );

    res.redirect("/");
};