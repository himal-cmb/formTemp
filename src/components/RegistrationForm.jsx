import { useState } from 'react';
import FormInput from './FormInput';

const initialFormState = {
  fullName: '',
  studentId: '',
  email: '',
  password: '',
  confirmPassword: '',
  contactNumber: '',
  academicYear: '',
  participationMode: '',
  dob: '',
  gender: '',
  comments: '',
  agreement: false,
};

const RegistrationForm = ({ onFormSubmit }) => {
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [passwordStrength, setPasswordStrength] = useState('');
  const [idImageName, setIdImageName] = useState('');

  const handleReset = () => {
    setFormData(initialFormState);
    setErrors({});
    setTouched({});
    setPasswordStrength('');
    setIdImageName('');
    const fileInput = document.getElementById('fileUpload');
    if (fileInput) fileInput.value = '';
  };

  const evaluatePasswordStrength = (pass) => {
    if (!pass) return '';
    let score = 0;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[a-z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;

    if (score <= 2) return 'Weak';
    if (score <= 4) return 'Medium';
    return 'Strong';
  };

  const validateField = (name, value) => {
    let error = '';

    switch (name) {
      case 'fullName':
        if (!value.trim()) {
          error = 'Full Name cannot be empty.';
        } else if (!/^[A-Za-z\s]+$/.test(value)) {
          error = 'Must contain only letters and spaces.';
        } else if (value.trim().length < 3) {
          error = 'Minimum 3 characters required.';
        }
        break;

      case 'studentId':
        if (!value.trim()) {
          error = 'Student ID cannot be empty.';
        } else if (!/^[A-Za-z]{2}\d{7}$/.test(value)) {
          error = 'Must match standard university format (e.g., IT2023001, SE2024123).';
        }
        break;

      case 'email':
        if (!value.trim()) {
          error = 'Email Address cannot be empty.';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          error = 'Email format is invalid.';
        } else {
          const lowerEmail = value.toLowerCase();
          const validDomain = lowerEmail.endsWith('.edu') || lowerEmail.endsWith('.ac.lk');
          if (!validDomain) {
            error = 'Email must end with .edu, .ac.lk, or university domain.';
          }
        }
        break;

      case 'password':
        if (!value) {
          error = 'Password cannot be empty.';
        } else {
          if (value.length < 8) error = 'Minimum 8 characters required.';
          else if (!/[a-z]/.test(value)) error = 'Password must include a lowercase letter.';
          else if (!/[A-Z]/.test(value)) error = 'Password must include an uppercase letter.';
          else if (!/[0-9]/.test(value)) error = 'Password must include a number.';
          else if (!/[^A-Za-z0-9]/.test(value)) error = 'Password must include a special character.';
        }
        break;

      case 'confirmPassword':
        if (!value) {
          error = 'Confirm Password cannot be empty.';
        } else if (value !== formData.password) {
          error = 'Must match the password field.';
        }
        break;

      case 'contactNumber':
        if (!value) {
          error = 'Contact Number cannot be empty.';
        } else if (!/^\d+$/.test(value)) {
          error = 'Numbers only.';
        } else if (value.length !== 10) {
          error = 'Contact number must contain exactly 10 digits.';
        }
        break;

      case 'academicYear':
        if (!value) error = 'Academic Year must be selected.';
        break;

      case 'participationMode':
        if (!value) error = 'Participation Mode must be selected.';
        break;

      case 'dob':
        if (!value) {
          error = 'Date of Birth cannot be empty.';
        } else {
          const birthDate = new Date(value);
          const today = new Date();
          let age = today.getFullYear() - birthDate.getFullYear();
          const m = today.getMonth() - birthDate.getMonth();
          if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
          }
          if (age < 16) {
            error = 'Student age must be greater than 16 years.';
          }
        }
        break;

      case 'gender':
        if (!value) error = 'Gender must be selected.';
        break;

      case 'comments':
        if (value.length > 200) {
          error = 'Maximum 200 characters allowed.';
        }
        break;

      case 'agreement':
        if (!value) {
          error = 'Agreement must be checked before submission.';
        }
        break;

      default:
        break;
    }

    return error;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === 'checkbox' ? checked : value;

    setFormData((prev) => {
      const updated = { ...prev, [name]: fieldValue };
      if (name === 'password' && updated.confirmPassword) {
        const confirmErr = updated.confirmPassword === fieldValue ? '' : 'Must match the password field.';
        setErrors((errs) => ({ ...errs, confirmPassword: confirmErr }));
      }
      return updated;
    });

    setTouched((prev) => ({ ...prev, [name]: true }));

    const fieldError = validateField(name, fieldValue);
    setErrors((prev) => ({
      ...prev,
      [name]: fieldError,
    }));

    if (name === 'password') {
      setPasswordStrength(evaluatePasswordStrength(value));
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    let error = '';
    if (!file.type.startsWith('image/')) {
      error = 'Only image files allowed.';
    } else if (file.size > 2 * 1024 * 1024) {
      error = 'Maximum size: 2MB.';
    }

    setErrors((prev) => ({ ...prev, fileUpload: error }));
    setTouched((prev) => ({ ...prev, fileUpload: true }));

    if (!error) {
      setIdImageName(file.name);
    } else {
      setIdImageName('');
    }
  };

  const validateForm = () => {
    const currentErrors = {};
    Object.keys(formData).forEach((key) => {
      const err = validateField(key, formData[key]);
      if (err) currentErrors[key] = err;
    });

    if (errors.fileUpload) {
      currentErrors.fileUpload = errors.fileUpload;
    }

    setErrors(currentErrors);

    const allTouched = {};
    Object.keys(formData).forEach((key) => {
      allTouched[key] = true;
    });
    allTouched.fileUpload = true;
    setTouched(allTouched);

    return Object.keys(currentErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const isValid = validateForm();

    if (isValid) {
      onFormSubmit({ ...formData, idImageName });
    } else {
      const firstErrorKey = Object.keys(errors)[0];
      if (firstErrorKey) {
        const element = document.getElementsByName(firstErrorKey)[0];
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-grid" noValidate>
      
      <FormInput
        label="Full Name"
        name="fullName"
        value={formData.fullName}
        onChange={handleChange}
        error={errors.fullName}
        touched={touched.fullName}
        placeholder="Enter your full name"
      />

      <FormInput
        label="Student ID"
        name="studentId"
        value={formData.studentId}
        onChange={handleChange}
        error={errors.studentId}
        touched={touched.studentId}
        placeholder="e.g. IT2023001"
      />

      <FormInput
        label="Email Address"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        touched={touched.email}
        placeholder="student@university.edu"
      />

      <FormInput
        label="Contact Number"
        name="contactNumber"
        type="text"
        value={formData.contactNumber}
        onChange={handleChange}
        error={errors.contactNumber}
        touched={touched.contactNumber}
        placeholder="e.g. 0771234567"
        helperText={`Digit Counter: ${formData.contactNumber.length}/10`}
      />

      <div className="form-group">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Create secure password"
          className={`input-control ${errors.password ? 'error' : ''} ${touched.password && !errors.password && formData.password ? 'valid' : ''}`}
        />
        {passwordStrength && (
          <span className={`password-strength strength-${passwordStrength.toLowerCase()}`}>
            Strength Indicator: {passwordStrength}
          </span>
        )}
        {errors.password && <span className="error-text">{errors.password}</span>}
      </div>

      <FormInput
        label="Confirm Password"
        name="confirmPassword"
        type="password"
        value={formData.confirmPassword}
        onChange={handleChange}
        error={errors.confirmPassword}
        touched={touched.confirmPassword}
        placeholder="Repeat your password"
      />

      <div className="form-group">
        <label htmlFor="academicYear">Academic Year</label>
        <select
          id="academicYear"
          name="academicYear"
          value={formData.academicYear}
          onChange={handleChange}
          className={`input-control ${errors.academicYear ? 'error' : ''} ${touched.academicYear && !errors.academicYear ? 'valid' : ''}`}
        >
          <option value="">-- Choose Option --</option>
          <option value="1st Year">1st Year</option>
          <option value="2nd Year">2nd Year</option>
          <option value="3rd Year">3rd Year</option>
          <option value="4th Year">4th Year</option>
        </select>
        {errors.academicYear && <span className="error-text">{errors.academicYear}</span>}
      </div>

      <FormInput
        label="Date of Birth"
        name="dob"
        type="date"
        value={formData.dob}
        onChange={handleChange}
        error={errors.dob}
        touched={touched.dob}
      />

      <div className="form-group">
        <label>Participation Mode</label>
        <div className="radio-group">
          <label className="radio-label">
            <input
              type="radio"
              name="participationMode"
              value="Online"
              checked={formData.participationMode === 'Online'}
              onChange={handleChange}
            />
            Online
          </label>
          <label className="radio-label">
            <input
              type="radio"
              name="participationMode"
              value="Physical"
              checked={formData.participationMode === 'Physical'}
              onChange={handleChange}
            />
            Physical
          </label>
        </div>
        {errors.participationMode && <span className="error-text">{errors.participationMode}</span>}
      </div>

      <div className="form-group">
        <label>Gender</label>
        <div className="radio-group">
          <label className="radio-label">
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={formData.gender === 'Male'}
              onChange={handleChange}
            />
            Male
          </label>
          <label className="radio-label">
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={formData.gender === 'Female'}
              onChange={handleChange}
            />
            Female
          </label>
        </div>
        {errors.gender && <span className="error-text">{errors.gender}</span>}
      </div>

      <div className="form-group full-width">
        <label htmlFor="fileUpload">Upload Student ID Image (Optional)</label>
        <input
          id="fileUpload"
          name="fileUpload"
          type="file"
          accept="image/*"
          onChange={handleFileUpload}
          className={`input-control ${errors.fileUpload ? 'error' : ''} ${touched.fileUpload && !errors.fileUpload && idImageName ? 'valid' : ''}`}
        />
        {errors.fileUpload && <span className="error-text">{errors.fileUpload}</span>}
      </div>

      <div className="form-group full-width">
        <label htmlFor="comments">Special Requirements / Comments</label>
        <textarea
          id="comments"
          name="comments"
          value={formData.comments}
          onChange={handleChange}
          placeholder="Provide optional considerations..."
          className={`input-control ${errors.comments ? 'error' : ''} ${touched.comments && !errors.comments && formData.comments ? 'valid' : ''}`}
          rows={3}
        />
        <span className="counter-text">Live Character Counter: {formData.comments.length}/200</span>
        {errors.comments && <span className="error-text">{errors.comments}</span>}
      </div>

      <div className="form-group full-width">
        <label className="checkbox-label">
          <input
            type="checkbox"
            name="agreement"
            checked={formData.agreement}
            onChange={handleChange}
          />
          Agreement Checkbox (I accept terms)
        </label>
        {errors.agreement && <span className="error-text">{errors.agreement}</span>}
      </div>

      <div className="btn-container full-width">
        <button type="submit" className="btn btn-primary">Register</button>
        <button type="button" onClick={handleReset} className="btn btn-secondary">Reset Form</button>
      </div>

    </form>
  );
};

export default RegistrationForm;