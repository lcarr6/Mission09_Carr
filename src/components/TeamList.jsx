import React from 'react';
import TeamCard from './TeamCard';
import teamsData from '../teams.json';
import './TeamList.css';

const TeamList = () => {
    return (
        <div className="team-list-container">
            <div className="team-list-header">
                <h2>All Teams ({teamsData.teams.length})</h2>
            </div>
            <div className="team-grid">
                {teamsData.teams.map((team, index) => (
                    <TeamCard
                        key={team.tid || index}
                        school={team.school}
                        name={team.name}
                        city={team.city}
                        state={team.state}
                    />
                ))}
            </div>
        </div>
    );
};

export default TeamList;
