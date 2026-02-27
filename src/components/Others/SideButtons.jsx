import React from 'react';
import '../../styles/Btn.css';

const SideButtons = () => {
  return (
    <div>
      <div className="sidebtn">
        <ul>
          <a href="#home">
            <li title="Back to top"><i className="fas fa-arrow-up" /></li>
          </a>
        </ul>
      </div>
    </div>
  );
};

export default SideButtons;
