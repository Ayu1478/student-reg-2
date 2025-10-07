import React from 'react';
import styles from './styles';

function HomePage({ user, onLogout }) {
  return (
    <div className={styles.homeBg}>
      <nav className={styles.navbar}>
        <div className={styles.navContainer}>
          <div className={styles.navContent}>
            <div className="flex items-center">
              <h1 className={styles.navTitle}>Student Portal</h1>
            </div>
            <div className="nav-right">
              <span className={styles.navUser}>Welcome, {user?.name || 'Student'}</span>
              <button onClick={onLogout} className={styles.logoutButton}>
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="main-content">
        <div className={styles.dashboardCard}>
          <h2 className={styles.sectionTitle}>Dashboard</h2>
          <p className="success-message">🎉 You have successfully logged in!</p>
          <div className={`${styles.mt4} ${styles.spacingY2} user-info`}>
            <p><span className="font-semibold">Name:</span> {user?.name}</p>
            <p><span className="font-semibold">Email:</span> <span className="text-indigo">{user?.email}</span></p>
            <p><span className="font-semibold">Gender:</span> {user?.gender}</p>
            {user?.graduation && <p><span className="font-semibold">Graduation:</span> {user?.graduation}</p>}
            {user?.postgraduation && <p><span className="font-semibold">Postgraduation:</span> {user?.postgraduation}</p>}
          </div>
        </div>

        <div className={styles.grid3Cols}>
          <div className={styles.featureCard}>
            <div className={`${styles.iconBox} blue`}>
              <svg className="w-6 h-6" style={{width: '1.5rem', height: '1.5rem', color: '#2563eb'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className={styles.cardTitle}>My Courses</h3>
            <p className={styles.cardText}>Access your enrolled courses</p>
          </div>

          <div className={styles.featureCard}>
            <div className={`${styles.iconBox} green`}>
              <svg className="w-6 h-6" style={{width: '1.5rem', height: '1.5rem', color: '#16a34a'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className={styles.cardTitle}>Assignments</h3>
            <p className={styles.cardText}>View and submit assignments</p>
          </div>

          <div className={styles.featureCard}>
            <div className={`${styles.iconBox} purple`}>
              <svg className="w-6 h-6" style={{width: '1.5rem', height: '1.5rem', color: '#9333ea'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h3 className={styles.cardTitle}>Profile</h3>
            <p className={styles.cardText}>Manage your account settings</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default HomePage;