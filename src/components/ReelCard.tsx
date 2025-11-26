'use client';

import { Reel } from '@/types/reel';
import { useState } from 'react';
import Image from 'next/image';

interface ReelCardProps {
  reel: Reel;
  isActive: boolean;
}

export default function ReelCard({ reel, isActive }: ReelCardProps) {
  const [isLiked, setIsLiked] = useState(reel.isLiked);
  const [isMuted, setIsMuted] = useState(true);

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <div className="relative h-full w-full bg-black overflow-hidden">
      {/* Video/Thumbnail */}
      <div className="absolute inset-0 flex items-center justify-center">
        <Image
          src={reel.thumbnail}
          alt={reel.caption}
          fill
          sizes="100vw"
          className="object-cover"
          priority={isActive}
        />
      </div>

      {/* Gradient Overlays */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/40 via-transparent to-black/90" />

      {/* Right Side Actions */}
      <div className="absolute right-4 bottom-32 z-10 flex flex-col gap-6 md:bottom-20">
        {/* Like Button */}
        <button
          onClick={() => setIsLiked(!isLiked)}
          className="flex flex-col items-center gap-1 group"
        >
          <div className="p-2 rounded-full bg-black/20 backdrop-blur-sm group-hover:scale-110 transition-transform">
            {isLiked ? (
              <svg className="w-7 h-7 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            ) : (
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            )}
          </div>
          <span className="text-white text-xs font-medium drop-shadow-lg">
            {formatNumber(isLiked ? reel.likes + 1 : reel.likes)}
          </span>
        </button>

        {/* Comment Button */}
        <button className="flex flex-col items-center gap-1 group">
          <div className="p-2 rounded-full bg-black/20 backdrop-blur-sm group-hover:scale-110 transition-transform">
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <span className="text-white text-xs font-medium drop-shadow-lg">
            {formatNumber(reel.comments)}
          </span>
        </button>

        {/* Share Button */}
        <button className="flex flex-col items-center gap-1 group">
          <div className="p-2 rounded-full bg-black/20 backdrop-blur-sm group-hover:scale-110 transition-transform">
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
          </div>
          <span className="text-white text-xs font-medium drop-shadow-lg">
            {formatNumber(reel.shares)}
          </span>
        </button>

        {/* More Options */}
        <button className="flex flex-col items-center gap-1 group">
          <div className="p-2 rounded-full bg-black/20 backdrop-blur-sm group-hover:scale-110 transition-transform">
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
            </svg>
          </div>
        </button>

        {/* Mute Button */}
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="flex flex-col items-center gap-1 group"
        >
          <div className="p-2 rounded-full bg-black/20 backdrop-blur-sm group-hover:scale-110 transition-transform">
            {isMuted ? (
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
              </svg>
            ) : (
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              </svg>
            )}
          </div>
          <span className="text-white text-xs font-medium drop-shadow-lg">
            {isMuted ? "Muted" : "Sound"}
          </span>
        </button>
      </div>

      {/* Bottom Info */}
      <div className="absolute bottom-4 left-0 right-0 z-10 px-4 pb-6 md:bottom-6">
        <div className="mb-2 flex items-center gap-3">
          <div className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-white/60">
            <Image
              src={reel.userAvatar}
              alt={reel.username}
              fill
              sizes="48px"
              className="object-cover"
            />
            <button
              className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-linear-to-r from-pink-500 to-orange-400 text-xl text-white shadow-lg ring-2 ring-black/40"
              aria-label="Follow user"
            >
              +
            </button>
          </div>
          <div className="flex flex-col">
            <span className="text-white font-semibold text-sm">
              {reel.username}
            </span>
            <span className="text-white/70 text-xs">@{reel.username}</span>
          </div>
        </div>
        <p className="text-white text-sm drop-shadow-lg line-clamp-3">
          {reel.caption}
        </p>
      </div>
    </div>
  );
}

