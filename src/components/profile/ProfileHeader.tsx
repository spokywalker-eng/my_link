"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";

interface ProfileHeaderProps {
  name: string;
  bio: string;
  avatarUrl: string;
  onShare: () => void;
}

export function ProfileHeader({
  name,
  bio,
  avatarUrl,
  onShare,
}: ProfileHeaderProps) {
  return (
    <>
      {/* Top Navigation Bar */}
      <header className="flex h-12 items-center justify-between px-1 mb-4">
        <div className="flex items-center gap-1.5 font-bold text-lg text-[#191f28] tracking-tight">
          <span>MyLink</span>
        </div>
        <Button
          variant="icon"
          size="icon"
          onClick={onShare}
          title="공유하기"
          aria-label="프로필 공유하기"
        >
          ↗
        </Button>
      </header>

      {/* Profile Hero Header */}
      <section className="flex flex-col items-center text-center px-1 pb-5 gap-3">
        <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-[#f2f4f6] border-2 border-white shadow-sm flex-shrink-0">
          <Image
            className="w-full h-full object-cover"
            src={avatarUrl || "/avatar.jpg"}
            alt={`${name} 프로필`}
            width={80}
            height={80}
            priority
          />
        </div>
        <div className="flex flex-col gap-1 items-center">
          <h1 className="text-xl font-extrabold text-[#191f28] tracking-tight">
            {name}
          </h1>
          <p className="text-xs font-medium text-[#6b7684] leading-relaxed max-w-[320px] break-keep">
            {bio}
          </p>
        </div>
      </section>
    </>
  );
}
