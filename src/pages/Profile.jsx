import { useState } from 'react';

const EMPTY = { name: '', email: '', level: '', goal: '' };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Returns an object of error messages; empty object = valid
function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  else if (values.name.trim().length < 2) errors.name = 'Name must be at least 2 characters.';

  if (!values.email.trim()) errors.email = 'Please enter your email.';
  else if (!EMAIL_PATTERN.test(values.email)) errors.email = 'Please enter a valid email address.';

  if (!values.level) errors.level = 'Please choose your experience level.';

  if (values.goal.trim().length < 10)
    errors.goal = 'Tell us a little more (at least 10 characters).';
  return errors;
}

export default function Profile() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    const next = { ...values, [name]: value };
    setValues(next);
    setSubmitted(false);
    if (touched[name]) setErrors(validate(next)); // live feedback after first visit
  }

  function handleBlur(event) {
    setTouched((prev) => ({ ...prev, [event.target.name]: true }));
    setErrors(validate(values));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, email: true, level: true, goal: true });
    if (Object.keys(found).length === 0) {
      setSubmitted(true);
      setValues(EMPTY);
      setTouched({});
    } else {
      // Move focus to the first invalid field for keyboard/screen reader users
      document.getElementById(Object.keys(found)[0])?.focus();
    }
  }

  function fieldProps(name) {
    const hasError = touched[name] && errors[name];
    return {
      id: name,
      name,
      value: values[name],
      onChange: handleChange,
      onBlur: handleBlur,
      'aria-invalid': hasError ? 'true' : 'false',
      'aria-describedby': hasError ? `${name}-error` : undefined,
    };
  }

  function errorFor(name) {
    return touched[name] && errors[name] ? (
      <p id={`${name}-error`} className="field__error">
        {errors[name]}
      </p>
    ) : null;
  }

  return (
    <section className="form-page">
      <h1>My learning profile</h1>
      <p>Tell us about yourself so we can recommend the right courses.</p>

      {submitted && (
        <p className="success" role="status">
          ✓ Thanks! Your profile has been saved.
        </p>
      )}

      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="name">
            Full name <span aria-hidden="true">*</span>
          </label>
          <input type="text" autoComplete="name" required {...fieldProps('name')} />
          {errorFor('name')}
        </div>

        <div className="field">
          <label htmlFor="email">
            Email <span aria-hidden="true">*</span>
          </label>
          <input type="email" autoComplete="email" required {...fieldProps('email')} />
          {errorFor('email')}
        </div>

        <div className="field">
          <label htmlFor="level">
            Experience level <span aria-hidden="true">*</span>
          </label>
          <select required {...fieldProps('level')}>
            <option value="">Choose one…</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
          {errorFor('level')}
        </div>

        <div className="field">
          <label htmlFor="goal">
            Learning goal <span aria-hidden="true">*</span>
          </label>
          <textarea rows={4} required {...fieldProps('goal')} />
          {errorFor('goal')}
        </div>

        <button type="submit" className="btn">
          Save profile
        </button>
      </form>
    </section>
  );
}
