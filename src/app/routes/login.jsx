import { useEffect } from 'react';
import { Navigation, Footer } from '@components/ui';
import LoginForm from '@features/auth/components/login-form';

function LoginPage() {
  useEffect(() => {
    document.title = 'Login — Aequitas AI';
  }, []);

  return (
    <div className="site-auth-page min-h-screen bg-canvas text-ink">
      <Navigation />
      <LoginForm />
      <Footer />
    </div>
  );
}

export default LoginPage;
