import React from 'react';
import AuthLayout from '@/layouts/AuthLayout';
import RegisterForm from '@/components/forms/RegisterForm';

export default function Register() {
  return (
    <AuthLayout>
      <RegisterForm />
    </AuthLayout>
  );
}
