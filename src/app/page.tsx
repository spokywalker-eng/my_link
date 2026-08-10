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
    showToast("✨ 이메일 주소가 복사되었습니다!");
  };

  const handleShareLink = () => {
    if (navigator.share) {
      navigator.share({
        title: "홍길동 프로필",
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast("🔗 프로필 링크가 복사되었습니다!");
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsModalOpen(false);
    showToast("🚀 메시지가 전송되었습니다!");
    setContactName("");
    setContactEmail("");
    setContactMessage("");
  };

  return (
    <div className={styles.container} data-theme={currentTheme}>
      {/* Decorative Neobrutalism Stickers */}
      <div className={styles.shapeSticker1}>⚡ NEO-BRUTALISM</div>
      <div className={styles.shapeSticker2}>🔥 2026 EDITION</div>

      {/* Neobrutalism Theme Switcher */}
      <div className={styles.themeBar}>
        <span className={styles.themeLabel}>Theme</span>
        <button
          className={`${styles.themeDot} ${currentTheme === "default" ? styles.themeDotActive : ""}`}
          style={{ backgroundColor: "#fde047" }}
          onClick={() => setCurrentTheme("default")}
          title="Canary Yellow"
        />
        <button
          className={`${styles.themeDot} ${currentTheme === "pink" ? styles.themeDotActive : ""}`}
          style={{ backgroundColor: "#f472b6" }}
          onClick={() => setCurrentTheme("pink")}
          title="Neon Pink"
        />
        <button
          className={`${styles.themeDot} ${currentTheme === "green" ? styles.themeDotActive : ""}`}
          style={{ backgroundColor: "#4ade80" }}
          onClick={() => setCurrentTheme("green")}
          title="Mint Green"
        />
        <button
          className={`${styles.themeDot} ${currentTheme === "cyan" ? styles.themeDotActive : ""}`}
          style={{ backgroundColor: "#38bdf8" }}
          onClick={() => setCurrentTheme("cyan")}
          title="Sky Blue"
        />
        <button
          className={`${styles.themeDot} ${currentTheme === "purple" ? styles.themeDotActive : ""}`}
          style={{ backgroundColor: "#a78bfa" }}
          onClick={() => setCurrentTheme("purple")}
          title="Vivid Purple"
        />
      </div>

      {/* Main Pop Card */}
      <main className={styles.card}>
        {/* Header Profile Section */}
        <div className={styles.avatarSection}>
          <div className={styles.avatarWrapper}>
            <div className={styles.avatarBorder}>
              <Image
                className={styles.avatar}
                src="/avatar.jpg"
                alt="홍길동 프로필 이미지"
                width={128}
                height={128}
                priority
              />
            </div>
            <div className={styles.statusSticker} title="현재 프로젝트 작업 가능">
              <span className={styles.statusDot} />
              <span>AVAILABLE</span>
            </div>
          </div>

          <div className={styles.nameHeader}>
            <h1 className={styles.name}>홍길동</h1>
          </div>
          
          <div className={styles.badgeRole}>⚡ FRONTEND & UI DEVELOPER</div>
          
          <p className={styles.shortBio}>
            과감한 시각적 대비와 명확한 사용자 경험을 추구합니다. 코드로 생각을 현실화하는 과정을 즐깁니다!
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
                  <div className={styles.statLabel}>개발 경력</div>
                </div>
                <div className={styles.statCard}>
                  <div className={styles.statNumber}>18+</div>
                  <div className={styles.statLabel}>프로젝트</div>
                </div>
                <div className={styles.statCard}>
                  <div className={styles.statNumber}>100%</div>
                  <div className={styles.statLabel}>열정 지수</div>
                </div>
              </div>

              <div className={styles.highlightBox}>
                <div className={styles.highlightTitle}>
                  💡 NEO-CREDO
                </div>
                <div className={styles.highlightText}>
                  "지루하고 평범한 웹은 그만! 대담한 디자인과 빠른 성능으로 뇌리에 기억되는 경험을 만듭니다."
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
                  <div className={styles.linkTextContainer}>
                    <div className={styles.linkTitle}>GitHub</div>
                    <div className={styles.linkSub}>github.com/gildong</div>
                  </div>
                </div>
                <span className={styles.linkActionIcon}>방문 ↗</span>
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.linkCard}
              >
                <div className={styles.linkLeft}>
                  <div className={styles.linkIcon}>💼</div>
                  <div className={styles.linkTextContainer}>
                    <div className={styles.linkTitle}>LinkedIn</div>
                    <div className={styles.linkSub}>linkedin.com/in/gildong</div>
                  </div>
                </div>
                <span className={styles.linkActionIcon}>방문 ↗</span>
              </a>

              <a
                href="https://velog.io"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.linkCard}
              >
                <div className={styles.linkLeft}>
                  <div className={styles.linkIcon}>📝</div>
                  <div className={styles.linkTextContainer}>
                    <div className={styles.linkTitle}>Tech Blog</div>
                    <div className={styles.linkSub}>velog.io/@gildong_dev</div>
                  </div>
                </div>
                <span className={styles.linkActionIcon}>읽기 ↗</span>
              </a>

              <div className={styles.linkCard} onClick={handleCopyEmail}>
                <div className={styles.linkLeft}>
                  <div className={styles.linkIcon}>✉️</div>
                  <div className={styles.linkTextContainer}>
                    <div className={styles.linkTitle}>Direct Email</div>
                    <div className={styles.linkSub}>hong.gildong@example.com</div>
                  </div>
                </div>
                <span className={styles.linkActionIcon}>복사 📋</span>
              </div>
            </div>
          )}

          {/* TAB 3: SKILLS */}
          {activeTab === "skills" && (
            <div className={styles.skillContainer}>
              <div className={styles.skillCategory}>
                <div className={styles.categoryTitle}>Core Tech</div>
                <div className={styles.tagGrid}>
                  <span className={styles.skillTag}>React 19</span>
                  <span className={styles.skillTag}>Next.js 15</span>
                  <span className={styles.skillTag}>TypeScript</span>
                  <span className={styles.skillTag}>Tailwind CSS</span>
                </div>
              </div>

              <div className={styles.skillCategory}>
                <div className={styles.categoryTitle}>Styling & UI</div>
                <div className={styles.tagGrid}>
                  <span className={styles.skillTag}>Neobrutalism</span>
                  <span className={styles.skillTag}>Framer Motion</span>
                  <span className={styles.skillTag}>CSS Modules</span>
                  <span className={styles.skillTag}>Figma</span>
                </div>
              </div>

              <div className={styles.skillCategory}>
                <div className={styles.categoryTitle}>Tools</div>
                <div className={styles.tagGrid}>
                  <span className={styles.skillTag}>Node.js</span>
                  <span className={styles.skillTag}>Git</span>
                  <span className={styles.skillTag}>Vercel</span>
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
                  <span className={styles.projectBadge}>LIVE</span>
                </div>
                <p className={styles.projectDesc}>
                  실시간 인터랙티브 데이터 분석 및 커스텀 차트 대시보드 웹 서비스.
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
                    GO ↗
                  </a>
                </div>
              </div>

              <div className={styles.projectCard}>
                <div className={styles.projectHeader}>
                  <div className={styles.projectTitle}>LinkHy Neobrutalism</div>
                  <span className={styles.projectBadge}>NEW</span>
                </div>
                <p className={styles.projectDesc}>
                  팝 컬러와 하드 쉐도우로 꾸며진 2026 트렌디 모바일 프로필 플랫폼.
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
                    CODE ↗
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Primary Action Buttons */}
        <div className={styles.actions}>
          <button className={styles.primaryButton} onClick={() => setIsModalOpen(true)}>
            <span>✉️ 메시지 보내기</span>
          </button>
          <button className={styles.secondaryButton} onClick={handleShareLink}>
            <span>🔗 공유</span>
          </button>
        </div>
      </main>

      {/* Footer Text */}
      <div className={styles.footerText}>
        © 2026 HONG GILDONG. NEOBRUTALISM EDITION.
      </div>

      {/* Toast Notification Sticker */}
      {toastMessage && (
        <div className={styles.toast}>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Contact Modal */}
      {isModalOpen && (
        <div className={styles.modalOverlay} onClick={() => setIsModalOpen(false)}>
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalTitle}>✉️ 메시지 작성</div>
            <button className={styles.modalClose} onClick={() => setIsModalOpen(false)}>
              ✕
            </button>
            <form onSubmit={handleContactSubmit}>
              <div className={styles.inputGroup} style={{ marginBottom: "1rem" }}>
                <label className={styles.inputLabel}>이름</label>
                <input
                  type="text"
                  required
                  placeholder="성함을 입력하세요"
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
                  placeholder="답장받을 이메일을 입력하세요"
                  className={styles.inputField}
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                />
              </div>
              <div className={styles.inputGroup} style={{ marginBottom: "1.25rem" }}>
                <label className={styles.inputLabel}>내용</label>
                <textarea
                  required
                  placeholder="보내실 메시지를 자유롭게 남겨주세요."
                  className={styles.textareaField}
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                />
              </div>
              <button type="submit" className={styles.submitBtn}>
                전송하기 🚀
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
