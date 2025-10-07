import React, { useState } from 'react';
import styles from './styles';

function LoginPage({ onNavigateToSignup, onLogin, registeredUsers }) {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({ email: '', password: '' });

  const validateEmail = (email) => {
    if (!email) return 'Email is required';
    if (!email.includes('@')) return '@ is compulsory in email';
    return '';
  };

  const validatePassword = (password) => {
    if (!password) return 'Password is required';
    if (password.length < 8) return 'Password must be at least 8 characters';
    return '';
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    let error = '';
    if (name === 'email') error = validateEmail(value);
    else if (name === 'password') error = validatePassword(value);

    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const emailError = validateEmail(formData.email);
    const passwordError = validatePassword(formData.password);

    if (emailError || passwordError) {
      setErrors({ email: emailError, password: passwordError });
      return;
    }

    const user = registeredUsers.find(
      u => u.email === formData.email && u.password === formData.password
    );

    if (!user) {
      alert('❌ Invalid credentials! Please sign up first or check your email and password.');
      return;
    }

    onLogin(user);
  };

  return (
    <div className={styles.loginBg}>
      <div className={styles.formContainer}>
        <div className={`${styles.textCenter} ${styles.mb6}`}>
          <h1 className={styles.mainTitle}>Welcome Back</h1>
          <p className={styles.subtitle}>Sign in to your account</p>
        </div>
        
        {registeredUsers.length === 0 && (
          <div className={styles.warningBox}>
            <p className={styles.warningText}>
              ⚠️ No registered users yet. Please sign up first!
            </p>
          </div>
        )}

        <div className={styles.spacingY5}>
          <div>
            <label htmlFor="login-email" className={styles.inputLabel}>Email</label>
            <input
              type="text"
              id="login-email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className={errors.email ? styles.inputError : styles.inputField}
              placeholder="Enter your email"
            />
            {errors.email && <p className={styles.errorText}>{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="login-password" className={styles.inputLabel}>Password</label>
            <input
              type="password"
              id="login-password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className={errors.password ? styles.inputError : styles.inputField}
              placeholder="Enter your password"
            />
            {errors.password && <p className={styles.errorText}>{errors.password}</p>}
          </div>

          <button onClick={handleSubmit} className={styles.primaryButton}>
            Login
          </button>
        </div>

        <div className={`${styles.mt6} ${styles.textCenter}`}>
          <p className={styles.subtitle}>
            Don't have an account?{' '}
            <button onClick={onNavigateToSignup} className={styles.linkButton}>
              Sign Up
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;