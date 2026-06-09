import Head from 'next/head';
import * as React from 'react';

import styles from './DissolutionNotice.module.css';

const title = '해산 및 채권신고 공고';
const description =
  '주식회사 닷넥스트는 2026년 6월 10일 주주전원서면결의에서 해산을 결의하였으므로 채권신고를 공고합니다.';

export const DissolutionNotice: React.FC = () => {
  return (
    <>
      <Head>
        <meta charSet="utf-8" />
        <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
        <meta name="robots" content="index,follow" />
        <meta name="description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Dot Next Inc." />
        <meta property="og:title" content={`${title} | Dot Next Inc.`} />
        <meta property="og:description" content={description} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={`${title} | Dot Next Inc.`} />
        <meta name="twitter:description" content={description} />
        <title>{title} | Dot Next Inc.</title>
      </Head>

      <main className={styles.page}>
        <article className={styles.document} aria-labelledby="dissolution-notice-title">
          <h1 id="dissolution-notice-title" className={styles.title}>
            {title}
          </h1>

          <p className={styles.body}>
            당사는 2026년 6월 10일 주주전원서면결의에서 해산을 결의하였으므로, 당사에 대하여 채권이
            있으신 분은 이 공고게재 익일부터 2개월 이내에 그 채권액을 당사에 신고하여 주시기
            바랍니다. 만약 이 기간내에 신고가 없으면 청산에서 제외됨을 공고합니다.
          </p>

          <section className={styles.meta} aria-label="공고인 정보">
            <p className={styles.date}>2026년 6월 10일</p>
            <p className={styles.company}>주식회사 닷넥스트</p>
            <p className={styles.address}>서울특별시 관악구 봉천로 408-1, 3층-제이63호</p>
            <p className={styles.liquidator}>청산인 구근우</p>
          </section>
        </article>
      </main>
    </>
  );
};
