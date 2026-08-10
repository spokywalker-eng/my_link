"use client";

interface SocialBarProps {
  socialLinks?: {
    github?: string;
    linkedin?: string;
    twitter?: string;
  };
  email?: string;
  onCopyEmail: (email: string) => void;
}

export function SocialBar({
  socialLinks,
  email,
  onCopyEmail,
}: SocialBarProps) {
  return (
    <div className="flex items-center justify-center gap-2.5 mb-6">
      {socialLinks?.github && (
        <a
          href={socialLinks.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f2f4f6] border border-[#e5e8eb] text-lg text-[#333d4b] transition-all hover:bg-[#e8f3ff] hover:text-[#3182f6] hover:border-[#3182f6] hover:-translate-y-0.5 active:translate-y-0"
          title="GitHub"
        >
          🐙
        </a>
      )}
      {socialLinks?.linkedin && (
        <a
          href={socialLinks.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f2f4f6] border border-[#e5e8eb] text-lg text-[#333d4b] transition-all hover:bg-[#e8f3ff] hover:text-[#3182f6] hover:border-[#3182f6] hover:-translate-y-0.5 active:translate-y-0"
          title="LinkedIn"
        >
          💼
        </a>
      )}
      {socialLinks?.twitter && (
        <a
          href={socialLinks.twitter}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f2f4f6] border border-[#e5e8eb] text-lg text-[#333d4b] transition-all hover:bg-[#e8f3ff] hover:text-[#3182f6] hover:border-[#3182f6] hover:-translate-y-0.5 active:translate-y-0"
          title="X (Twitter)"
        >
          🐦
        </a>
      )}
      {email && (
        <button
          onClick={() => onCopyEmail(email)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f2f4f6] border border-[#e5e8eb] text-lg text-[#333d4b] transition-all hover:bg-[#e8f3ff] hover:text-[#3182f6] hover:border-[#3182f6] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          title="이메일 복사"
        >
          ✉️
        </button>
      )}
    </div>
  );
}
