import { useState } from "react";

function HeaderBanner({ name, college, subject }) {
  return (
    <header className="header">
      <h1>React Basics Practical</h1>
      <p>
        {name} &bull; {college} &bull; {subject}
      </p>
    </header>
  );
}

function TopicRow({ topic, onToggle, onDelete }) {
  return (
    <li className={topic.done ? "topic-item done" : "topic-item"}>
      <span className="topic-title">
        {topic.title} —{" "}
        <strong>{topic.done ? "Completed" : "Pending"}</strong>
      </span>
      <div className="topic-actions">
        <button className="btn-small" onClick={() => onToggle(topic.id)}>
          {topic.done ? "Undo" : "Mark Done"}
        </button>
        <button
          className="btn-small btn-danger"
          onClick={() => onDelete(topic.id)}
        >
          Remove
        </button>
      </div>
    </li>
  );
}

function App() {
  const [practiceCount, setPracticeCount] = useState(0);
  const [showTips, setShowTips] = useState(false);
  const [newTopic, setNewTopic] = useState("");
  const [topics, setTopics] = useState([
    { id: 1, title: "Understanding JSX", done: true },
    { id: 2, title: "Creating Components and Props", done: true },
    { id: 3, title: "Using useState Hook", done: false },
    { id: 4, title: "Conditional and List Rendering", done: false }
  ]);

  function handleAddTopic(event) {
    event.preventDefault();
    const trimmed = newTopic.trim();
    if (trimmed === "") {
      return;
    }

    const item = {
      id: Date.now(),
      title: trimmed,
      done: false
    };

    setTopics([...topics, item]);
    setNewTopic("");
  }

  function handleToggleTopic(id) {
    const updated = topics.map((topic) =>
      topic.id === id ? { ...topic, done: !topic.done } : topic
    );
    setTopics(updated);
  }

  function handleDeleteTopic(id) {
    const remaining = topics.filter((topic) => topic.id !== id);
    setTopics(remaining);
  }

  const completedCount = topics.filter((topic) => topic.done).length;

  return (
    <div className="page">
      <HeaderBanner
        name="Siya Shekhawat"
        college="KLE Technological University"
        subject="Web Technologies"
      />

      <main className="container">
        <section className="card">
          <h2>1. useState &amp; Event Handling (Practice Counter)</h2>
          <p>Keep track of how many coding exercises you practiced today:</p>
          <p className="counter-value">Exercises Done: {practiceCount}</p>
          <div className="button-row">
            <button onClick={() => setPracticeCount(practiceCount + 1)}>
              +1 Exercise
            </button>
            <button
              onClick={() =>
                setPracticeCount(practiceCount > 0 ? practiceCount - 1 : 0)
              }
            >
              -1
            </button>
            <button
              className="btn-outline"
              onClick={() => setPracticeCount(0)}
            >
              Reset
            </button>
          </div>
        </section>

        <section className="card">
          <h2>2. Conditional Rendering (React Study Notes)</h2>
          <button onClick={() => setShowTips(!showTips)}>
            {showTips ? "Hide Study Notes" : "Show Study Notes"}
          </button>

          {showTips ? (
            <div className="notes-box">
              <ul>
                <li>Components are JavaScript functions that return JSX.</li>
                <li>Props pass data from a parent component to a child.</li>
                <li>useState stores values that change over time.</li>
                <li>Use a unique key prop when rendering lists with map().</li>
              </ul>
            </div>
          ) : (
            <p className="muted">
              Click the button above to read quick beginner React notes.
            </p>
          )}
        </section>

        <section className="card">
          <h2>3. List Rendering, Props &amp; Forms (Topic Tracker)</h2>
          <p className="summary">
            Completed: <strong>{completedCount}</strong> / {topics.length}
          </p>

          <form className="topic-form" onSubmit={handleAddTopic}>
            <input
              type="text"
              placeholder="Add a React topic to learn..."
              value={newTopic}
              onChange={(event) => setNewTopic(event.target.value)}
            />
            <button type="submit">Add Topic</button>
          </form>

          {topics.length === 0 ? (
            <p className="muted">No topics left. Add one using the box above.</p>
          ) : (
            <ul className="topic-list">
              {topics.map((topic) => (
                <TopicRow
                  key={topic.id}
                  topic={topic}
                  onToggle={handleToggleTopic}
                  onDelete={handleDeleteTopic}
                />
              ))}
            </ul>
          )}
        </section>
      </main>

      <footer className="footer">
        <p>Built with React + Vite &bull; Running at http://localhost:5173/</p>
      </footer>
    </div>
  );
}

export default App;
