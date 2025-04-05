'use client';
import { usePathname, useRouter } from 'next/navigation';
import { Book, LogOut, Search, Settings, LogIn } from 'lucide-react';
import { AuthRoutes } from '@/routes/AuthRoutes';
import { FeeRoutes } from '@/routes/FeeRoutes';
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
          ? 'bg-red-400 text-white text-lg font-semibold hover:bg-red-500'
          : 'text-gray-600 hover:bg-red-400 hover:text-white'
      }`}
    >
      <Icon className={primary ? 'h-5 w-5' : 'h-4 w-4'} />
      <span>{label}</span>
    </button>
  );

  return (
    <>
      {shouldShowNav() && (
        <nav className="bg-white border-b border-gray-100 py-2 fixed w-full top-0 z-50 shadow-sm">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center">
              <img 
                src="/images/bingham.png" 
                alt="Bingham logo" 
                className="h-8 w-auto"
              />
              
              <div className="flex items-center space-x-2">
                <NavButton
                  icon={Book}
                  label="Home"
                  onClick={() => router.push(FeeRoutes.home)}
                  primary
                />
                <NavButton
                  icon={Settings}
                  label="Settings"
                  onClick={() => router.push(FeeRoutes.search)}
                  primary
                />
              </div>

              <div className="flex items-center">
                <NavButton
                  icon={LogIn}
                  label="Login"
                  onClick={() => router.push(AuthRoutes.signIn)}
                  primary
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