import Link from "next/link";
import { currentUser } from "@/src/lib/auth/user";
import { LogoutButton } from "@/app/components/logout-button";
import s from "./home.module.css";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "WritePilot | ITとAIを無料で学ぶ",
  description:
    "HSICの学習プラットフォーム。日本語・英語・台湾華語の動画でITや生成AIの基礎を学び、自分のペースで復習できます。",
};

const lessons = [
  [
    "日本語",
    "コンピュータとは？",
    "コンピュータが動く仕組みを、ゼロから学びます。",
    "ja",
  ],
  [
    "英語",
    "What Is Generative AI?",
    "生成AIの基本を、英語の入門動画で学びます。",
    "en",
  ],
  [
    "台湾華語",
    "什麼是電腦？",
    "台湾華語で、コンピュータの仕組みを学びます。",
    "zh-TW",
  ],
];

function Mark() {
  return (
    <span className={s.brand}>
      <svg width="35" height="34" viewBox="0 0 40 38" aria-hidden="true">
        <path fill="#1674ea" d="M1 14 39 1 24 36 15 23Z" />
        <path fill="#15468f" d="M15 23 39 1 11 20 9 32Z" />
        <path fill="white" d="M11 20 39 1 15 23Z" />
      </svg>
      WritePilot
    </span>
  );
}

export default async function Home() {
  const user = await currentUser();
  return (
    <div className={s.home}>
      <header className={s.bar}>
        <Mark />
        <nav aria-label="サイト内">
          <a href="#lessons">無料講座</a>
          <a href="#about">学び方</a>
          <a href="#business">法人研修</a>
        </nav>
        <div className={s.auth}>
          {user ? (
            <>
              <Link href="/dashboard">マイページ</Link>
              <LogoutButton />
            </>
          ) : (
            <>
              <Link href="/login">ログイン</Link>
              <Link className={s.primary} href="/signup">
                新規登録
              </Link>
            </>
          )}
        </div>
      </header>
      <main>
        <section className={s.sky}>
          <div className={s.wrap}>
            <p className={s.label}>HSIC EDUCATION</p>
            <h1>
              自分のペースで、
              <br />
              <span>ITとAI</span>を学ぼう。
            </h1>
            <p className={s.lead}>
              はじめてのパソコンから、生成AIの基礎まで。
              <br />
              個人向けの講座は原則無料。広告もありません。
            </p>
            <div className={s.actions}>
              <a className={s.primary} href="#lessons">
                無料講座を見る <span aria-hidden="true">↓</span>
              </a>
              <a href="#business">
                法人研修について <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>
        <section id="lessons" className={s.wrap}>
          <p className={s.label}>LESSONS</p>
          <h2>無料講座</h2>
          <p>
            {user
              ? "教材一覧から、見たい動画を選んでください。"
              : "視聴には無料の会員登録とログインが必要です。"}
          </p>
          <div className={s.grid}>
            {lessons.map(([language, title, description, lang]) => (
              <article key={lang}>
                <div className={s.art}>
                  <svg
                    viewBox="0 0 160 104"
                    width="152"
                    height="100"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="80"
                      cy="52"
                      r="49"
                      fill="white"
                      opacity=".55"
                      stroke="none"
                    />
                    <path d="M15 57v10m-5-5h10m118-35v14m-7-7h14" />
                    {lang === "ja" ? (
                      <>
                        <rect
                          x="35"
                          y="20"
                          width="90"
                          height="60"
                          rx="6"
                          fill="white"
                        />
                        <path d="M36 67h88M74 81l-2 9h16l-2-9m-24 9h36M62 36l-9 8 9 8m36-16 9 8-9 8m-14-21-8 26" />
                      </>
                    ) : lang === "en" ? (
                      <>
                        <path
                          fill="white"
                          d="M74 12Q78 48 112 52Q78 56 74 91Q70 56 36 52Q70 48 74 12Z"
                        />
                        <path d="M111 10Q112 25 126 26Q112 27 111 42Q110 27 96 26Q110 25 111 10ZM110 67v18m-9-9h18" />
                      </>
                    ) : (
                      <>
                        <path
                          fill="white"
                          d="M37 32Q37 21 48 21H115Q126 21 126 32V65Q126 76 115 76H77L55 90V76H48Q37 76 37 65Z"
                        />
                        <circle cx="81" cy="48" r="20" />
                        <ellipse cx="81" cy="48" rx="9" ry="20" />
                        <path d="M61 48h40" />
                      </>
                    )}
                  </svg>
                  <small>{language}</small>
                </div>
                <div className={s.copy}>
                  <h3 lang={lang}>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
          <div className={s.actions}>
            <Link className={s.primary} href={user ? "/videos" : "/signup"}>
              {user ? "動画教材を開く" : "無料で登録する"} →
            </Link>
            {!user && <Link href="/login">ログインして学ぶ →</Link>}
          </div>
          <p className={s.next}>
            生成AIパスポート・G検定・AWS認定の対策講座も準備中です。
          </p>
        </section>
        <section id="about" className={s.about}>
          <div className={s.wrap}>
            <p className={s.label}>HOW TO LEARN</p>
            <h2>見て、試して、振り返る。</h2>
            <p>
              HSICは、経済的な事情や言葉の違いにかかわらず、誰もが学び続けられる環境を目指しています。
            </p>
            <ol className={s.grid}>
              <li>
                <h3>動画で学ぶ</h3>
                気になるテーマを選び、難しいところは何度でも見返せます。
              </li>
              <li>
                <h3>理解度を確かめる</h3>
                テスト付きの教材では、解答後に間違えた問題の解説を読めます。
              </li>
              <li>
                <h3>苦手を復習する</h3>
                学習履歴と分野別の結果をもとに、次に復習する内容を確認できます。
              </li>
            </ol>
          </div>
        </section>
        <section id="business" className={s.wrap}>
          <p className={s.label}>FOR ORGANIZATIONS</p>
          <h2>法人研修のご案内</h2>
          <p>
            企業・教育機関・福祉施設向けに、ITの基礎や業務での生成AI活用を学べる研修を準備しています。
            <br />
            研修内容とお申し込み方法は、受付開始時にこちらでご案内します。
          </p>
          <a className={s.back} href="#lessons">
            無料講座に戻る ↑
          </a>
        </section>
      </main>
      <footer>
        <div className={s.bar}>
          <Mark />
          <small>HSIC EDUCATION</small>
        </div>
      </footer>
    </div>
  );
}
