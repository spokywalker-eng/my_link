import { create } from "zustand";
import { persist } from "zustand/middleware";
import { LinkItem, ProfileInfo } from "@/types/link";

const initialLinks: LinkItem[] = [
  {
    id: "link-1",
    title: "GitHub 프로필",
    description: "진행 중인 오픈소스 프로젝트와 소스 코드를 확인하세요.",
    url: "https://github.com/gildong",
    icon: "🐙",
    category: "dev",
    actionText: "방문",
    isExternal: true,
    badge: "추천",
    displayOrder: 1,
  },
  {
    id: "link-2",
    title: "LinkedIn",
    description: "경력 사항과 커리어 이력을 상세히 보실 수 있습니다.",
    url: "https://linkedin.com/in/gildong",
    icon: "💼",
    category: "social",
    actionText: "방문",
    isExternal: true,
    badge: null,
    displayOrder: 2,
  },
  {
    id: "link-3",
    title: "기술 개발 블로그",
    description: "웹 개발 트렌드와 트러블슈팅 경험을 기록합니다.",
    url: "https://velog.io/@gildong_dev",
    icon: "📝",
    category: "dev",
    actionText: "읽기",
    isExternal: true,
    badge: "NEW",
    displayOrder: 3,
  },
  {
    id: "link-4",
    title: "이메일 문의하기",
    description: "프로젝트 협업 및 비즈니스 문의는 이메일로 보내주세요.",
    url: "mailto:hong.gildong@example.com",
    icon: "✉️",
    category: "contact",
    actionText: "복사",
    isExternal: false,
    badge: null,
    displayOrder: 4,
  },
  {
    id: "link-5",
    title: "오로라 대시보드 데모",
    description: "실시간 데이터 분석 및 인터랙티브 차트 웹 앱 시연",
    url: "https://aurora-dashboard.example.com",
    icon: "📊",
    category: "project",
    actionText: "보기",
    isExternal: true,
    badge: "HOT",
    displayOrder: 5,
  },
  {
    id: "link-6",
    title: "포트폴리오 PDF 다운로드",
    description: "상세한 개발 성과가 담긴 PDF 문서입니다.",
    url: "https://example.com/assets/portfolio.pdf",
    icon: "📄",
    category: "project",
    actionText: "다운로드",
    isExternal: true,
    badge: null,
    displayOrder: 6,
  },
  {
    id: "link-7",
    title: "X (구 Twitter)",
    description: "일상 기술 팁과 생각을 짧게 공유합니다.",
    url: "https://x.com/gildong_dev",
    icon: "🐦",
    category: "social",
    actionText: "방문",
    isExternal: true,
    badge: null,
    displayOrder: 7,
  },
  {
    id: "link-8",
    title: "카카오톡 오픈채팅",
    description: "실시간 커피챗이나 가벼운 질의응답이 필요할 때 연락주세요.",
    url: "https://open.kakao.com/o/gildong_dev",
    icon: "💬",
    category: "contact",
    actionText: "대화하기",
    isExternal: true,
    badge: null,
    displayOrder: 8,
  },
];

const initialProfile: ProfileInfo = {
  name: "김민우",
  role: "개발자 겸 크리에이터",
  bio: "사용자 경험을 설계하고 정교하게 구현해요.",
  avatarUrl: "/avatar.jpg",
  email: "hong.gildong@example.com",
  socialLinks: {
    github: "https://github.com/gildong",
    linkedin: "https://linkedin.com/in/gildong",
    twitter: "https://x.com/gildong_dev",
    email: "mailto:hong.gildong@example.com",
  },
};

interface LinkState {
  profile: ProfileInfo;
  links: LinkItem[];
  setProfile: (profile: Partial<ProfileInfo>) => void;
  setLinks: (links: LinkItem[]) => void;
  addLink: (link: LinkItem) => void;
  updateLink: (id: string, updated: Partial<LinkItem>) => void;
  deleteLink: (id: string) => void;
  resetToDefault: () => void;
}

export const useLinkStore = create<LinkState>()(
  persist(
    (set) => ({
      profile: initialProfile,
      links: initialLinks,
      setProfile: (newProfile) =>
        set((state) => ({ profile: { ...state.profile, ...newProfile } })),
      setLinks: (links) => set({ links }),
      addLink: (link) => set((state) => ({ links: [...state.links, link] })),
      updateLink: (id, updated) =>
        set((state) => ({
          links: state.links.map((item) =>
            item.id === id ? { ...item, ...updated } : item
          ),
        })),
      deleteLink: (id) =>
        set((state) => ({
          links: state.links.filter((item) => item.id !== id),
        })),
      resetToDefault: () =>
        set({
          profile: initialProfile,
          links: initialLinks,
        }),
    }),
    {
      name: "mylink-profile-storage",
    }
  )
);
