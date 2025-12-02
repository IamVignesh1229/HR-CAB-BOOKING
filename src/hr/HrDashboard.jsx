import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Hrdash.css";

const HrDashboard = () => {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(null); // "book" | "view" | null

  return (
    <div className="cab-page">
      <h1 className="cab-title">HR Cab Booking</h1>

      {/* Book a Cab card */}
      <div
        className={
          "book-btn" +
          (hovered === "view" ? " card-hidden" : "") // hide when other is hovered
        }
        onMouseEnter={() => setHovered("book")}
        onMouseLeave={() => setHovered(null)}
        onClick={() => navigate("/hr/book-cab")}
      >
        <span className="cab-emoji">🚕</span>
        <div>
          <div className="cab-main-text">Book a Cab</div>
          <div className="cab-sub-text">Create new booking</div>
        </div>
      </div>

      {/* View Bookings card */}
      <div
        className={
          "view-btn" +
          (hovered === "book" ? " card-hidden" : "") // hide when other is hovered
        }
        onMouseEnter={() => setHovered("view")}
        onMouseLeave={() => setHovered(null)}
        onClick={() => navigate("/hr/MyBookings")}
      >
        <span className="cab-emoji">📄</span>
        <div>
          <div className="cab-main-text">View Bookings</div>
          <div className="cab-sub-text">Check all bookings</div>
        </div>
      </div>
    </div>
  );
};

export default HrDashboard;
