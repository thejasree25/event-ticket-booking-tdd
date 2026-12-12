
import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  Eye,
  EyeOff,
  Ticket,
  LockKeyhole,
  Mail,
  UserRound,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { api } from '../lib/api';
import type { User } from '../App';

type AuthPageProps = {
  mode: 'login' | 'register';
  onAuth: (user: User) => void;
};

export function AuthPage({ mode, onAuth }: AuthPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const isRegister = mode === 'register';

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);

    try {
      const { data } = await api.post(
        `/auth/${mode}`,
        isRegister
          ? { name: name.trim(), email: email.trim(), password }
          : { email: email.trim(), password }
      );

      if (!data?.token || !data?.user) {
        throw new Error('The server did not return a valid login session.');
      }

      const user = data.user as User;

      if (
        typeof user.id !== 'number' ||
        typeof user.name !== 'string' ||
        typeof user.email !== 'string' ||
        !['admin', 'customer'].includes(user.role)
      ) {
        throw new Error(
          'The server returned incomplete user details. Check the backend login response.'
        );
      }

      localStorage.setItem('eventra_token', data.token);
      localStorage.setItem('eventra_user', JSON.stringify(user));

      onAuth(user);

      toast.success(
        isRegister
          ? 'Welcome to Eventra!'
          : user.role === 'admin'
            ? 'Welcome, Admin!'
            : 'Welcome back!'
      );

      navigate(user.role === 'admin' ? '/admin' : '/');
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : 'Authentication failed'
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-layout">
      <motion.div
        className="auth-card"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="auth-logo">
          <span className="brand-icon"><Ticket size={20} /></span>
          <span>eventra<span className="brand-dot">.</span></span>
        </div>

        <div className="eyebrow">
          {isRegister ? 'YOUR STORY STARTS HERE' : 'GOOD TO SEE YOU AGAIN'}
        </div>

        <h1>{isRegister ? 'Come on in.' : 'You’re on the list.'}</h1>

        <p className="auth-subtitle">
          {isRegister
            ? 'Make an account and find the moments you’ll talk about.'
            : 'Sign in to pick up where the good times left off.'}
        </p>

        <form onSubmit={submit} className="auth-form">
          {isRegister && (
            <label className="form-field">
              <span>Your name</span>
              <div>
                <UserRound size={17} />
                <input
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Alex Morgan"
                  required
                  minLength={2}
                />
              </div>
            </label>
          )}

          <label className="form-field">
            <span>Email address</span>
            <div>
              <Mail size={17} />
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </div>
          </label>

          <label className="form-field">
            <span>Password</span>
            <div>
              <LockKeyhole size={17} />
              <input
                type={show ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder={isRegister ? 'At least 8 characters' : 'Your password'}
                required
                minLength={isRegister ? 8 : 1}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShow(value => !value)}
                aria-label={show ? 'Hide password' : 'Show password'}
              >
                {show ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </label>

          <button className="button button-lime button-full" disabled={busy}>
            {busy
              ? 'One moment...'
              : isRegister
                ? 'Create your account'
                : 'Sign in'}
            <ArrowUpRight size={17} />
          </button>
        </form>

        <p className="auth-switch">
          {isRegister ? 'Already have an account?' : 'New to Eventra?'}{' '}
          <Link to={isRegister ? '/login' : '/register'}>
            {isRegister ? 'Sign in' : 'Create an account'}
          </Link>
        </p>

        <div className="auth-secure">
          <LockKeyhole size={13} />
          Your account details are securely protected.
        </div>
      </motion.div>

      <div className="auth-side">
        <div className="auth-side-orb" />
        <span className="eyebrow">LIFE HAPPENS OUT THERE</span>
        <h2>
          Less scrolling.<br />
          <span className="headline-accent">More living.</span>
        </h2>
        <p>
          Collect experiences, not tabs. Your next favorite memory is closer
          than you think.
        </p>
        <div className="auth-side-quote">
          “The best stories start with <strong>‘you had to be there.’</strong>”
        </div>
      </div>
    </div>
  );
}
