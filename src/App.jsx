import { useState, useEffect } from "react";

const ROUND_OPTIONS = ["Online Test", "Technical 1", "Technical 2", "HR"];
const TOPIC_OPTIONS = ["DSA", "DBMS", "OS", "OOP", "JavaScript", "System Design", "Other"];
const DIFFICULTY_OPTIONS = ["Easy", "Medium", "Hard"];

function App() {
  const [questions, setQuestions] = useState([]);
  const [form, setForm] = useState({
    company: "",
    round: "",
    topic: "",
    difficulty: "",
    question: "",
    notes: "",
  });

  const [filters, setFilters] = useState({
    company: "",
    topic: "",
    difficulty: "",
  });

  useEffect(() => {
    const saved = localStorage.getItem("interviewQuestions");
    if (saved) {
      setQuestions(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("interviewQuestions", JSON.stringify(questions));
  }, [questions]);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddQuestion = (e) => {
    e.preventDefault();

    if (!form.company || !form.round || !form.topic || !form.difficulty || !form.question) {
      alert("Please fill in company, round, topic, difficulty and question.");
      return;
    }

    const newQuestion = {
      id: Date.now().toString(),
      ...form,
      date: new Date().toISOString().slice(0, 10),
    };

    setQuestions((prev) => [newQuestion, ...prev]);

    setForm({
      company: "",
      round: "",
      topic: "",
      difficulty: "",
      question: "",
      notes: "",
    });
  };

  const filteredQuestions = questions.filter((q) => {
    if (filters.company && !q.company.toLowerCase().includes(filters.company.toLowerCase())) {
      return false;
    }
    if (filters.topic && q.topic !== filters.topic) {
      return false;
    }
    if (filters.difficulty && q.difficulty !== filters.difficulty) {
      return false;
    }
    return true;
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        margin: 0,
        padding: "2rem 1rem",
        boxSizing: "border-box",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        background: "#020617",
        color: "#e5e7eb",
        fontFamily:
          "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "960px",
          width: "100%",
          margin: "0 auto",
        }}
      >
        <header style={{ marginBottom: "1.5rem" }}>
          <h1 style={{ fontSize: "1.8rem", marginBottom: "0.25rem" }}>
            Interview Question Log
          </h1>
          <p style={{ fontSize: "0.95rem", color: "#9ca3af" }}>
            Track questions from online tests and interviews by company, round, topic and difficulty.
          </p>
        </header>

        <form
          onSubmit={handleAddQuestion}
          style={{
            background: "#0f172a",
            padding: "1.75rem 1.75rem 0.5rem",
            borderRadius: "0.75rem",
            marginBottom: "2rem",
            boxShadow: "0 20px 40px rgba(0,0,0,0.35)",
          }}
        >
          {/* TOP GRID */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              columnGap: "1rem",
              rowGap: "0.9rem",
              marginBottom: "0.5rem",
              marginBottom: "1.5rem",
            }}
          >
            <div style={{ minWidth: 0, marginBottom: "0.25rem" }}>
              <label style={{ fontSize: "0.8rem", marginBottom: "0.25rem", display: "block" }}>
                Company *
              </label>
              <input
                name="company"
                value={form.company}
                onChange={handleFormChange}
                placeholder="e.g. TCS, rtCamp"
                style={{
                  width: "100%",
                  padding: "0.5rem 0.15rem",
                  borderRadius: "0.5rem",
                  border: "1px solid #1f2937",
                  background: "#020617",
                  color: "#e5e7eb",
                }}
              />
            </div>

            <div style={{ minWidth: 0, marginBottom: "0.25rem" }}>
              <label style={{ fontSize: "0.8rem", marginBottom: "0.25rem", display: "block" }}>
                Round *
              </label>
              <select
                name="round"
                value={form.round}
                onChange={handleFormChange}
                style={{
                  width: "100%",
                  padding: "0.5rem 0.75rem",
                  borderRadius: "0.5rem",
                  border: "1px solid #1f2937",
                  background: "#020617",
                  color: "#e5e7eb",
                }}
              >
                <option value="">Select round</option>
                {ROUND_OPTIONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ minWidth: 0, marginBottom: "0.25rem" }}>
              <label style={{ fontSize: "0.8rem", marginBottom: "0.25rem", display: "block" }}>
                Topic *
              </label>
              <select
                name="topic"
                value={form.topic}
                onChange={handleFormChange}
                style={{
                  width: "100%",
                  padding: "0.5rem 0.75rem",
                  borderRadius: "0.5rem",
                  border: "1px solid #1f2937",
                  background: "#020617",
                  color: "#e5e7eb",
                }}
              >
                <option value="">Select topic</option>
                {TOPIC_OPTIONS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ minWidth: 0, marginBottom: "0.25rem" }}>
              <label style={{ fontSize: "0.8rem", marginBottom: "0.25rem", display: "block" }}>
                Difficulty *
              </label>
              <select
                name="difficulty"
                value={form.difficulty}
                onChange={handleFormChange}
                style={{
                  width: "100%",
                  padding: "0.5rem 0.75rem",
                  borderRadius: "0.5rem",
                  border: "1px solid #1f2937",
                  background: "#020617",
                  color: "#e5e7eb",
                }}
              >
                <option value="">Select difficulty</option>
                {DIFFICULTY_OPTIONS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ marginBottom: "0.75rem" }}>
            <label style={{ fontSize: "0.8rem", marginBottom: "0.25rem", display: "block" }}>
              Question (short) *
            </label>
            <textarea
              name="question"
              value={form.question}
              onChange={handleFormChange}
              rows={1}
              placeholder="e.g. Given an array, find the first non-repeating element."
              style={{
                width: "100%",
                padding: "0.5rem 0.75rem",
                borderRadius: "0.5rem",
                border: "1px solid #1f2937",
                background: "#020617",
                color: "#e5e7eb",
                resize: "vertical",
              }}
            />
          </div>

          <div style={{ marginBottom: "0.75rem" }}>
            <label style={{ fontSize: "0.8rem", marginBottom: "0.25rem", display: "block" }}>
              Notes (your approach, mistakes, links)
            </label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleFormChange}
              rows={2}
              placeholder="How you approached it, edge cases, where you got stuck, etc."
              style={{
                width: "100%",
                padding: "0.5rem 0.75rem",
                borderRadius: "0.5rem",
                border: "1px solid #1f2937",
                background: "#020617",
                color: "#e5e7eb",
                resize: "vertical",
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              marginTop: "0.5rem",
              padding: "0.6rem 1.2rem",
              borderRadius: "999px",
              border: "none",
              background: "#22c55e",
              color: "#022c22",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Add Question
          </button>
        </form>

        <section
          style={{
            marginBottom: "1rem",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            columnGap: "1rem",
            rowGap: "0.75rem",
          }}
        >
          <div style={{ marginBottom: "0.25rem" }}>
            <label style={{ fontSize: "0.8rem", marginBottom: "0.3rem", display: "block" }}>
              Filter by company
            </label>
            <input
              name="company"
              value={filters.company}
              onChange={handleFilterChange}
              placeholder="Search company"
              style={{
                width: "100%",
                padding: "0.5rem 0.15rem",
                borderRadius: "0.5rem",
                border: "1px solid #1f2937",
                background: "#020617",
                color: "#e5e7eb",
              }}
            />
          </div>

          <div style={{ marginBottom: "0.25rem" }}>
            <label style={{ fontSize: "0.8rem", marginBottom: "0.25rem", display: "block" }}>
              Filter by topic
            </label>
            <select
              name="topic"
              value={filters.topic}
              onChange={handleFilterChange}
              style={{
                width: "100%",
                padding: "0.45rem 0.75rem",
                borderRadius: "0.5rem",
                border: "1px solid #1f2937",
                background: "#020617",
                color: "#e5e7eb",
              }}
            >
              <option value="">All topics</option>
              {TOPIC_OPTIONS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: "0.25rem" }}>
            <label style={{ fontSize: "0.8rem", marginBottom: "0.25rem", display: "block" }}>
              Filter by difficulty
            </label>
            <select
              name="difficulty"
              value={filters.difficulty}
              onChange={handleFilterChange}
              style={{
                width: "100%",
                padding: "0.45rem 0.75rem",
                borderRadius: "0.5rem",
                border: "1px solid #1f2937",
                background: "#020617",
                color: "#e5e7eb",
              }}
            >
              <option value="">All levels</option>
              {DIFFICULTY_OPTIONS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        </section>

        <section>
          {filteredQuestions.length === 0 ? (
            <p style={{ fontSize: "0.95rem", color: "#9ca3af" }}>
              No questions logged yet. Add your first interview/online test question above.
            </p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {filteredQuestions.map((q) => (
                <article
                  key={q.id}
                  style={{
                    background: "#020617",
                    borderRadius: "0.75rem",
                    padding: "0.9rem 1rem",
                    border: "1px solid #1f2937",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "0.4rem",
                      gap: "0.5rem",
                      flexWrap: "wrap",
                    }}
                  >
                    <div>
                      <strong>{q.company}</strong>
                      <span style={{ fontSize: "0.85rem", color: "#9ca3af", marginLeft: "0.4rem" }}>
                        {q.round} • {q.topic}
                      </span>
                    </div>
                    <div style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
                      <span
                        style={{
                          fontSize: "0.75rem",
                          padding: "0.15rem 0.45rem",
                          borderRadius: "999px",
                          background:
                            q.difficulty === "Easy"
                              ? "#022c22"
                              : q.difficulty === "Medium"
                              ? "#1f2937"
                              : "#450a0a",
                          color:
                            q.difficulty === "Easy"
                              ? "#bbf7d0"
                              : q.difficulty === "Medium"
                              ? "#e5e7eb"
                              : "#fecaca",
                        }}
                      >
                        {q.difficulty}
                      </span>
                      <span style={{ fontSize: "0.75rem", color: "#6b7280" }}>{q.date}</span>
                    </div>
                  </div>

                  <p style={{ fontSize: "0.95rem", marginBottom: "0.35rem" }}>
                    {q.question}
                  </p>

                  {q.notes && (
                    <p style={{ fontSize: "0.85rem", color: "#9ca3af" }}>{q.notes}</p>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default App;
