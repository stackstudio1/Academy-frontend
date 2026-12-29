import React from 'react';
import { SEOHead } from '../components/layout/SEOHead';
import { LoginPage } from '../components/ui/sign-in-page';

export function SignInPage({ initialMode = 'signin' }: { initialMode?: 'signin' | 'reset' }) {
  return (
    <>
      <SEOHead
        title={
          initialMode === 'reset'
            ? 'Password Recovery | MindWash AI Academy'
            : 'Sign In | MindWash AI Academy'
        }
        description="Sign in or recover your MindWash AI Academy portal credentials."
        canonicalPath={initialMode === 'reset' ? '/forgot-password' : '/sign-in'}
      />
      <LoginPage
        onSuccessRedirect="/admin"
        portalTitle="MindWash AI Academy Portal"
        initialMode={initialMode}
      />
    </>
  );
}

