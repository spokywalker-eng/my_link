import Image from "next/image";
import ProfileActions from "./ProfileActions";
import styles from "./page.module.css";

const TAGS = [
  { icon: "💻", label: "바이브 코딩" },
  { icon: "🎓", label: "대학생" },
  { icon: "🚀", label: "성장 중" },
];

export default function Home() {
  return (
    <main className={styles.page}>
      <section className={styles.card} aria-labelledby="profile-name">
        <div className={styles.avatarContainer}>
          <div className={styles.avatarRing}>
            <Image
              src="/avatar.jpg"
              alt="수현 프로필 아바타"
              width={120}
              height={120}
              className={styles.avatarImage}
              priority
            />
          </div>
          <span
            className={styles.statusDot}
            title="온라인"
            aria-label="온라인"
          />
        </div>

        <h1 id="profile-name" className={styles.name}>
          수현
        </h1>

        <p className={styles.bio}>
          안녕하세요! 문제를 코드로 해결하고, 더 나은 경험을 만드는 개발자입니다.
        </p>

        <ul className={styles.tags} aria-label="관심사 및 소개 태그">
          {TAGS.map((tag) => (
            <li key={tag.label} className={styles.tag}>
              <span aria-hidden="true">{tag.icon}</span>
              <span>{tag.label}</span>
            </li>
          ))}
        </ul>

        <ProfileActions />
      </section>
    </main>
  );
}
