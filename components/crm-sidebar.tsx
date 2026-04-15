'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import {
  LayoutDashboard,
  Users,
  Building2,
  TrendingUp,
  FileText,
  CheckSquare,
  Settings,
  LogOut,
} from 'lucide-react';
import { useAuth } from '@/lib/hooks';
import { toast } from 'sonner';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { icon: Users, label: 'Contacts', href: '/dashboard/contacts' },
  { icon: Building2, label: 'Companies', href: '/dashboard/companies' },
  { icon: TrendingUp, label: 'Opportunities', href: '/dashboard/opportunities' },
  { icon: FileText, label: 'Invoices', href: '/dashboard/invoices' },
  { icon: CheckSquare, label: 'Tasks', href: '/dashboard/tasks' },
];

export function CRMSidebar() {
  const pathname = usePathname();
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
    toast.success('Signed out successfully');
  };

  return (
    <aside className="w-64 border-r border-border bg-sidebar flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="flex items-center gap-2 p-6 border-b border-sidebar-border">
        <Image
          src="/logo-encode.svg"
          alt="Encode Logo"
          width={32}
          height={32}
          className="h-8 w-8"
        />
        <span className="font-bold text-lg">Encode</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
                isActive
                  ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* User Section */}
      <div className="border-t border-sidebar-border p-4 space-y-4">
        <div className="px-4 py-2">
          <p className="text-sm font-medium text-sidebar-foreground">
            {user?.firstName} {user?.lastName}
          </p>
          <p className="text-xs text-sidebar-foreground/60">{user?.email}</p>
        </div>

        <div className="space-y-1">
          <Link
            href="/dashboard/settings"
            className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
              pathname === '/dashboard/settings'
                ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
            }`}
          >
            <Settings className="h-5 w-5" />
            <span className="font-medium">Settings</span>
          </Link>

          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
          >
            <LogOut className="h-5 w-5" />
            <span className="font-medium">Sign Out</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
