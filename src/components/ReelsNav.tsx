'use client';

import { useState } from 'react';

export default function ReelsNav() {
  const [activeTab, setActiveTab] = useState('reels');

  const navItems = [
    { id: 'home', label: 'Home', icon: HomeIcon },
    { id: 'explore', label: 'Explore', icon: ExploreIcon },
    { id: 'create', label: 'Create', icon: PlusIcon, isSpecial: true },
    { id: 'reels', label: 'Reels', icon: ReelsIcon },
    { id: 'profile', label: 'Profile', icon: ProfileIcon },
  ];

  return (
    <>
      {/* Top navigation */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-30">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 text-white lg:px-8">
          {/* Logo */}
          <div className="flex items-center gap-2 pointer-events-auto">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-pink-500 to-orange-400 text-white font-black flex items-center justify-center text-lg shadow-lg">
              SW
            </div>
            <div className="hidden flex-col leading-tight md:flex">
              <span className="text-sm uppercase tracking-[0.3em] text-white/70">
                SOCIAL
              </span>
              <span className="text-lg font-semibold tracking-wide">
                Wardrobe
              </span>
            </div>
            <span className="text-lg font-semibold md:hidden">Wardrobe</span>
          </div>

          {/* Desktop controls */}
          <div className="hidden flex-1 items-center justify-end gap-4 pointer-events-auto md:flex">
            <div className="relative w-1/2 max-w-sm">
              <input
                type="text"
                placeholder="Search creators, looks..."
                className="w-full rounded-full bg-white/15 px-4 py-2 pl-10 text-sm text-white placeholder-white/60 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-white/60"
              />
              <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60" />
            </div>
            <IconButton icon={BellIcon} label="Notifications" />
            <IconButton icon={MessageIcon} label="Messages" />
            <button className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-white/90">
              Upload
            </button>
          </div>

          {/* Mobile icons */}
          <div className="flex items-center gap-3 pointer-events-auto md:hidden">
            <IconButton icon={SearchIcon} label="Search" />
            <IconButton icon={MessageIcon} label="Messages" />
          </div>
        </div>
      </div>

      {/* Sleek Mobile Bottom Nav */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 md:hidden">
        {/* Bottom navbar with glassmorphism */}
        <div className="relative mx-auto w-full">
          {/* Blur background */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent backdrop-blur-xl" />

          {/* Navigation items */}
          <div className="relative flex items-center justify-around px-4 py-2 pb-safe">
            {navItems.map(({ id, label, icon: Icon, isSpecial }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`pointer-events-auto flex flex-col items-center gap-1 transition-all duration-300 ${isSpecial ? 'relative -mt-8' : ''
                  }`}
              >
                {isSpecial ? (
                  // Special center button (Create)
                  <div className="flex flex-col items-center">
                    <div className="relative">
                      {/* Glow effect */}
                      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500 to-orange-400 blur-lg opacity-60" />
                      {/* Button */}
                      <div className="relative h-14 w-14 rounded-full bg-gradient-to-br from-pink-500 to-orange-400 flex items-center justify-center shadow-2xl transform hover:scale-110 active:scale-95 transition-transform">
                        <Icon className="h-7 w-7 text-white" />
                      </div>
                    </div>
                    <span className="mt-1 text-[10px] font-medium text-white/90">
                      {label}
                    </span>
                  </div>
                ) : (
                  // Regular nav items
                  <>
                    <div className="relative">
                      <Icon
                        className={`h-6 w-6 transition-all duration-300 ${activeTab === id
                            ? 'text-white scale-110'
                            : 'text-white/50'
                          }`}
                      />
                      {/* Active indicator dot */}
                      {activeTab === id && (
                        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2">
                          <div className="h-1 w-1 rounded-full bg-white animate-pulse" />
                        </div>
                      )}
                    </div>
                    <span
                      className={`text-[10px] font-medium transition-all duration-300 ${activeTab === id
                          ? 'text-white'
                          : 'text-white/50'
                        }`}
                    >
                      {label}
                    </span>
                  </>
                )}
              </button>
            ))}
          </div>

          {/* Bottom safe area for iOS */}
          <div className="h-safe bg-gradient-to-t from-black to-transparent" />
        </div>
      </div>
    </>
  );
}

interface IconProps {
  className?: string;
}

function IconButton({
  icon: Icon,
  label,
}: {
  icon: React.ComponentType<IconProps>;
  label: string;
}) {
  return (
    <button className="rounded-full bg-white/15 p-2 text-white transition hover:bg-white/30 focus:outline-none">
      <Icon className="h-5 w-5" />
      <span className="sr-only">{label}</span>
    </button>
  );
}

function SearchIcon({ className = '' }: IconProps) {
  return (
    <svg
      className={`h-5 w-5 ${className}`}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
      />
    </svg>
  );
}

function BellIcon({ className = '' }: IconProps) {
  return (
    <svg
      className={`h-5 w-5 ${className}`}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14V9a6 6 0 00-5-5.917V3a1 1 0 10-2 0v.083A6 6 0 006 9v5c0 .386-.148.735-.395.995L4 17h5m6 0a3 3 0 11-6 0m6 0H9"
      />
    </svg>
  );
}

function MessageIcon({ className = '' }: IconProps) {
  return (
    <svg
      className={`h-5 w-5 ${className}`}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8 10h.01M12 10h.01M16 10h.01M21 10c0 3.866-4.03 7-9 7a9.863 9.863 0 01-4.255-.949L3 16l1.395-3.72C3.512 11.042 3 9.574 3 8c0-3.866 4.03-7 9-7s9 3.134 9 7z"
      />
    </svg>
  );
}

function HomeIcon({ className = '' }: IconProps) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      strokeWidth={2.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 22V12h6v10"
      />
    </svg>
  );
}

function ExploreIcon({ className = '' }: IconProps) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      strokeWidth={2.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zM14 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z"
      />
    </svg>
  );
}

function PlusIcon({ className = '' }: IconProps) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      strokeWidth={3}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 4v16m8-8H4"
      />
    </svg>
  );
}

function ReelsIcon({ className = '' }: IconProps) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      strokeWidth={2.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
      />
    </svg>
  );
}

function ProfileIcon({ className = '' }: IconProps) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      strokeWidth={2.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
      />
    </svg>
  );
}
