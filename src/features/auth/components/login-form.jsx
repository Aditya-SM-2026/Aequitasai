import React from 'react';
import { AuthForm } from '@components/ui';

/**
 * Login form component using the reusable AuthForm
 * @returns {React.ReactElement} Login form section
 */
const LoginForm = () => {
  const handleLogin = (formData) => {
    void formData;
  };

  return (
    <AuthForm
      type="login"
      onSubmit={handleLogin}
    />
  );
};

export default LoginForm;
