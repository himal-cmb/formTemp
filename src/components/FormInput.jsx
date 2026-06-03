const FormInput = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  helperText,
  children,
  className = '',
  touched,
  ...props
}) => {
  const hasError = !!error;
  const isValid = touched && !error && value !== '';

  const inputClass = `input-control ${hasError ? 'error' : ''} ${isValid ? 'valid' : ''} ${className}`;

  return (
    <div className={`form-group ${type === 'checkbox' ? 'full-width' : ''}`}>
      {type !== 'checkbox' && <label htmlFor={name}>{label}</label>}
      
      {children ? (
        children
      ) : type === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={inputClass}
          {...props}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={inputClass}
          {...props}
        />
      )}

      {helperText && <span className="helper-text">{helperText}</span>}
      {hasError && <span className="error-text">{error}</span>}
    </div>
  );
};

export default FormInput;