import { useState } from "react";

function Register() {
  const [username, setUsername] = useState("");
  
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleRegister = () => {
    setMessage("");

    // ✅ CONTROLLI FRONTEND
    if (!username || !password || !confirmPassword) {
      setMessage("Compila tutti i campi");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Le password non coincidono");
      return;
    }

    fetch("http://vito117.pythonanywhere.com/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username,
        
        password
      })
    })
      .then(res => res.json())
      .then(data => {
        if (data.error) {
          setMessage(data.error);
        } else {
          setMessage("Registrazione avvenuta! Ora puoi fare login.");
        }
      });
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow">
            <div className="card-body">
              <h3 className="text-center mb-4">Registrazione</h3>

              <input
                className="form-control mb-3"
                placeholder="Login (username)"
                value={username}
                onChange={e => setUsername(e.target.value)}
              />

              

              <input
                type="password"
                className="form-control mb-3"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />

              <input
                type="password"
                className="form-control mb-3"
                placeholder="Conferma password"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
              />

              <button
                className="btn btn-primary w-100"
                onClick={handleRegister}
              >
                Registrati
              </button>

              {message && (
                <div className="alert alert-info mt-3 text-center">
                  {message}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
