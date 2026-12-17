import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { DEMO_ACCOUNTS, useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { signIn } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    if (signIn(email, password)) {
      navigate('/dashboard');
    } else {
      setError('Email or password is incorrect. Try one of the demo accounts below.');
    }
  }

  return (
    <section className="form-page auth-page">
      <h1>Log in to LearnHub</h1>
      <p>Continue learning and keep track of your course progress.</p>

      <div className="demo-accounts">
        <h2>Demo login details</h2>
        <ul>
          {DEMO_ACCOUNTS.map((account) => (
            <li key={account.email}>
              <strong>{account.name}</strong>
              <span>Email: {account.email}</span>
              <span>Password: {account.password}</span>
            </li>
          ))}
        </ul>
      </div>

      {error && (
        <p className="error auth-error" role="alert">
          {error}
        </p>
      )}

      <form className="form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn">
          Log in
        </button>
        <p className="auth-page__switch">
          New to LearnHub? <Link to="/signup">Create an account</Link>
        </p>
      </form>
    </section>
  );
}
