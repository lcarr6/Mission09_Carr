import React from 'react';
import './TeamCard.css';

const TeamCard = ({ school, name, city, state }) => {
    return (
        <div className="team-card">
            <div className="team-card-header">
                <h2>{school}</h2>
                <span className="mascot-badge">{name}</span>
            </div>
            <div className="team-card-body">
                <p className="location">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    {city}, {state}
                </p>
            </div>
        </div>
    );
};

export default TeamCard;
