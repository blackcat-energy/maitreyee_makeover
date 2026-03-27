import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const result = await cloudinary.api.resources({
      type: 'upload',
      prefix: 'seema-beauty/',
      max_results: 200,
      tags: true,
    });

    const looksMap = {};

    for (const resource of result.resources) {
      const parts = resource.public_id.split('/');
      if (parts.length < 3) continue;

      const category = parts[1];
      const lookId   = parts[2];

      if (!looksMap[lookId]) {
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

    const looks = Object.values(looksMap).sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    );

    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate');
    return res.status(200).json({ looks });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
