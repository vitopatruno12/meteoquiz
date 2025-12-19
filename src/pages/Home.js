import React, { useState } from "react";

function Home() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState([]);
  const [error, setError] = useState("");

  // 🔹 Nome del giorno (lunedì, martedì, ...)
  const getDayName = (dateString) => {
    return new Date(dateString).toLocaleDateString("it-IT", {
      weekday: "long",
    });
  };

  // 🔹 Formatta temperatura a 2 cifre decimali
  const formatTemp = (temp) => Number(temp).toFixed(2);

  const fetchWeather = () => {
    setError("");
    setWeather([]);

    fetch(`http://vito117.pythonanywhere.com/weather?city=${city}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          setError(data.error);
        } else {
          setWeather(data);
        }
      })
      .catch(() => {
        setError("Errore di connessione al server");
      });
  };

  return (
    <>
      {/* HERO */}
      <div className="bg-dark text-light py-5">
        <div className="container text-center">
          <h1 className="display-4 fw-bold">Meteo App</h1>
          <p className="lead">
            Controlla il meteo reale della tua città
          </p>
        </div>
      </div>

      {/* SEARCH */}
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card shadow">
              <div className="card-body">
                <input
                  className="form-control mb-3"
                  placeholder="Inserisci città (es. Roma)"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />

                <button
                  className="btn btn-primary w-100"
                  onClick={fetchWeather}
                >
                  Cerca meteo
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ERROR */}
      {error && (
        <div className="container mt-4">
          <div className="alert alert-danger text-center">
            {error}
          </div>
        </div>
      )}

      {/* TABLE */}
      {weather.length > 0 && (
        <div className="container mt-5 mb-5">
          <h3 className="text-center mb-4">
            Previsioni 3 giorni
          </h3>

          <table className="table table-bordered table-striped shadow">
            <thead className="table-primary">
              <tr>
                <th>Giorno</th>
                <th>Data</th>
                <th>🌞 Giorno</th>
                <th>🌙 Notte</th>
                <th>Umidità</th>
                <th>Descrizione</th>
              </tr>
            </thead>
            <tbody>
              {weather.map((day, index) => (
                <tr key={index}>
                  <td className="text-capitalize fw-bold">
                    {getDayName(day.date)}
                  </td>
                  <td>{day.date}</td>
                  <td>{formatTemp(day.temp)} °C</td>
                  <td>{formatTemp(day.temp - 5)} °C</td>
                  <td>{day.humidity} %</td>
                  <td>{day.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

export default Home;
