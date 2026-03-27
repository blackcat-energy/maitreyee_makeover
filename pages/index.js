import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Portfolio from '../components/Portfolio';
import Connect from '../components/Connect';
import Footer from '../components/Footer';

export default function Home({ looks }) {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio looks={looks} />
        <Connect />
      </main>
      <Footer />
    </>
  );
}

export async function getStaticProps() {
  // Fetch looks from Cloudinary at build time
  // Falls back to empty array if not configured
  let looks = [];

  try {
    const cloudinary = (await import('cloudinary')).v2;
    cloudinary.config({
      cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
      api_key:    process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });

    // Fetch all resources in the "seema-beauty" folder
    const result = await cloudinary.api.resources({
      type: 'upload',
      prefix: 'seema-beauty/',
      max_results: 200,
      tags: true,
    });

    // Group by look (folder path: seema-beauty/makeup/look-name/image.jpg)
    const looksMap = {};

    for (const resource of result.resources) {
      // Path: seema-beauty/{category}/{look-id}/{filename}
      const parts = resource.public_id.split('/');
      if (parts.length < 3) continue;

      const category = parts[1]; // makeup or hairdo
      const lookId   = parts[2]; // slugified look name

      if (!looksMap[lookId]) {
        // Reconstruct title from slug
        const title = lookId.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
        looksMap[lookId] = {
          _id: lookId,
          title,
          category,
          date: resource.created_at
            ? new Date(resource.created_at).toLocaleString('en-IN', { month: 'long', year: 'numeric' })
            : '',
          images: [],
        };
      }

      looksMap[lookId].images.push(resource.secure_url);
    }

    looks = Object.values(looksMap).sort((a, b) =>
      new Date(b.date) - new Date(a.date)
    );
  } catch (err) {
    // Cloudinary not configured — demo mode
    console.log('Cloudinary not configured, using demo looks.');
  }

  return {
    props: { looks },
    revalidate: 60, // ISR: rebuild every 60s
  };
}
