import { useEffect } from 'react';
import { Navigation, Footer } from '@components/ui';
import RegisterForm from '@features/auth/components/register-form';

function RegisterPage() {
  useEffect(() => {
    document.title = 'Register — Aequitas AI';
  }, []);

  return (
    <div className="site-auth-page min-h-screen bg-canvas text-ink">
      <Navigation />
      <RegisterForm />
      <Footer />
    </div>
  );
}

export default RegisterPage;
