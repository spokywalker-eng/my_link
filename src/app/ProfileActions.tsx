"use client";

import { useEffect, useState } from "react";
import styles from "./page.module.css";

export default function ProfileActions() {
  const [notice, setNotice] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => {
      setNotice(null);
      setCopied(false);
    }, 2600);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const handleContact = () => {
    setCopied(false);
    setNotice("연락처를 아직 연결하지 않았어요. 곧 추가할 예정입니다!");
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setNotice("프로필 링크가 복사되었습니다!");
    } catch {
      setCopied(false);
      setNotice("링크 복사에 실패했어요. 주소창에서 직접 복사해 주세요.");
    }
  };

  return (
    <div className={styles.actionsWrapper}>
      <div className={styles.actions}>
        <button
          type="button"
          className={styles.primaryButton}
          onClick={handleContact}
        >
          <svg
            className={styles.buttonIcon}
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M4 6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H4Zm16 2.2-7.4 4.93a1 1 0 0 1-1.11 0L4 8.2V8h16v.2Z" />
          </svg>
          <span>연락하기</span>
        </button>

        <button
          type="button"
          className={styles.secondaryButton}
          onClick={handleCopyLink}
        >
          <svg
            className={styles.buttonIcon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
          </svg>
          <span>{copied ? "복사됨" : "링크"}</span>
        </button>
      </div>

      <p
        className={`${styles.notice} ${notice ? styles.noticeVisible : ""}`}
        role="status"
        aria-live="polite"
      >
        {notice ?? "\u00A0"}
      </p>
    </div>
  );
}
