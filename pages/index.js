import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>Hi everyone! Welcome to my personal blog! I’m someone who enjoys spending my free time playing games and attending car meets, where I can appreciate different cars and connect with fellow car enthusiasts. When it comes to music, I have a soft spot for classic love songs because I enjoy their timeless melodies and meaningful lyrics. My favorite food is sinigang, especially because of its delicious and comforting sour flavor.

Looking ahead, I see myself five years from now as a Cybersecurity Specialist and Networking Specialist, with strong technical skills and experience in protecting systems, networks, and data from cyber threats. I’m excited to continue learning, improving my skills, and building a successful career in the IT industry.
</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}