const studentDetails = {
  name: "Siya Shekhawat",
  rollNumber: "653",
  usn: "01FE25BCS413",
  course: "Computer Science and Engineering",
  year: "Second Year",
  college: "KLE Technological University",
  hometown: "Jaipur, Rajasthan",
  subject: "Web Technologies"
};

function getGreeting(name) {
  return "Hello from Node.js, " + name + "!";
}

module.exports = {
  studentDetails,
  getGreeting
};
