import React from "react";
import "./HistoryItem.css";

function HistoryItem({ Details, onClick, onDelete }) {

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return new Intl.DateTimeFormat("en-GB").format(date); // dd/mm/yyyy
  };

  return (
    <div className="hist-item" onClick={() => onClick(Details)}>
      <div className="hist-content">
        <p className="custom-para"><strong>🎯 Goal:</strong> {Details.goal}</p>
        <p className="custom-para"><strong>👤 Name:</strong> {Details.name}</p>
        <p className="custom-para"><strong>📅 Created at:</strong> {formatDate(Details.date_of_creation)}</p>
      </div>
      <div className="btn-group">
        <button className="blue-button" onClick={(e) => { e.stopPropagation(); onClick(Details); }}>View</button>
        <button className="green-button" onClick={(e) => { e.stopPropagation(); onDelete(); }}>Delete</button>
      </div>
    </div>
  );
}

export default HistoryItem;