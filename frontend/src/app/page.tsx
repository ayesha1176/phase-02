'use client';

import React from 'react';
import Head from 'next/head';
import HeroSection from '@/components/ui/hero-section';
import CallToAction from '@/components/ui/call-to-action';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/components/theme/provider';

export default function LandingPage() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen flex flex-col">
      <Head>
        <title>Welcome to Our Application</title>
        <meta name="description" content="A modern application with full-stack integration" />
      </Head>

      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center">
          <div className="mr-4 flex">
            <span className="hidden font-bold sm:inline-block">AppName</span>
          </div>
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <a href="#" className="transition-colors hover:text-foreground/80 text-foreground">
              Features
            </a>
            <a href="#" className="transition-colors hover:text-foreground/80 text-foreground/60">
              Pricing
            </a>
            <a href="#" className="transition-colors hover:text-foreground/80 text-foreground/60">
              About
            </a>
          </nav>
          <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
            <nav className="flex items-center">
              <Button variant="ghost" size="sm" onClick={toggleTheme}>
                {theme === 'dark' ? 'Light' : 'Dark'} Mode
              </Button>
              <Button variant="ghost" size="sm">
                <a href="/login">Sign In</a>
              </Button>
              <Button size="sm">
                <a href="/signup">Sign Up</a>
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <HeroSection
          title="Build amazing experiences"
          subtitle="A modern platform for your digital needs"
          description="Our application provides a seamless experience with real-time updates, secure authentication, and responsive design that works on any device."
          ctaText="Get Started"
          ctaLink="/signup"
          variant="centered"
        />

        <section className="py-12 md:py-24">
<h1 className="text-4xl text-red-500 font-bold">
        TAILWIND TEST
      </h1>

          <div className="container px-4 mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">Responsive Design</h3>
                <p className="text-muted-foreground">
                  Our application looks great on any device, from mobile phones to desktop computers.
                </p>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">Real-time Updates</h3>
                <p className="text-muted-foreground">
                  Experience live updates without needing to refresh the page.
                </p>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">Secure & Fast</h3>
                <p className="text-muted-foreground">
                  Built with security and performance in mind, ensuring a safe and fast experience.
                </p>
              </div>
            </div>
          </div>
        </section>

        <CallToAction
          title="Ready to get started?"
          description="Join thousands of satisfied users who have transformed their workflow with our platform."
          primaryButtonText="Create Account"
          primaryButtonLink="/signup"
          secondaryButtonText="Contact Sales"
          secondaryButtonLink="/contact"
          centered={true}
        />
      </main>

      {/* Footer */}
      <footer className="py-6 md:py-8 border-t">
        <div className="container px-4 md:px-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} AppName. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}