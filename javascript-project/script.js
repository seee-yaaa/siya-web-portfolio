// 1. Variables and Data Types
let showTypesBtn = document.getElementById("showTypesBtn");
showTypesBtn.addEventListener("click", function () {
  let studentName = "Siya Shekhawat";
  let currentYear = 2;
  let enjoysWebDev = true;
  let skills = ["HTML", "CSS", "JavaScript"];
  let collegeInfo = { name: "KLE Technological University", subject: "Web Technologies" };

  let result = "";
  result += "studentName = " + studentName + " (" + typeof studentName + ")<br>";
  result += "currentYear = " + currentYear + " (" + typeof currentYear + ")<br>";
  result += "enjoysWebDev = " + enjoysWebDev + " (" + typeof enjoysWebDev + ")<br>";
  result += "skills = [" + skills.join(", ") + "] (" + typeof skills + " / Array)<br>";
  result += "collegeInfo = " + collegeInfo.name + ", " + collegeInfo.subject + " (" + typeof collegeInfo + ")";

  document.getElementById("typesOutput").innerHTML = result;
});

// 2. Operators (Calculator)
function calculate(operator) {
  let a = Number(document.getElementById("num1").value);
  let b = Number(document.getElementById("num2").value);
  let answer;

  if (operator === "+") {
    answer = a + b;
  } else if (operator === "-") {
    answer = a - b;
  } else if (operator === "*") {
    answer = a * b;
  } else if (operator === "/") {
    if (b === 0) {
      document.getElementById("calcOutput").innerText = "Cannot divide by zero.";
      return;
    }
    answer = (a / b).toFixed(2);
  }

  document.getElementById("calcOutput").innerText = a + " " + operator + " " + b + " = " + answer;
}

// 3. Conditional Statements
let checkGradeBtn = document.getElementById("checkGradeBtn");
checkGradeBtn.addEventListener("click", function () {
  let rawMarks = document.getElementById("marksInput").value;
  let marks = Number(rawMarks);
  let output = document.getElementById("gradeOutput");

  if (rawMarks === "" || marks < 0 || marks > 100) {
    output.innerText = "Please enter valid marks between 0 and 100.";
  } else if (marks >= 90) {
    output.innerText = "Marks: " + marks + " — Grade: A+ (Excellent)";
  } else if (marks >= 75) {
    output.innerText = "Marks: " + marks + " — Grade: A (Very Good)";
  } else if (marks >= 60) {
    output.innerText = "Marks: " + marks + " — Grade: B (Good)";
  } else if (marks >= 40) {
    output.innerText = "Marks: " + marks + " — Grade: C (Pass)";
  } else {
    output.innerText = "Marks: " + marks + " — Grade: F (Needs Improvement)";
  }
});

// 4. Loops
let generateTableBtn = document.getElementById("generateTableBtn");
generateTableBtn.addEventListener("click", function () {
  let num = Number(document.getElementById("tableNum").value);
  let lines = "";

  for (let i = 1; i <= 10; i++) {
    lines += num + " x " + i + " = " + (num * i) + "<br>";
  }

  document.getElementById("tableOutput").innerHTML = lines;
});

// 5. Functions
function makeGreeting(name) {
  let hour = new Date().getHours();
  if (hour < 12) {
    return "Good morning, " + name + "! Have a productive lab session.";
  } else if (hour < 17) {
    return "Good afternoon, " + name + "! Keep practicing JavaScript.";
  } else {
    return "Good evening, " + name + "! Nice work studying today.";
  }
}

document.getElementById("greetBtn").addEventListener("click", function () {
  let name = document.getElementById("greetName").value.trim();
  if (name === "") {
    name = "Student";
  }
  document.getElementById("greetOutput").innerText = makeGreeting(name);
});

// 6. Arrays
let topics = ["HTML Basics", "CSS Box Model", "JavaScript Functions", "DOM Events"];

function renderTopics() {
  let list = document.getElementById("topicList");
  list.innerHTML = "";

  for (let i = 0; i < topics.length; i++) {
    let item = document.createElement("li");
    item.innerText = topics[i];
    list.appendChild(item);
  }

  document.getElementById("topicCount").innerText = "Total topics in array: " + topics.length;
}

document.getElementById("addTopicBtn").addEventListener("click", function () {
  let input = document.getElementById("newTopic");
  let value = input.value.trim();

  if (value !== "") {
    topics.push(value);
    input.value = "";
    renderTopics();
  }
});

renderTopics();

// 7. DOM Manipulation & Button Clicks
let domBox = document.getElementById("domBox");
let colorStep = 0;
let boxColors = ["#fae3d7", "#d8e8dc", "#e8e3f5", "#eef5f7"];

document.getElementById("changeTextBtn").addEventListener("click", function () {
  domBox.innerText = "The text was changed using document.getElementById() and innerText!";
});

document.getElementById("changeColorBtn").addEventListener("click", function () {
  domBox.style.backgroundColor = boxColors[colorStep];
  colorStep = (colorStep + 1) % boxColors.length;
});

document.getElementById("resetDomBtn").addEventListener("click", function () {
  domBox.innerText = "This box can be updated using JavaScript DOM methods.";
  domBox.style.backgroundColor = "#eef5f7";
  colorStep = 0;
});

// 8. Basic Form Validation
let feedbackForm = document.getElementById("feedbackForm");
feedbackForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let name = document.getElementById("userName").value.trim();
  let email = document.getElementById("userEmail").value.trim();
  let message = document.getElementById("userMessage").value.trim();
  let result = document.getElementById("formResult");

  if (name === "") {
    result.className = "error-msg";
    result.innerText = "Please enter your name.";
    return;
  }

  if (email === "" || email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    result.className = "error-msg";
    result.innerText = "Please enter a valid email address.";
    return;
  }

  if (message.length < 10) {
    result.className = "error-msg";
    result.innerText = "Message must be at least 10 characters long.";
    return;
  }

  result.className = "success-msg";
  result.innerText = "Thank you, " + name + "! Your feedback passed validation.";
  feedbackForm.reset();
});
