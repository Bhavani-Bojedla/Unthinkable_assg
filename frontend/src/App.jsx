import React, { useState, useEffect } from "react";
import axios from "axios";
import HistoryItem from "./components/HistoryItem/HistoryItem";
import EmptyCard from "./components/EmptyCard/EmptyCard";
import DetailCard from "./components/DetailedCard/DetailedCard";
import Modal from "./components/Modal/Modal";

import "./App.css";

function App() {

  const [goal, setGoal] = useState("");
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [isModalOpen, setModalOpen] = useState(false);
  const [selectedHistory, setSelectedHistory] = useState(null); // <-- new
  const [userName, setUserName] = useState("");

  const url='http://localhost:5000';

  const handleDeleteHistory = async (id) => {
  if (!window.confirm("Are you sure you want to delete this history item?")) return;

    try {
      // Call your backend delete route (POST or DELETE)
      await axios.delete(`${url}/api/delete-task/${id}`);

      // Remove from local state for immediate UI update
      setHistory((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      console.error(err);
      alert("Error deleting history: " + err.message);
    }
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setPlan(null);
    if(goal===""){
      alert("goal cannot be empty!!");
      setLoading(false);
      return;
    }
    try {
      const res = await axios.post(`${url}/api/generate-plan`, { goal });
      setPlan(res.data);
    } catch (err) {
      alert("Error generating plan! " + err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return new Intl.DateTimeFormat("en-GB").format(date); // dd/mm/yyyy
  };

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await fetch(`${url}/api/history`);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        setHistory(data);
      } catch (error) {
        console.error("Error fetching history:", error);
      }
    };
    fetchHistory();
  }, []);

  // Handle click on a history item
  const handleHistoryClick = (item) => {
    setSelectedHistory(item); // set the clicked history
    setModalOpen(true);       // open modal
  };

  const handleSave = async () => {
    if (!userName.trim()) {
      alert("⚠️ Name cannot be empty!");
      return;
    }

    if (!plan) {
      alert("⚠️ No plan to save!");
      return;
    }

    try {
      const payload = {
        ...plan,
        name: userName,
        date_of_creation: new Date().toISOString()
      };

      const res = await axios.post(`${url}/api/insert-task`, payload);

      // Optional: refresh history after save
      setHistory(prev => [...prev, { ...payload, _id: res.data.id }]);

      // Clear input
      setUserName("");
    } catch (err) {
      console.error(err);
      alert("Error saving plan: " + err.message);
    }
  };


  return (
    <div className="tot-cont">
      <div className="app">
        <h1>🧠 Smart Task Planner</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="Enter your goal (e.g. Launch product in 2 weeks)"
          />
          <button type="submit" disabled={loading}>
            {loading ? "Generating..." : "Generate Plan"}
          </button>
        </form>

        {plan && (
          <div className="goal-container">
            <DetailCard goalData={plan} />

            <div className="user-input-card">
              <label htmlFor="userName" className="input-label">
                👤 Enter your name
              </label>
              <input
                type="text"
                id="userName"
                placeholder="Your name"
                className="text-input"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
              />
              <button className="save-button" onClick={handleSave}>💾 Save</button>
            </div>
          </div>
        )}
      </div>

      <div className="app">
        <h1>⏳ History</h1>
        {history.length === 0 ? (
          <EmptyCard />
        ) : (
          <ul className="history-container">
            {history.map((x) => (
              <li key={x._id}>
                <HistoryItem 
                  Details={x} 
                  onClick={handleHistoryClick} 
                  onDelete={() => handleDeleteHistory(x._id)}
                />
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Modal for showing selected history */}
      <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)}>
        {selectedHistory && (
          <div className="modal-history-details">
            <p><strong>👤 Name:</strong> {selectedHistory.name}</p>
            <p><strong>📅 Created at:</strong> {formatDate(selectedHistory.date_of_creation)}</p>
            <DetailCard goalData={selectedHistory} />
          </div>
        )}
      </Modal>

    </div>
  );
}

export default App;