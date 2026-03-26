'use client';

import { usePathname, useRouter } from 'next/navigation';
import { GraduationCap, Search, LogIn, BookOpen } from 'lucide-react';
import { AuthRoutes } from '@/routes/AuthRoutes';
import { ResultRoutes } from '@/routes/ResultRoutes';
import { LucideIcon } from 'lucide-react';

interface NavButtonProps {
  icon: LucideIcon;
  label: string;
  onClick: () => void;
  primary?: boolean;
}

const Nav = () => {
  const router = useRouter();
  const pathName = usePathname();

  const shouldShowNav = () =>
    pathName !== AuthRoutes.signIn && pathName !== AuthRoutes.signUp;

  const NavButton = ({
    icon: Icon,
    label,
    onClick,
    primary = false,
  }: NavButtonProps) => (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 ${
        primary
          ? 'bg-purple-600 text-white hover:bg-purple-700'
          : 'text-gray-300 hover:bg-gray-800 hover:text-white'
      }`}
    >
      <Icon className="h-4 w-4" />
      <span className="text-sm">{label}</span>
    </button>
  );

  return (
    <>
      {shouldShowNav() && (
        <nav className="bg-gray-950 border-b border-gray-800 py-3 fixed w-full top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center">

              {/* LOGO */}
              <div
                onClick={() => router.push(ResultRoutes.home)}
                className="flex items-center gap-2 cursor-pointer"
              >
                <BookOpen className="h-8 w-8 text-white" />
                <span className="text-white font-semibold hidden sm:block">
                  Results Portal
                </span>
              </div>

              {/* NAV LINKS */}
              <div className="flex items-center space-x-2">
                <NavButton
                  icon={GraduationCap}
                  label="Home"
                  onClick={() => router.push(ResultRoutes.home)}
                  primary
                />

                <NavButton
                  icon={Search}
                  label="Search"
                  onClick={() => router.push(ResultRoutes.search)}
                />
              </div>

              {/* AUTH */}
              <div className="flex items-center">
                <NavButton
                  icon={LogIn}
                  label="Login"
                  onClick={() => router.push(AuthRoutes.signIn)}
                />
              </div>

            </div>
          </div>
        </nav>
      )}
    </>
  );
};

export default Nav;