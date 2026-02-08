import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';

export default function App() {
  const [ville, setVille] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const moroccanCities = ['Al Hoceima', 'Nador', 'Fes', 'Ifrane', 'Meknes', 'Rabat', 'Casablanca', 'Marrakech', 'Tangier'];

  const searchWeather = async () => {
    if (!ville.trim()) {
      setError('Veuillez entrer une ville');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const API = `https://goweather.herokuapp.com/weather/${ville}`;
      const response = await axios.get(API);
      setWeatherData({ ...response.data, cityName: ville });
      setLoading(false);
    } catch (err) {
      setError('Erreur lors de la récupération des données météo');
      setLoading(false);
      setWeatherData(null);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') searchWeather();
  };

  const getWeatherIcon = (description) => {
    const desc = description?.toLowerCase() || '';
    if (desc.includes('sun') || desc.includes('clear')) return '☀️';
    if (desc.includes('cloud')) return '☁️';
    if (desc.includes('rain')) return '🌧️';
    if (desc.includes('snow')) return '❄️';
    if (desc.includes('storm')) return '⛈️';
    return '🌤️';
  };

  const formatDate = (daysToAdd = 0) => {
    const date = new Date();
    date.setDate(date.getDate() + daysToAdd);
    return date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  };

  return (
    <>
      <style>{`
        .weather-app { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); min-height: 100vh; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
        .search-card { background: rgba(255, 255, 255, 0.15); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.2); transition: transform 0.3s ease; }
        .search-card:hover { transform: translateY(-5px); }
        .search-card h1 { font-size: 2.5rem; text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3); }
        .search-card .form-control { background: rgba(255, 255, 255, 0.9); border: 2px solid rgba(255, 255, 255, 0.3); font-size: 1.1rem; transition: all 0.3s ease; }
        .search-card .form-control:focus { background: white; border-color: #667eea; box-shadow: 0 0 0 0.25rem rgba(102, 126, 234, 0.25); }
        .search-card .btn-primary { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border: none; font-weight: 600; transition: all 0.3s ease; }
        .search-card .btn-primary:hover { transform: scale(1.05); box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3); }
        .search-card .btn-outline-light { border: 2px solid rgba(255, 255, 255, 0.5); color: white; font-weight: 500; transition: all 0.3s ease; }
        .search-card .btn-outline-light:hover { background: white; color: #667eea; transform: translateY(-2px); }
        .current-weather-card { background: linear-gradient(135deg, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0.1) 100%); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.3); animation: fadeInUp 0.6s ease; }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .weather-icon-large { font-size: 8rem; animation: float 3s ease-in-out infinite; }
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-20px); } }
        .weather-icon-medium { font-size: 4rem; }
        .detail-item { background: rgba(255, 255, 255, 0.1); border: 1px solid rgba(255, 255, 255, 0.2); display: flex; align-items: center; gap: 1rem; transition: all 0.3s ease; }
        .detail-item:hover { background: rgba(255, 255, 255, 0.2); transform: translateX(10px); }
        .detail-icon { font-size: 2rem; }
        .forecast-card { background: linear-gradient(135deg, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0.1) 100%); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.3); transition: all 0.3s ease; animation: fadeInUp 0.6s ease; }
        .forecast-card:hover { transform: translateY(-10px); box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3); background: linear-gradient(135deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.2) 100%); }
        .empty-state-icon { font-size: 8rem; animation: pulse 2s ease-in-out infinite; }
        @keyframes pulse { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.1); opacity: 0.8; } }
        .alert { background: rgba(220, 53, 69, 0.9); border: 1px solid rgba(255, 255, 255, 0.3); color: white; font-weight: 500; }
        .text-white { text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.2); }
        @media (max-width: 768px) { .search-card h1 { font-size: 2rem; } .weather-icon-large { font-size: 5rem; } .display-1 { font-size: 4rem; } }
      `}</style>

      <div className="weather-app min-vh-100 d-flex flex-column">
        <div className="container py-4">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="search-card p-4 rounded-4 shadow-lg">
                <h1 className="text-center mb-4 text-white fw-bold">🌍 Météo Maroc</h1>
                
                <div className="input-group mb-3">
                  <input type="text" className="form-control form-control-lg" placeholder="Entrez une ville..." value={ville} onChange={(e) => setVille(e.target.value)} onKeyPress={handleKeyPress} />
                  <button className="btn btn-primary btn-lg px-4" onClick={searchWeather} disabled={loading}>
                    {loading ? <span className="spinner-border spinner-border-sm me-2" /> : '🔍 '}
                    Rechercher
                  </button>
                </div>

                <div className="d-flex flex-wrap gap-2 justify-content-center">
                  {moroccanCities.map((city) => (
                    <button key={city} className="btn btn-outline-light btn-sm rounded-pill" onClick={() => { setVille(city); setTimeout(() => searchWeather(), 100); }}>
                      {city}
                    </button>
                  ))}
                </div>

                {error && <div className="alert alert-danger mt-3 mb-0" role="alert">⚠️ {error}</div>}
              </div>
            </div>
          </div>
        </div>

        {weatherData && (
          <div className="container flex-grow-1 pb-5">
            <div className="row justify-content-center">
              <div className="col-lg-10">
                <div className="current-weather-card mb-4 p-4 rounded-4 shadow-lg">
                  <h2 className="text-center text-white mb-4 fw-bold">📍 {weatherData.cityName.toUpperCase()}</h2>
                  
                  <div className="row align-items-center">
                    <div className="col-md-6 text-center mb-4 mb-md-0">
                      <div className="weather-icon-large mb-3">{getWeatherIcon(weatherData.description)}</div>
                      <h1 className="display-1 fw-bold text-white mb-0">{weatherData.temperature}</h1>
                      <p className="text-white-50 mb-0">{formatDate()}</p>
                    </div>
                    
                    <div className="col-md-6">
                      <div className="weather-details">
                        <div className="detail-item p-3 mb-3 rounded-3">
                          <span className="detail-icon">🌡️</span>
                          <div>
                            <small className="text-white-50 d-block">Température</small>
                            <strong className="text-white fs-5">{weatherData.temperature}</strong>
                          </div>
                        </div>
                        
                        <div className="detail-item p-3 mb-3 rounded-3">
                          <span className="detail-icon">💨</span>
                          <div>
                            <small className="text-white-50 d-block">Vent</small>
                            <strong className="text-white fs-5">{weatherData.wind}</strong>
                          </div>
                        </div>
                        
                        <div className="detail-item p-3 rounded-3">
                          <span className="detail-icon">🌤️</span>
                          <div>
                            <small className="text-white-50 d-block">Conditions</small>
                            <strong className="text-white fs-5">{weatherData.description}</strong>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {weatherData.forecast && weatherData.forecast.length > 0 && (
                  <>
                    <h3 className="text-white text-center mb-4 fw-bold">📅 Prévisions sur 3 jours</h3>
                    
                    <div className="row g-4">
                      {weatherData.forecast.map((day, index) => (
                        <div key={index} className="col-md-4">
                          <div className="forecast-card p-4 rounded-4 shadow text-center h-100">
                            <p className="text-white-50 mb-3">{formatDate(parseInt(day.day))}</p>
                            <div className="weather-icon-medium mb-3">🌤️</div>
                            <h3 className="text-white fw-bold mb-4">{day.temperature}</h3>
                            <div className="d-flex justify-content-center align-items-center gap-3">
                              <div>
                                <small className="text-white-50 d-block">Vent</small>
                                <strong className="text-white">{day.wind}</strong>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {!weatherData && !loading && (
          <div className="container flex-grow-1 d-flex align-items-center justify-content-center">
            <div className="text-center text-white">
              <div className="empty-state-icon mb-4">🌍</div>
              <h3 className="mb-3">Bienvenue sur Météo Maroc</h3>
              <p className="text-white-50">Recherchez une ville pour voir la météo actuelle et les prévisions</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}