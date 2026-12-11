import React from 'react';
import { AuthForm } from '@components/ui';

/**
 * Register form component using the reusable AuthForm
 * @returns {React.ReactElement} Register form section
 */
const RegisterForm = () => {
  const handleRegister = (formData) => {
    void formData;
  };

  return (
    <AuthForm
      type="register"
      onSubmit={handleRegister}
    />
  );
};

export default RegisterForm;
