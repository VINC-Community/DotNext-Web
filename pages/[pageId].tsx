import * as React from 'react';

import { DissolutionNotice } from 'components';

export const getStaticProps = async () => {
  return { props: {}, revalidate: 60 };
};

export async function getStaticPaths() {
  return {
    paths: [],
    fallback: 'blocking',
  };
}

export default function NoticeDynamicPage() {
  return <DissolutionNotice />;
}
