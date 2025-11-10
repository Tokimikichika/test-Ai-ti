import React, { useEffect } from 'react';
import { User } from '../../types/user';

interface UserDetailsModalProps {
  user: User | null;
  open: boolean;
  onClose: () => void;
}

const UserDetailsModal: React.FC<UserDetailsModalProps> = ({ user, open, onClose }) => {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open, onClose]);

  if (!user || !open) return null;

  const formatDate = (dateString: string): string => {
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) {
        return dateString;
      }
      const day = String(date.getDate()).padStart(2, '0');
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const year = date.getFullYear();
      return `${day}.${month}.${year}`;
    } catch {
      return dateString;
    }
  };

  return (
    <div
      className="modal fade show"
      style={{ display: 'block', backgroundColor: 'rgba(0, 0, 0, 0.5)', zIndex: 1050 }}
      tabIndex={-1}
      aria-labelledby="userDetailsModalLabel"
      aria-hidden="false"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content shadow-lg" style={{ width: '550px' }} onClick={(e) => e.stopPropagation()}>
          <div className="modal-header border-0" style={{ padding: '24px', paddingBottom: '20px' }}>
            <h2 className="modal-title fw-semibold mb-0" id="userDetailsModalLabel" style={{ fontSize: '24px', color: '#333333' }}>
              {user.name}
            </h2>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={onClose}
            >
            </button>
          </div>
          <div className="modal-body" style={{ padding: '24px', paddingTop: '20px' }}>
            <div className="d-flex justify-content-between align-items-start mb-3">
              <span className="fw-medium" style={{ color: '#666666', minWidth: '140px' }}>Телефон:</span>
              <span className="text-end" style={{ color: '#333333', flex: 1 }}>{user.phone}</span>
            </div>
            <div className="d-flex justify-content-between align-items-start mb-3">
              <span className="fw-medium" style={{ color: '#666666', minWidth: '140px' }}>Почта:</span>
              <span className="text-end" style={{ color: '#333333', flex: 1 }}>{user.email}</span>
            </div>
            <div className="d-flex justify-content-between align-items-start mb-3">
              <span className="fw-medium" style={{ color: '#666666', minWidth: '140px' }}>Дата приема:</span>
              <span className="text-end" style={{ color: '#333333', flex: 1 }}>{formatDate(user.hire_date)}</span>
            </div>
            <div className="d-flex justify-content-between align-items-start mb-3">
              <span className="fw-medium" style={{ color: '#666666', minWidth: '140px' }}>Должность:</span>
              <span className="text-end" style={{ color: '#333333', flex: 1 }}>{user.position_name}</span>
            </div>
            <div className="d-flex justify-content-between align-items-start mb-4">
              <span className="fw-medium" style={{ color: '#666666', minWidth: '140px' }}>Подразделение:</span>
              <span className="text-end" style={{ color: '#333333', flex: 1 }}>{user.department}</span>
            </div>

            <div className="border-top" style={{ paddingTop: '24px' }}>
              <h3 className="fw-semibold mb-3" style={{ fontSize: '18px', color: '#333333' }}>
                Дополнительная информация:
              </h3>
              <p className="mb-0" style={{ color: '#666666', lineHeight: '1.6' }}>
                Разработчики используют текст в качестве заполнителя макта страницы. Разработчики используют текст в качестве заполнителя макта страницы.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetailsModal;

