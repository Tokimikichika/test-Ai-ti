import React from 'react';
import { User } from '../../types/user';

interface UserCardProps {
  user: User;
  onClick: () => void;
}

const UserCard: React.FC<UserCardProps> = ({ user, onClick }) => {
  return (
    <div 
      className="card shadow-sm h-100" 
      style={{ 
        minHeight: '314px', 
        cursor: 'pointer',
        transition: 'box-shadow 0.2s ease'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '';
      }}
      onClick={onClick}
    >
      <div className="card-body d-flex flex-column">
        <h6 className="card-title fw-semibold mb-3" style={{ fontSize: '18px', color: '#333333' }}>
          {user.name}
        </h6>
        <div className="d-flex flex-column gap-2">
          <div className="d-flex align-items-center gap-2" style={{ color: '#666666', fontSize: '14px' }}>
            <svg style={{ width: '16px', height: '16px', color: '#8b7ed8', flexShrink: 0 }} xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
              <path d="M11 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h6zM5 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H5z"/>
              <path d="M8 14a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
            </svg>
            <span>{user.phone}</span>
          </div>
          <div className="d-flex align-items-center gap-2" style={{ color: '#666666', fontSize: '14px' }}>
            <svg style={{ width: '16px', height: '16px', color: '#8b7ed8', flexShrink: 0 }} xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
              <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4Zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2Zm13 2.383-4.708 2.825L15 11.105V5.383Zm-.034 6.519-5.64-3.471L8 9.501l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.098ZM1 11.105l4.708-2.897L1 5.383v5.722Z"/>
            </svg>
            <span>{user.email}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
