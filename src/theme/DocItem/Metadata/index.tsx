import React, {type ReactNode} from 'react';
import Head from '@docusaurus/Head';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import Metadata from '@theme-original/DocItem/Metadata';

export default function DocItemMetadata(): ReactNode {
  const {metadata, frontMatter} = useDoc();
  if (!frontMatter.image?.startsWith('/img/share/')) return <Metadata />;
  const alt = `${metadata.title} over a pixel globe and the Main's World skyline`;
  return (
    <>
      <Metadata />
      <Head>
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={alt} />
        <meta name="twitter:image:alt" content={alt} />
      </Head>
    </>
  );
}
