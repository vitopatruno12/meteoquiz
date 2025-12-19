import { useEffect, useState } from "react";

function Quiz() {
  const [question, setQuestion] = useState(null);
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("");

  const username = localStorage.getItem("username");

  const loadQuestion = () => {
    fetch("http://vito117.pythonanywhere.com/quiz")
      .then(res => res.json())
      .then(data => {
        setQuestion(data);
        setMessage("");
      });
  };

  useEffect(() => {
    if (username) {
      loadQuestion();
    }
  }, [username]);

  // 🔒 PROTEZIONE QUIZ (DOPO HOOKS)
  if (!username) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger text-center">
          Devi effettuare il login per accedere al quiz
        </div>
      </div>
    );
  }

  if (!question) {
    return <p className="text-center mt-5">Caricamento...</p>;
  }

  const answer = (index) => {
    let newScore = score;

    if (index + 1 === question.correct) {
      newScore = score + 1;
      setScore(newScore);
      setMessage("✅ Risposta corretta!");
    } else {
      setMessage("❌ Risposta sbagliata");
    }

    fetch("http://vito117.pythonanywhere.com/update-score", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: username,
        score: newScore
      })
    });

    setTimeout(loadQuestion, 1000);
  };

  return (
    <div className="container mt-5">
      <div className="card shadow">
        <div className="card-body">
          <h4>{question.question}</h4>

          {question.options.map((opt, i) => (
            <button
              key={i}
              className="btn btn-outline-primary w-100 mt-2"
              onClick={() => answer(i)}
            >
              {opt}
            </button>
          ))}

          <div className="mt-3 text-center">
            <strong>Punteggio: {score}</strong>
          </div>

          {message && (
            <div className="alert alert-info mt-3 text-center">
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Quiz;
