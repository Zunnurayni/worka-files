import dynamic from 'next/dynamic';
import Head from 'next/head';

// Load the file from the repo root. The original component uses browser APIs,
// so disable SSR to avoid server-render issues.
const WorkaLanding = dynamic(() => import('../WorkaLanding'), { ssr: false });

export default function Home() {
  return (
    <>
      <Head>
        <title>Worka — Home</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <WorkaLanding />
    </>
  );
}
