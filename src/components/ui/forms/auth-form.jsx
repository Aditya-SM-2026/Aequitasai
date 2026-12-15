import React, { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Icon, Input, Button } from '../';
import { getRouteByName } from '@app/router';

/**
 * Reusable authentication form component
 * @param {Object} props - Component props
 * @param {'login'|'register'} props.type - Form type
 * @param {Function} [props.onSubmit] - Form submission handler
 * @param {Object} [props.fields] - Form field configuration
 * @param {boolean} [props.showGoogleAuth=true] - Whether to show Google authentication
 * @param {string} [props.className=''] - Additional CSS classes
 * @returns {React.ReactElement} AuthForm component
 */
const AuthForm = ({
  type,
  onSubmit,
  fields = {},
  showGoogleAuth = true,
  className = ''
}) => {
  const isLogin = type === 'login';
  const isRegister = type === 'register';

  const defaultFields = {
    ...(isRegister && { fullName: '' }),
    email: '',
    password: ''
  };

  const [formData, setFormData] = useState({ ...defaultFields, ...fields });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  }, [errors]);

  const togglePasswordVisibility = useCallback(() => {
    setShowPassword(prev => !prev);
  }, []);

  const validateForm = useCallback(() => {
    const newErrors = {};

    if (isRegister && !formData.fullName?.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password?.trim()) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData, isRegister]);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    onSubmit?.(formData);
  }, [formData, onSubmit, validateForm]);

  const title = isLogin ? 'Login' : 'Create your account';
  const submitText = isLogin ? 'Login' : 'Create account';
  const googleText = isLogin ? 'Sign in with Google' : 'Continue with Google';
  const alternativeText = isLogin ? 'New here?' : 'Already have an account?';
  const alternativeLink = isLogin ? getRouteByName('register') : getRouteByName('login');
  const alternativeLinkText = isLogin ? 'Create an account' : 'Login';

  return (
    <section className={`site-auth-section relative pt-16 pb-24 sm:pt-20 ${className}`}>

      {/* Alternative Action */}
      <p className="mx-auto mb-8 max-w-sm text-right text-sm text-muted">
        <span>{alternativeText}</span>
        <Link to={alternativeLink} className="ml-1 inline-block font-medium text-ink underline decoration-border underline-offset-4 hover:text-primary">
          {alternativeLinkText}
        </Link>
      </p>

      <div className="container mx-auto px-4 relative">
        <div className="site-auth-card max-w-sm mx-auto">
          <form onSubmit={handleSubmit} noValidate>
            <h1 className="text-3xl text-center font-medium text-ink mb-10">{title}</h1>

            {isRegister && (
              <Input
                label="Full name"
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                error={errors.fullName}
                required
                className="mb-6"
              />
            )}

            <Input
              label="Email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              error={errors.email}
              required
              className="mb-6"
            />

            <div className="mb-6">
              <label className="block mb-2 text-sm font-medium text-muted" htmlFor={`${type}-password`}>
                Password
              </label>
              <div className="relative">
                <input
                  className={`relative w-full px-4 py-3 bg-surface text-ink border border-border outline-none ring-offset-0 transition duration-200 rounded-md ${
                    errors.password
                      ? 'border-danger focus:ring-2 focus:ring-danger'
                      : 'focus:ring-2 focus:ring-primary'
                  }`}
                  type={showPassword ? 'text' : 'password'}
                  id={`${type}-password`}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                  aria-describedby={errors.password ? `${type}-password-error` : undefined}
                />
                <button
                  type="button"
                  className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md text-muted transition-colors duration-200 hover:bg-surface-2 hover:text-ink"
                  onClick={togglePasswordVisibility}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  <Icon name="eye" size={20} color="currentColor" />
                </button>
              </div>
              {errors.password && (
                <span id={`${type}-password-error`} className="mt-1 text-sm text-danger">
                  {errors.password}
                </span>
              )}
            </div>

            {isLogin && (
              <div className="text-right mb-10">
                <a className="inline-block text-sm underline decoration-border underline-offset-4 font-medium text-muted hover:text-ink transition-colors duration-200" href="#">
                  Forgot password?
                </a>
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              size="large"
              className="w-full mb-4"
            >
              {submitText}
            </Button>

            {showGoogleAuth && (
              <>
                <div className="text-center py-4 mx-auto text-muted">
                  <span>or</span>
                </div>

                <Button
                  variant="outline"
                  size="large"
                  className="w-full"
                  onClick={(e) => {
                    e.preventDefault();
                  }}
                >
                  <img
                    src="images/google-icon.svg"
                    alt=""
                    className="mr-4"
                    loading="lazy"
                  />
                  <span>{googleText}</span>
                </Button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default AuthForm;
