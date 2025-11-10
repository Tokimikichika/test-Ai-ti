import React, { useEffect, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import { loadUsers, setSearchTerm, setSelectedUser } from '../../store/usersSlice';
import UserCard from '../../components/UserCard/UserCard';
import UserDetailsModal from '../../components/UserDetailsModal/UserDetailsModal';

const UserListPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { users, loading, error, searchTerm, selectedUser } = useAppSelector((state) => state.users);

  useEffect(() => {
    dispatch(loadUsers());
  }, [dispatch]);

  const handleSearch = useCallback((value: string) => {
    dispatch(setSearchTerm(value));
    dispatch(loadUsers(value));
  }, [dispatch]);

  const handleCardClick = useCallback((user: typeof users[0]) => {
    dispatch(setSelectedUser(user));
  }, [dispatch]);

  const handleCloseModal = useCallback(() => {
    dispatch(setSelectedUser(null));
  }, [dispatch]);

  return (
    <div className="min-vh-100 d-flex justify-content-center align-items-start py-5 px-3" style={{ backgroundColor: '#f5f5f5' }}>
      <div className="container">
        <div className="card shadow-sm" style={{ borderRadius: '12px', maxWidth: '1200px', margin: '0 auto' }}>
          <div className="card-body p-4">
            <div className="mb-4">
              <div className="input-group input-group-lg">
                <span className="input-group-text bg-white">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/>
                  </svg>
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Поиск пользователей"
                  value={searchTerm}
                  onChange={(e) => handleSearch(e.target.value)}
                />
              </div>
            </div>

            {loading && (
              <div className="text-center py-5 text-muted">
                Загрузка...
              </div>
            )}

            {error && (
              <div className="text-center py-5" style={{ color: '#ff4d4f' }}>
                Ошибка: {error}
              </div>
            )}

            {!loading && !error && (
              <div className="row g-4">
                {users.map((user) => (
                  <div key={user.id} className="col-12 col-md-6 col-lg-4">
                    <UserCard
                      user={user}
                      onClick={() => handleCardClick(user)}
                    />
                  </div>
                ))}
              </div>
            )}

            {!loading && !error && users.length === 0 && (
              <div className="text-center py-5 text-muted">
                Пользователи не найдены
              </div>
            )}
          </div>
        </div>
      </div>

      <UserDetailsModal
        user={selectedUser}
        open={!!selectedUser}
        onClose={handleCloseModal}
      />
    </div>
  );
};

export default UserListPage;

