import React from "react";

const Loader = ({ done }) => {
  if (done) return null;
  return (
    <div className="loader-overlay">
      <div className="loader-inner">
        <div className="loader-ring"></div>
        <div className="loader-logo">YN</div>
        <p className="loader-text">Loading Portfolio...</p>
      </div>
    </div>
  );
};

export default Loader;
