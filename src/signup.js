import React, { useState } from 'react';
import styles from './styles';

function SignupPage({ onNavigateToLogin, onRegister }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    gender: '',
    graduation: false,
    graduationDegree: '',
    postgraduation: false,
    postgraduationDegree: ''
  });

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    password: ''
  });

  const graduationOptions = ['BE', 'B.Tech', 'BSc', 'BCA', 'B.Com', 'BA'];
  const postgraduationOptions = ['Not Done', 'ME', 'M.Tech', 'MSc', 'MCA', 'M.Com', 'MA', 'MBA'];

  const validateName = (name) => {
    const nameRegex = /^[A-Za-z\s]+$/;
    if (!name) return 'Name is required';
    if (!nameRegex.test(name)) return 'Only characters are allowed';
    return '';
  };

  const validateEmail = (email) => {
    if (!email) return 'Email is required';
    if (!email.includes('@')) return '@ is compulsory in email';
    return '';
  };

  const validatePassword = (password) => {
    if (!password) return 'Password is required';
    if (password.length < 8) return 'Password must be at least 8 characters';
    if (!/^[A-Z]/.test(password)) return 'First letter must be capital';
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) return 'One special character is compulsory';
    return '';
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    let error = '';
    if (name === 'name') error = validateName(value);
    else if (name === 'email') error = validateEmail(value);
    else if (name === 'password') error = validatePassword(value);

    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleGenderChange = (e) => {
    setFormData(prev => ({ ...prev, gender: e.target.value }));
  };

  const handleEducationCheckbox = (e) => {
    const { name, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: checked,
      [`${name}Degree`]: checked ? prev[`${name}Degree`] : ''
    }));
  };

  const handleDegreeChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const nameError = validateName(formData.name);
    const emailError = validateEmail(formData.email);
    const passwordError = validatePassword(formData.password);

    if (nameError || emailError || passwordError) {
      setErrors({ name: nameError, email: emailError, password: passwordError });
      return;
    }

    if (!formData.gender) {
      alert('Please select a gender');
      return;
    }

    if (!formData.graduation) {
      alert('Please select at least Graduation');
      return;
    }

    if (formData.graduation && !formData.graduationDegree) {
      alert('Please select a graduation degree');
      return;
    }

    if (formData.postgraduation && !formData.postgraduationDegree) {
      alert('Please select a postgraduation degree');
      return;
    }

    onRegister({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      gender: formData.gender,
      graduation: formData.graduationDegree,
      postgraduation: formData.postgraduationDegree
    });

    alert('✅ Registration Successful! You can now login with your credentials.');
    
    setFormData({
      name: '', email: '', password: '', gender: '',
      graduation: false, graduationDegree: '',
      postgraduation: false, postgraduationDegree: ''
    });
    setErrors({ name: '', email: '', password: '' });
    
    onNavigateToLogin();
  };

  return (
    <div className={styles.signupBg}>
      <div className={styles.formContainer}>
        <div className={`${styles.textCenter} ${styles.mb6}`}>
          <h1 className={styles.mainTitle}>Student Registration Portal</h1>
          <p className={styles.subtitle}>Sign up to get started</p>
        </div>
        
        <div className={styles.spacingY5}>
          <div>
            <label htmlFor="name" className={styles.inputLabel}>Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className={errors.name ? styles.inputError : styles.inputField}
              placeholder="Enter your full name"
            />
            {errors.name && <p className={styles.errorText}>{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="email" className={styles.inputLabel}>Email</label>
            <input
              type="text"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className={errors.email ? styles.inputError : styles.inputField}
              placeholder="Enter your email"
            />
            {errors.email && <p className={styles.errorText}>{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="password" className={styles.inputLabel}>Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className={errors.password ? styles.inputError : styles.inputField}
              placeholder="Enter your password"
            />
            {errors.password && <p className={styles.errorText}>{errors.password}</p>}
          </div>

          <div>
            <label className={styles.inputLabel}>
              Gender <span className={styles.required}>*</span>
            </label>
            <div className={styles.radioContainer}>
              {['Male', 'Female', 'Other'].map(g => (
                <label key={g} className={styles.radioLabel}>
                  <input
                    type="radio"
                    name="gender"
                    value={g}
                    checked={formData.gender === g}
                    onChange={handleGenderChange}
                    className={styles.radioInput}
                  />
                  <span className={styles.radioText}>{g}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className={styles.inputLabel}>
              Education <span className={styles.required}>*</span>
            </label>
            <div className={styles.spacingY3}>
              <div className={styles.educationBox}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    name="graduation"
                    checked={formData.graduation}
                    onChange={handleEducationCheckbox}
                    className={styles.checkboxInput}
                  />
                  <span className={styles.radioText}>Graduation</span>
                </label>
                {formData.graduation && (
                  <div className="mt-3">
                    <label className={styles.degreeLabel}>Select Degree:</label>
                    <select
                      name="graduationDegree"
                      value={formData.graduationDegree}
                      onChange={handleDegreeChange}
                      className={styles.selectField}
                    >
                      <option value="">-- Choose Degree --</option>
                      {graduationOptions.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>
                )}
              </div>

              <div className={styles.educationBox}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    name="postgraduation"
                    checked={formData.postgraduation}
                    onChange={handleEducationCheckbox}
                    className={styles.checkboxInput}
                  />
                  <span className={styles.radioText}>Postgraduation</span>
                </label>
                {formData.postgraduation && (
                  <div className="mt-3">
                    <label className={styles.degreeLabel}>Select Degree:</label>
                    <select
                      name="postgraduationDegree"
                      value={formData.postgraduationDegree}
                      onChange={handleDegreeChange}
                      className={styles.selectField}
                    >
                      <option value="">-- Choose Degree --</option>
                      {postgraduationOptions.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>
                )}
              </div>
            </div>
          </div>

          <button onClick={handleSubmit} className={styles.primaryButton}>
            Register
          </button>
        </div>

        <div className={`${styles.mt6} ${styles.textCenter}`}>
          <p className={styles.subtitle}>
            Already have an account?{' '}
            <button onClick={onNavigateToLogin} className={styles.linkButton}>
              Sign In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignupPage;