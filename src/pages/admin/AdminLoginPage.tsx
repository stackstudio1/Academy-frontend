import React from 'react';
import { SEOHead } from '../../components/layout/SEOHead';
import { LoginPage } from '../../components/ui/sign-in-page';

export function AdminLoginPage() {
  return (
    <>
      <SEOHead
        title="Faculty & Admin Login | MindWash AI Academy"
        description="Authorized administrative access for MindWash AI Academy instructional and admissions staff."
        canonicalPath="/admin/login"
      />
      <LoginPage
        onSuccessRedirect="/admin"
        portalTitle="Faculty & Admissions Portal"
      />
    </>
  );
}
