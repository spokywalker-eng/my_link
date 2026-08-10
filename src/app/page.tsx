"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./page.module.css";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<"about" | "links" | "skills" | "projects">("about");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // Contact form state
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("hong.gildong@example.com");
    showToast("이메일 주소를 클립보드에 복사했어요");
  };

  const handleShareLink = () => {
    if (navigator.share) {
      navigator.share({
        title: "홍길동 프로필",
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast("프로필 주소를 복사했어요");
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsModalOpen(false);
    showToast("소중한 메시지를 보냈어요! 빠르게 확인할게요");
    setContactName("");
    setContactEmail("");
    setContactMessage("");
  };

  return (
    <div className={styles.container}>
      {/* TDS Mobile App Shell */}
      <main className={styles.appShell}>
        {/* Top Navigation Bar */}
        <header className={styles.topBar}>
          <div className={styles.topTitle}>토스 프로필</div>
          <button className={styles.topIconBtn} onClick={handleShareLink} title="공유하기">
            ↗
          </button>
        </header>

        {/* Profile Hero Section */}
        <section className={styles.profileHero}>
          <div className={styles.avatarWrapper}>
            <Image
              className={styles.avatar}
              src="/avatar.jpg"
              alt="홍길동 프로필"
              width={64}
              height={64}
              priority
            />
          </div>
          <div className={styles.heroText}>
            <h1 className={styles.greeting}>홍길동이에요</h1>
            <p className={styles.roleTag}>사용자 경험을 설계하고 정교하게 구현해요</p>
          </div>
        </section>

        {/* TDS Segmented Control Tabs */}
        <nav className={styles.segmentedControl}>
          <button
            className={`${styles.segmentedTab} ${activeTab === "about" ? styles.activeTab : ""}`}
            onClick={() => setActiveTab("about")}
          >
            소개
          </button>
          <button
            className={`${styles.segmentedTab} ${activeTab === "links" ? styles.activeTab : ""}`}
            onClick={() => setActiveTab("links")}
          >
            링크
          </button>
          <button
            className={`${styles.segmentedTab} ${activeTab === "skills" ? styles.activeTab : ""}`}
            onClick={() => setActiveTab("skills")}
          >
            기술
          </button>
          <button
            className={`${styles.segmentedTab} ${activeTab === "projects" ? styles.activeTab : ""}`}
            onClick={() => setActiveTab("projects")}
          >
            프로젝트
          </button>
        </nav>

        {/* Dynamic Tab Content */}
        <div className={styles.tabContent}>
          {/* TAB 1: ABOUT */}
          {activeTab === "about" && (
            <div>
              <div className={styles.cardBox}>
                <div className={styles.cardBoxTitle}>핵심 지표</div>
                <div className={styles.statsRow}>
                  <div className={styles.statItem}>
                    <span className={`${styles.statVal} tabular-nums`}>3년+</span>
                    <span className={styles.statName}>개발 경력</span>
                  </div>
                  <div className={styles.statItem}>
                    <span className={`${styles.statVal} tabular-nums`}>18개</span>
                    <span className={styles.statName}>완료 프로젝트</span>
                  </div>
                  <div className={styles.statItem}>
                    <span className={`${styles.statVal} tabular-nums`}>99%</span>
                    <span className={styles.statName}>만족도</span>
                  </div>
                </div>
              </div>

              <div className={styles.cardBox}>
                <div className={styles.cardBoxTitle}>개발 철학</div>
                <p className={styles.bioParagraph}>
                  "복잡함은 줄이고 사용자에게 가장 직관적인 경험을 전해요. 끊임없는 개선으로 가치 있는 제품을 완성하고 있어요."
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: LINKS (TDS ListRow Pattern) */}
          {activeTab === "links" && (
            <div className={styles.listGroup}>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.listRow}
              >
                <div className={styles.listLeft}>
                  <div className={styles.iconBadge}>🐙</div>
                  <div className={styles.listText}>
                    <div className={styles.listTitle}>GitHub</div>
                    <div className={styles.listSub}>github.com/gildong</div>
                  </div>
                </div>
                <div className={styles.listRight}>
                  <span className={styles.actionBadge}>방문</span>
                  <span className={styles.chevron}>›</span>
                </div>
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.listRow}
              >
                <div className={styles.listLeft}>
                  <div className={styles.iconBadge}>💼</div>
                  <div className={styles.listText}>
                    <div className={styles.listTitle}>LinkedIn</div>
                    <div className={styles.listSub}>linkedin.com/in/gildong</div>
                  </div>
                </div>
                <div className={styles.listRight}>
                  <span className={styles.actionBadge}>방문</span>
                  <span className={styles.chevron}>›</span>
                </div>
              </a>

              <a
                href="https://velog.io"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.listRow}
              >
                <div className={styles.listLeft}>
                  <div className={styles.iconBadge}>📝</div>
                  <div className={styles.listText}>
                    <div className={styles.listTitle}>기술 블로그</div>
                    <div className={styles.listSub}>velog.io/@gildong_dev</div>
                  </div>
                </div>
                <div className={styles.listRight}>
                  <span className={styles.actionBadge}>읽기</span>
                  <span className={styles.chevron}>›</span>
                </div>
              </a>

              <div className={styles.listRow} onClick={handleCopyEmail}>
                <div className={styles.listLeft}>
                  <div className={styles.iconBadge}>✉️</div>
                  <div className={styles.listText}>
                    <div className={styles.listTitle}>이메일 보내기</div>
                    <div className={styles.listSub}>hong.gildong@example.com</div>
                  </div>
                </div>
                <div className={styles.listRight}>
                  <span className={styles.actionBadge}>복사</span>
                  <span className={styles.chevron}>›</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SKILLS */}
          {activeTab === "skills" && (
            <div>
              <div className={styles.cardBox}>
                <div className={styles.cardBoxTitle}>주요 기술 스택</div>
                <div className={styles.skillGrid}>
                  <span className={`${styles.chip} ${styles.chipBrand}`}>React 19</span>
                  <span className={`${styles.chip} ${styles.chipBrand}`}>Next.js 15</span>
                  <span className={styles.chip}>TypeScript</span>
                  <span className={styles.chip}>TDS (Toss Design)</span>
                  <span className={styles.chip}>Tailwind CSS</span>
                  <span className={styles.chip}>Node.js</span>
                  <span className={styles.chip}>Figma</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: PROJECTS */}
          {activeTab === "projects" && (
            <div className={styles.listGroup}>
              <div className={styles.listRow}>
                <div className={styles.listLeft}>
                  <div className={styles.iconBadge}>📊</div>
                  <div className={styles.listText}>
                    <div className={styles.listTitle}>오로라 대시보드</div>
                    <div className={styles.listSub}>실시간 데이터 분석 및 인터랙티브 차트 서비스</div>
                  </div>
                </div>
                <div className={styles.listRight}>
                  <span className={styles.actionBadge}>보기</span>
                  <span className={styles.chevron}>›</span>
                </div>
              </div>

              <div className={styles.listRow}>
                <div className={styles.listLeft}>
                  <div className={styles.iconBadge}>📱</div>
                  <div className={styles.listText}>
                    <div className={styles.listTitle}>LinkHy 모바일 플랫폼</div>
                    <div className={styles.listSub}>토스 디자인 시스템 기반 프로필 허브 엔진</div>
                  </div>
                </div>
                <div className={styles.listRight}>
                  <span className={styles.actionBadge}>코드</span>
                  <span className={styles.chevron}>›</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Primary Bottom Action Row */}
        <div className={styles.bottomActionArea}>
          <button className={styles.primaryCTA} onClick={() => setIsModalOpen(true)}>
            메시지 보내기
          </button>
          <button className={styles.secondaryCTA} onClick={handleShareLink}>
            공유
          </button>
        </div>

        {/* Footer Text */}
        <div className={styles.footerText}>
          © Viva Republica / Toss Design System Inspired
        </div>
      </main>

      {/* TDS Toast Notification */}
      {toastMessage && (
        <div className={styles.toast}>
          <div className={styles.toastCheck}>✓</div>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* TDS Bottom Sheet Modal */}
      {isModalOpen && (
        <div className={styles.modalOverlay} onClick={() => setIsModalOpen(false)}>
          <div className={styles.bottomSheet} onClick={(e) => e.stopPropagation()}>
            <div className={styles.sheetHeader}>
              <div className={styles.sheetTitle}>메시지 보내기</div>
              <button className={styles.sheetClose} onClick={() => setIsModalOpen(false)}>
                ✕
              </button>
            </div>
            <form onSubmit={handleContactSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div>
                <input
                  type="text"
                  required
                  placeholder="성함을 입력해주세요"
                  className={styles.inputField}
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                />
              </div>
              <div>
                <input
                  type="email"
                  required
                  placeholder="답장 받으실 이메일 주소를 입력해주세요"
                  className={styles.inputField}
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                />
              </div>
              <div>
                <textarea
                  required
                  placeholder="전달하실 메시지나 제안을 편하게 남겨주세요."
                  className={styles.textareaField}
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                />
              </div>
              <button type="submit" className={styles.primaryCTA} style={{ marginTop: "0.5rem" }}>
                보내기
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
