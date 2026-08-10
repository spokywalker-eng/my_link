"use client";

import { useState, useEffect } from "react";
import { useLinkStore } from "@/lib/store";
import { LinkItem } from "@/types/link";

import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { SocialBar } from "@/components/profile/SocialBar";
import { SectionHeader } from "@/components/profile/SectionHeader";
import { LinkCard } from "@/components/profile/LinkCard";
import { Toast } from "@/components/profile/Toast";
import { Button } from "@/components/ui/button";

const CATEGORY_CONFIG: Record<
  string,
  { label: string; icon: string; order: number }
> = {
  project: { label: "주요 프로젝트", icon: "🚀", order: 1 },
  dev: { label: "기술 & 블로그", icon: "📝", order: 2 },
  social: { label: "소셜 채널", icon: "📢", order: 3 },
  contact: { label: "연락처 & 문의", icon: "✉️", order: 4 },
};

export default function PublicProfilePage() {
  const { profile, links } = useLinkStore();
  const [mounted, setMounted] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const handleShare = () => {
    if (typeof window !== "undefined") {
      if (navigator.share) {
        navigator
          .share({
            title: `${profile.name} 마이링크`,
            text: profile.bio,
            url: window.location.href,
          })
          .catch(() => {});
      } else {
        navigator.clipboard.writeText(window.location.href);
        showToast("프로필 주소를 복사했어요");
      }
    }
  };

  const handleCopyEmail = (emailStr: string) => {
    const cleanEmail = emailStr.replace("mailto:", "");
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(cleanEmail);
      showToast("이메일 주소를 클립보드에 복사했어요");
    }
  };

  const handleLinkClick = (e: React.MouseEvent, item: LinkItem) => {
    if (item.url.startsWith("mailto:") || item.actionText === "복사") {
      e.preventDefault();
      handleCopyEmail(item.url);
      return;
    }

    if (item.isExternal) {
      e.preventDefault();
      window.open(item.url, "_blank", "noopener,noreferrer");
    }
  };

  // Group links by category
  const sortedLinks = [...links].sort(
    (a, b) => a.displayOrder - b.displayOrder
  );

  const groupedLinks = sortedLinks.reduce<Record<string, LinkItem[]>>(
    (acc, link) => {
      const cat = link.category || "other";
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(link);
      return acc;
    },
    {}
  );

  // Sorted categories by priority
  const categoryKeys = Object.keys(groupedLinks).sort((a, b) => {
    const orderA = CATEGORY_CONFIG[a]?.order ?? 99;
    const orderB = CATEGORY_CONFIG[b]?.order ?? 99;
    return orderA - orderB;
  });

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-[#f2f4f6]">
        <main className="w-full max-w-[440px] bg-white rounded-3xl border border-[#e5e8eb] shadow-md p-6 text-center text-[#8b95a1]">
          마이링크를 불러오는 중...
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 bg-[#f2f4f6]">
      {/* Mobile Shell Container */}
      <main className="relative w-full max-w-[440px] bg-white rounded-[28px] border border-[#e5e8eb] shadow-xl p-5 sm:p-6 flex flex-col overflow-hidden">
        {/* Profile Header & Top Nav */}
        <ProfileHeader
          name={profile.name}
          bio={profile.bio}
          avatarUrl={profile.avatarUrl}
          onShare={handleShare}
        />

        {/* Quick Social Badges */}
        <SocialBar
          socialLinks={profile.socialLinks}
          email={profile.email}
          onCopyEmail={handleCopyEmail}
        />

        {/* Categorized Link List */}
        <div className="flex flex-col min-h-[240px] gap-5">
          {categoryKeys.map((catKey) => {
            const catConfig = CATEGORY_CONFIG[catKey] || {
              label: catKey,
              icon: "🔗",
            };
            const catItems = groupedLinks[catKey];

            return (
              <div key={catKey} className="flex flex-col">
                <SectionHeader
                  icon={catConfig.icon}
                  label={catConfig.label}
                  count={catItems.length}
                />
                <div className="flex flex-col gap-2.5">
                  {catItems.map((item) => (
                    <LinkCard
                      key={item.id}
                      item={item}
                      onClick={handleLinkClick}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Primary Bottom Action Row */}
        <div className="mt-6 flex flex-col sm:flex-row gap-2.5 w-full">
          <Button
            variant="default"
            className="w-full sm:flex-1"
            onClick={handleShare}
          >
            프로필 링크 공유하기 ↗
          </Button>
          <Button
            variant="secondary"
            className="w-full sm:w-auto sm:px-5 shrink-0"
            onClick={() => handleCopyEmail(profile.email)}
          >
            이메일 복사
          </Button>
        </div>

        {/* Footer Text */}
        <footer className="mt-6 text-center text-xs text-[#8b95a1]">
          © MyLink / Toss Design System (TDS) Inspired
        </footer>
      </main>

      {/* Toast Notification */}
      <Toast message={toastMessage} />
    </div>
  );
}
