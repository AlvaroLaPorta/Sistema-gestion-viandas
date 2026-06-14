import React from 'react';

const StatCard = ({ label, value, accent }) => (
  <div className="md-stat" style={{ '--accent': accent }}>
    <span className="md-stat__value">{value}</span>
    <span className="md-stat__label">{label}</span>
  </div>
);

export default StatCard;
