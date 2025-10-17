import React from "react";
import "./EmptyCard.css";

function EmptyCard() {
  return (
    <div className="empty-card">
      <div className="emoji">🕰️</div>
      <h2 className="title">No History Yet</h2>
      <p className="subtitle">
        Looks like you haven’t done anything recently. Start exploring! 🚀
      </p>
    </div>
  );
}

export default EmptyCard;