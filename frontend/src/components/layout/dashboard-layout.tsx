'use client';

import React, { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { authService } from '@/services/auth';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/components/theme/provider';

interface DashboardLayoutProps {
  children: ReactNode;
  user?: {
    name?: string;
    email?: string;
  };
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, user }) => {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  const handleLogout = async () => {
    await authService.logout();
    window.location.href = '/login';
  };

  const navigation = [
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'Projects', href: '/dashboard/projects' },
    { name: 'Settings', href: '/dashboard/settings' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop sidebar */}
      <div className="hidden md:block md:w-64 md:flex-shrink-0 md:border-r">
        <div className="flex flex-col h-full">
          <div className="flex items-center h-16 px-4 border-b">
            <Link href="/dashboard" className="text-xl font-bold">
              AppName
            </Link>
          </div>

          <div className="flex flex-col flex-1 p-4">
            <nav className="flex-1 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`${
                    pathname === item.href
                      ? 'bg-accent text-accent-foreground'
                      : 'hover:bg-accent hover:text-accent-foreground'
                  } group flex items-center px-3 py-2 text-sm font-medium rounded-md`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            <div className="mt-auto space-y-2">
              <Button
                variant="ghost"
                className="w-full justify-start"
                onClick={toggleTheme}
              >
                {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              </Button>

              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={handleLogout}
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile header */}
      <div className="md:hidden flex items-center justify-between h-16 px-4 border-b">
        <Link href="/dashboard" className="text-xl font-bold">
          AppName
        </Link>
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="icon" onClick={toggleTheme}>
            {theme === 'dark' ? '☀️' : '🌙'}
          </Button>
          <Button variant="outline" size="sm" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </div>

      {/* Main content */}
      <div className="md:pl-64 flex flex-col">
        <main className="flex-1 p-4 md:p-8">
          {children}
        </main>

        <footer className="py-4 px-4 border-t text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} AppName. All rights reserved.
        </footer>
      </div>
    </div>
  );
};

export default DashboardLayout;