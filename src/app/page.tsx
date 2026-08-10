"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./page.module.css";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<"about" | "links" | "skills" | "projects">("about");
  const [currentTheme, setCurrentTheme] = useState<string>("default");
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
    showToast("✨ 이메일 주소가 클립보드에 복사되었습니다!");
  };

  const handleShareLink = () => {
    if (navigator.share) {
      navigator.share({
        title: "홍길동 프로필",
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast("🔗 프로필 링크가 클립보드에 복사되었습니다!");
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsModalOpen(false);
    showToast("🚀 메시지가 성공적으로 전달되었습니다! 곧 답변드릴게요.");
    setContactName("");
    setContactEmail("");
    setContactMessage("");
  };

  return (
    <div className={styles.container} data-theme={currentTheme}>
      {/* Background Aurora Effects */}
      <div className={styles.auroraBg1} />
      <div className={styles.auroraBg2} />
      <div className={styles.auroraBg3} />

      {/* Theme Color Picker */}
      <div className={styles.themeBar}>
        <span className={styles.themeLabel}>Theme</span>
        <button
          className={`${styles.themeDot} ${currentTheme === "default" ? styles.themeDotActive : ""}`}
          style={{ background: "linear-gradient(135deg, #818cf8, #c084fc)" }}
          onClick={() => setCurrentTheme("default")}
          title="Indigo Purple"
        />
        <button
          className={`${styles.themeDot} ${currentTheme === "emerald" ? styles.themeDotActive : ""}`}
          style={{ background: "linear-gradient(135deg, #34d399, #3b82f6)" }}
          onClick={() => setCurrentTheme("emerald")}
          title="Emerald Cyan"
        />
        <button
          className={`${styles.themeDot} ${currentTheme === "amber" ? styles.themeDotActive : ""}`}
          style={{ background: "linear-gradient(135deg, #fbbf24, #f43f5e)" }}
          onClick={() => setCurrentTheme("amber")}
          title="Amber Sunset"
        />
        <button
          className={`${styles.themeDot} ${currentTheme === "cyan" ? styles.themeDotActive : ""}`}
          style={{ background: "linear-gradient(135deg, #38bdf8, #818cf8)" }}
          onClick={() => setCurrentTheme("cyan")}
          title="Cyan Sky"
        />
      </div>

      {/* Main Glass Card */}
      <main className={styles.card}>
        {/* Header Profile Section */}
        <div className={styles.avatarSection}>
          <div className={styles.avatarWrapper}>
            <div className={styles.avatarRing} />
            <div className={styles.avatarInner}>
              <Image
                className={styles.avatar}
                src="/avatar.jpg"
                alt="홍길동 프로필 이미지"
                width={124}
                height={124}
                priority
              />
            </div>
            <div className={styles.statusBadge} title="현재 새로운 프로젝트 작업 중">
              <span className={styles.statusDot} />
              <span>Available</span>
            </div>
          </div>

          <h1 className={styles.name}>홍길동</h1>
          <div className={styles.roleTitle}>Frontend & UI/UX Developer</div>
          <p className={styles.shortBio}>
            사용자 중심의 가치를 만드는 정교한 디자인과 확장성 있는 기술 구축에 매료되어 있습니다.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className={styles.navTabs}>
          <button
            className={`${styles.tabBtn} ${activeTab === "about" ? styles.activeTab : ""}`}
            onClick={() => setActiveTab("about")}
          >
            <span>👤 소개</span>
          </button>
          <button
            className={`${styles.tabBtn} ${activeTab === "links" ? styles.activeTab : ""}`}
            onClick={() => setActiveTab("links")}
          >
            <span>🔗 링크</span>
          </button>
          <button
            className={`${styles.tabBtn} ${activeTab === "skills" ? styles.activeTab : ""}`}
            onClick={() => setActiveTab("skills")}
          >
            <span>⚡ 기술</span>
          </button>
          <button
            className={`${styles.tabBtn} ${activeTab === "projects" ? styles.activeTab : ""}`}
            onClick={() => setActiveTab("projects")}
          >
            <span>💻 프로젝트</span>
          </button>
        </div>

        {/* Dynamic Tab Content */}
        <div className={styles.tabContent}>
          {/* TAB 1: ABOUT */}
          {activeTab === "about" && (
            <div>
              <div className={styles.statsGrid}>
                <div className={styles.statCard}>
                  <div className={styles.statNumber}>3+</div>
                  <div className={styles.statLabel}>개발 경력(년)</div>
                </div>
                <div className={styles.statCard}>
                  <div className={styles.statNumber}>18+</div>
                  <div className={styles.statLabel}>완료 프로젝트</div>
                </div>
                <div className={styles.statCard}>
                  <div className={styles.statNumber}>99.8%</div>
                  <div className={styles.statLabel}>코드 커버리지</div>
                </div>
              </div>

              <div className={styles.highlightBox}>
                <div className={styles.highlightTitle}>
                  💡 핵심 철학
                </div>
                <div className={styles.highlightText}>
                  "단순한 코드가 아닌, 사람들의 비즈니스와 일상에 긍정적인 가치를 전하는 유려한 몰입형 인터페이스를 디자인합니다."
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: LINKS */}
          {activeTab === "links" && (
            <div className={styles.linkList}>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.linkCard}
              >
                <div className={styles.linkLeft}>
                  <div className={styles.linkIcon}>🐙</div>
                  <div>
                    <div className={styles.linkTitle}>GitHub</div>
                    <div className={styles.linkSub}>github.com/gildong</div>
                  </div>
                </div>
                <span className={styles.linkActionIcon}>↗</span>
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.linkCard}
              >
                <div className={styles.linkLeft}>
                  <div className={styles.linkIcon}>💼</div>
                  <div>
                    <div className={styles.linkTitle}>LinkedIn</div>
                    <div className={styles.linkSub}>linkedin.com/in/gildong</div>
                  </div>
                </div>
                <span className={styles.linkActionIcon}>↗</span>
              </a>

              <a
                href="https://velog.io"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.linkCard}
              >
                <div className={styles.linkLeft}>
                  <div className={styles.linkIcon}>📝</div>
                  <div>
                    <div className={styles.linkTitle}>Tech Blog</div>
                    <div className={styles.linkSub}>velog.io/@gildong_dev</div>
                  </div>
                </div>
                <span className={styles.linkActionIcon}>↗</span>
              </a>

              <div className={styles.linkCard} onClick={handleCopyEmail}>
                <div className={styles.linkLeft}>
                  <div className={styles.linkIcon}>✉️</div>
                  <div>
                    <div className={styles.linkTitle}>Direct Email</div>
                    <div className={styles.linkSub}>hong.gildong@example.com</div>
                  </div>
                </div>
                <span className={styles.linkActionIcon}>📋 복사</span>
              </div>
            </div>
          )}

          {/* TAB 3: SKILLS */}
          {activeTab === "skills" && (
            <div className={styles.skillContainer}>
              <div className={styles.skillCategory}>
                <div className={styles.categoryTitle}>Frontend Architecture</div>
                <div className={styles.tagGrid}>
                  <span className={styles.skillTag}>React 19</span>
                  <span className={styles.skillTag}>Next.js 15</span>
                  <span className={styles.skillTag}>TypeScript</span>
                  <span className={styles.skillTag}>Tailwind CSS</span>
                  <span className={styles.skillTag}>Zustand</span>
                </div>
              </div>

              <div className={styles.skillCategory}>
                <div className={styles.categoryTitle}>UI & Design Engineering</div>
                <div className={styles.tagGrid}>
                  <span className={styles.skillTag}>Framer Motion</span>
                  <span className={styles.skillTag}>CSS Modules</span>
                  <span className={styles.skillTag}>Figma</span>
                  <span className={styles.skillTag}>Design System</span>
                </div>
              </div>

              <div className={styles.skillCategory}>
                <div className={styles.categoryTitle}>Tooling & Backend</div>
                <div className={styles.tagGrid}>
                  <span className={styles.skillTag}>Node.js</span>
                  <span className={styles.skillTag}>Git / GitHub</span>
                  <span className={styles.skillTag}>Vercel</span>
                  <span className={styles.skillTag}>GraphQL</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: PROJECTS */}
          {activeTab === "projects" && (
            <div className={styles.projectList}>
              <div className={styles.projectCard}>
                <div className={styles.projectHeader}>
                  <div className={styles.projectTitle}>Aurora Dashboard</div>
                  <span className={styles.projectBadge}>Live Service</span>
                </div>
                <p className={styles.projectDesc}>
                  실시간 오로라 데이터 분석 및 커스텀 차트 인터랙티브 대시보드 웹 플랫폼.
                </p>
                <div className={styles.projectFooter}>
                  <div className={styles.projectTags}>
                    <span className={styles.miniTag}>Next.js</span>
                    <span className={styles.miniTag}>Recharts</span>
                  </div>
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.projectLinkBtn}
                  >
                    보기 ↗
                  </a>
                </div>
              </div>

              <div className={styles.projectCard}>
                <div className={styles.projectHeader}>
                  <div className={styles.projectTitle}>LinkHy Portfolio Engine</div>
                  <span className={styles.projectBadge}>Open Source</span>
                </div>
                <p className={styles.projectDesc}>
                  개발자와 크리에이터를 위한 글래스모피즘 기반 스마트 올인원 모바일 링크 플랫폼.
                </p>
                <div className={styles.projectFooter}>
                  <div className={styles.projectTags}>
                    <span className={styles.miniTag}>React</span>
                    <span className={styles.miniTag}>TypeScript</span>
                  </div>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.projectLinkBtn}
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Primary Action Row */}
        <div className={styles.actions}>
          <button className={styles.primaryButton} onClick={() => setIsModalOpen(true)}>
            <span>✉️ 메시지 보내기</span>
          </button>
          <button className={styles.secondaryButton} onClick={handleShareLink}>
            <span>🔗 공유</span>
          </button>
        </div>
      </main>

      {/* Footer text */}
      <div className={styles.footerText}>
        © 2026 Hong Gildong. Built with Next.js & Pure CSS.
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className={styles.toast}>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Contact Modal */}
      {isModalOpen && (
        <div className={styles.modalOverlay} onClick={() => setIsModalOpen(false)}>
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalTitle}>메시지 전송</div>
            <button className={styles.modalClose} onClick={() => setIsModalOpen(false)}>
              ✕
            </button>
            <form onSubmit={handleContactSubmit}>
              <div className={styles.inputGroup} style={{ marginBottom: "1rem" }}>
                <label className={styles.inputLabel}>이름</label>
                <input
                  type="text"
                  required
                  placeholder="성함을 입력해주세요"
                  className={styles.inputField}
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                />
              </div>
              <div className={styles.inputGroup} style={{ marginBottom: "1rem" }}>
                <label className={styles.inputLabel}>이메일 주소</label>
                <input
                  type="email"
                  required
                  placeholder="답장 받으실 이메일을 입력해주세요"
                  className={styles.inputField}
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                />
              </div>
              <div className={styles.inputGroup} style={{ marginBottom: "1.25rem" }}>
                <label className={styles.inputLabel}>메시지 내용</label>
                <textarea
                  required
                  placeholder="전달하실 내용이나 제안을 편하게 남겨주세요."
                  className={styles.textareaField}
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                />
              </div>
              <button type="submit" className={styles.submitBtn}>
                보내기 🚀
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
