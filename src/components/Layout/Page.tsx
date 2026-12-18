import {NextPage} from 'next';
import Head from 'next/head';
import {memo, PropsWithChildren} from 'react';

import {HomepageMeta} from '../../data/dataDef';
import siteConfig from '../../site.json';

const Page: NextPage<PropsWithChildren<HomepageMeta>> = memo(({children, title, description}) => {
  const {site} = siteConfig;
  const image = site + 'social-card.jpg';
  const alt = 'Scott Harvey, Senior Software Engineer in Washington, DC, against a Metro station backdrop.';

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta content={description} name="description" />

        {/* several domains list the same content, make sure google knows we mean this one. */}
        <link href={site} key="canonical" rel="canonical" />

        <link href="/favicon.ico" rel="icon" sizes="32x32" />
        <link href="/apple-touch-icon.png" rel="apple-touch-icon" sizes="180x180" />
        <meta content="#171717" name="theme-color" />
        <link href="/site.webmanifest" rel="manifest" />

        {/* Open Graph : https://ogp.me/ */}
        <meta content={title} property="og:title" />
        <meta content={description} property="og:description" />
        <meta content={site} property="og:url" />

        <meta content="website" property="og:type" />
        <meta content={image} property="og:image" />
        <meta content="2400" property="og:image:width" />
        <meta content="1260" property="og:image:height" />
        <meta content={alt} property="og:image:alt" />

        {/* Twitter: https://developer.twitter.com/en/docs/twitter-for-websites/cards/overview/markup */}
        <meta content="summary_large_image" name="twitter:card" />
        <meta content={image} name="twitter:image" />
        <meta content={alt} name="twitter:image:alt" />
        <meta content={title} name="twitter:title" />
        <meta content={description} name="twitter:description" />
      </Head>
      {children}
    </>
  );
});

Page.displayName = 'Page';
export default Page;
