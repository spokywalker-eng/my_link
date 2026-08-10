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
          안녕하세요! 사용자 경험과 깨끗한 코드를 지향하는 웹 개발자입니다.
          문제를 정의하고 해결하는 과정을 즐깁니다.
        </p>

        <div className={styles.badgeContainer}>
          <span className={styles.badge}>💻 웹 개발자</span>
          <span className={styles.badge}>⚡ Next.js & React</span>
          <span className={styles.badge}>🚀 지속 가능한 성장</span>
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
