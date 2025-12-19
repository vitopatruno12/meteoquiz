import React, { useState} from "react";



function Login(){

    const [ username, setUsername] = useState("");
    const [password , setPassword] = useState("");
    const [message , setMessage] = useState("");

  const handleLogin = () => {
    fetch("http://vito117.pythonanywhere.com/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (!data.error) {
         localStorage.setItem("username", username);
         window.location.href = "/";

          setMessage("Login riuscito");
        } else {
          setMessage(data.message);
        }
      });
  
    };


    return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow">
            <div className="card-body">
              <h3 className="text-center mb-4">Login</h3>

              <input
                className="form-control mb-3"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />

              <input
                type="password"
                className="form-control mb-3"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button className="btn btn-success w-100" onClick={handleLogin}>
                Accedi
              </button>

              <div className="text-center mt-3">
  <p>
    Non hai un account?{" "}
    <a href="/register">Registrati</a>
  </p>
</div>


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


export default Login;