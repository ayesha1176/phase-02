'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import LoginForm from '@/components/forms/login-form';
import { Button } from '@/components/ui/button';

export default function LoginPage() {
  const [showSignup, setShowSignup] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">Welcome Back</h1>
          <p className="text-muted-foreground mt-2">
            Sign in to your account to continue
          </p>
        </div>

        {!showSignup ? (
          <LoginForm
            onSwitchToSignup={() => setShowSignup(true)}
            onLoginSuccess={() => {
              // Redirect to dashboard after successful login
              window.location.href = '/dashboard';
            }}
          />
        ) : (
          <div className="w-full max-w-md mx-auto">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold mb-6">Create Account</h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Sign up to get started with our platform
              </p>

              <Button className="w-full mb-4">
                <Link href="/signup">Continue with Email</Link>
              </Button>

              <div className="text-center text-sm text-gray-600 dark:text-gray-400 mt-4">
                Already have an account?{' '}
                <button
                  onClick={() => setShowSignup(false)}
                  className="text-blue-600 hover:underline"
                >
                  Sign in
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>
            By signing in, you agree to our{' '}
            <Link href="/terms" className="underline underline-offset-4 hover:text-primary">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href="/privacy" className="underline underline-offset-4 hover:text-primary">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}