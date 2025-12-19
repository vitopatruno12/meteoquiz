import { useEffect, useState } from "react";

function Leaderboard() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://vito117.pythonanywhere.com/leaderboard")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">🏆 Classifica</h2>

      <table className="table table-bordered table-striped shadow">
        <thead className="table-dark">
          <tr>
            <th>Posizione</th>
            <th>Utente</th>
            <th>Punteggio</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>{u.username}</td>
              <td>{u.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Leaderboard;
