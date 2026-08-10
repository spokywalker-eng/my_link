import Image from "next/image";
import styles from "./page.module.css";

export default function ProfilePage() {
  return (
    <div className={styles.container}>
      <div className={styles.backgroundGlow1} />
      <div className={styles.backgroundGlow2} />

      <main className={styles.card}>
        <div className={styles.avatarWrapper}>
          <Image
            className={styles.avatar}
            src="/avatar.jpg"
            alt="홍길동 프로필 이미지"
            width={122}
            height={122}
            priority
          />
          <div className={styles.statusDot} title="배움 진행 중" />
        </div>

        <h1 className={styles.name}>홍길동</h1>

        <p className={styles.bio}>
          안녕하세요! 바이브 코딩을 배우고 있는 대학생입니다.
        </p>

        <div className={styles.badgeContainer}>
          <span className={styles.badge}>💻 바이브 코딩</span>
          <span className={styles.badge}>🎓 대학생</span>
          <span className={styles.badge}>🚀 성장 중</span>
        </div>

        <div className={styles.actions}>
          <button className={styles.primaryButton}>
            <span>✉️ 연락하기</span>
          </button>
          <button className={styles.secondaryButton}>
            <span>🔗 링크</span>
          </button>
        </div>
      </main>
    </div>
  );
}
