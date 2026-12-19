// Basic Node.js HTTP Server using built-in modules and a custom module

const http = require("http");
const os = require("os");
const { studentDetails, getGreeting } = require("./studentInfo");

const PORT = process.env.PORT || 3000;

function renderPage(title, bodyHtml) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${title} | Node.js Practical</title>
  <style>
    body {
      font-family: "Segoe UI", Arial, sans-serif;
      background-color: #faf8f5;
      color: #262626;
      margin: 0;
      padding: 0;
      line-height: 1.6;
    }
    header {
      background-color: #1f4e5f;
      color: #ffffff;
      padding: 20px;
      text-align: center;
      border-bottom: 5px solid #c45c3e;
    }
    nav {
      background-color: #f2ede6;
      padding: 10px;
      text-align: center;
      border-bottom: 1px solid #dfd7cb;
    }
    nav a {
      color: #1f4e5f;
      text-decoration: none;
      font-weight: bold;
      margin: 0 12px;
    }
    nav a:hover {
      color: #c45c3e;
      text-decoration: underline;
    }
    main {
      max-width: 800px;
      margin: 24px auto;
      background-color: #ffffff;
      border: 1px solid #dfd7cb;
      border-radius: 8px;
      padding: 22px;
    }
    h2 {
      color: #1f4e5f;
      margin-top: 0;
    }
    code {
      background-color: #f2ede6;
      padding: 2px 5px;
      border-radius: 3px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 12px;
    }
    th, td {
      border: 1px solid #dfd7cb;
      padding: 8px 10px;
      text-align: left;
    }
    th {
      background-color: #f2ede6;
      color: #1f4e5f;
    }
  </style>
</head>
<body>
  <header>
    <h1>Node.js Basic HTTP Server</h1>
    <p>Web Technologies Lab Practical — by ${studentDetails.name}</p>
  </header>
  <nav>
    <a href="/">Home</a>
    <a href="/about">About Student</a>
    <a href="/modules">Modules Demo</a>
  </nav>
  <main>
    ${bodyHtml}
  </main>
</body>
</html>`;
}

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    const html = renderPage(
      "Home",
      `
      <h2>${getGreeting(studentDetails.name)}</h2>
      <p>
        <strong>What is Node.js?</strong> Node.js is an open-source runtime environment that lets you run JavaScript code outside the web browser—for example, in the terminal or to build web servers.
      </p>
      <p>
        This page is being served directly from a local Node.js server created with the built-in <code>http</code> module on <code>http://localhost:${PORT}</code>.
      </p>
      <h3>How to Execute This File</h3>
      <p>Open a terminal inside the <code>node-project</code> folder and run:</p>
      <p><code>node server.js</code></p>
      <p>Current server time: <strong>${new Date().toLocaleString()}</strong></p>
      `
    );
    res.end(html);
  } else if (req.url === "/about") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    const html = renderPage(
      "About",
      `
      <h2>Student Details (from custom module)</h2>
      <p>This information is imported from <code>./studentInfo.js</code> using <code>require()</code>.</p>
      <table>
        <tr><th>Name</th><td>${studentDetails.name}</td></tr>
        <tr><th>Roll Number</th><td>${studentDetails.rollNumber}</td></tr>
        <tr><th>USN</th><td>${studentDetails.usn}</td></tr>
        <tr><th>Course</th><td>${studentDetails.course}</td></tr>
        <tr><th>Year</th><td>${studentDetails.year}</td></tr>
        <tr><th>College</th><td>${studentDetails.college}</td></tr>
        <tr><th>Hometown</th><td>${studentDetails.hometown}</td></tr>
        <tr><th>Subject</th><td>${studentDetails.subject}</td></tr>
      </table>
      `
    );
    res.end(html);
  } else if (req.url === "/modules") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    const html = renderPage(
      "Modules",
      `
      <h2>Built-in &amp; Custom Modules Used</h2>
      <ul>
        <li><strong>http</strong> (built-in): creates the local server and sends responses.</li>
        <li><strong>os</strong> (built-in): reads basic system information.</li>
        <li><strong>studentInfo.js</strong> (custom): exports student data and a greeting function.</li>
      </ul>
      <h3>Sample Output from <code>os</code> Module</h3>
      <table>
        <tr><th>Operating System Platform</th><td>${os.platform()}</td></tr>
        <tr><th>Node.js Version</th><td>${process.version}</td></tr>
        <tr><th>CPU Architecture</th><td>${os.arch()}</td></tr>
      </table>
      `
    );
    res.end(html);
  } else {
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    res.end(
      renderPage(
        "Not Found",
        `<h2>404 — Page Not Found</h2><p>The route <code>${req.url}</code> does not exist. Go back to <a href="/">Home</a>.</p>`
      )
    );
  }
});

server.listen(PORT, () => {
  console.log("Node.js server is running at http://localhost:" + PORT + "/");
});
