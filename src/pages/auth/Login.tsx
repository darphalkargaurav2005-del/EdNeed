import React from 'react';
import AuthLayout from '@/layouts/AuthLayout';
import LoginForm from '@/components/forms/LoginForm';

export default function Login() {
  return (
    <AuthLayout>
      <LoginForm />
    </AuthLayout>
  );
}
