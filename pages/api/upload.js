import { v2 as cloudinary } from 'cloudinary';
import multiparty from 'multiparty';
import fs from 'fs';

export const config = {
  api: { bodyParser: false },
};

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Helper: slugify look name
const slugify = (str) =>
  str.toLowerCase().trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const form = new multiparty.Form();

  const { fields, files } = await new Promise((resolve, reject) => {
    form.parse(req, (err, fields, files) => {
      if (err) reject(err);
      else resolve({ fields, files });
    });
  });

  const lookName  = fields.lookName?.[0];
  const category  = fields.category?.[0] || 'makeup';
  const imageFiles = files.images || [];

  if (!lookName || imageFiles.length === 0) {
    return res.status(400).json({ error: 'Look name and at least one image are required.' });
  }

  const lookSlug = slugify(lookName);
  // Folder structure: seema-beauty/{category}/{look-slug}
  const folder = `seema-beauty/${category}/${lookSlug}`;

  try {
    const uploadedUrls = [];

    for (const file of imageFiles) {
      const result = await cloudinary.uploader.upload(file.path, {
        folder,
        resource_type: 'image',
        quality: 'auto:good',
        fetch_format: 'auto',
      });
      uploadedUrls.push(result.secure_url);

      // Clean up temp file
      fs.unlinkSync(file.path);
    }

    const look = {
      _id:      lookSlug,
      title:    lookName,
      category,
      date:     new Date().toLocaleString('en-IN', { month: 'long', year: 'numeric' }),
      images:   uploadedUrls,
    };

    return res.status(200).json({ look });
  } catch (err) {
    console.error('Upload error:', err);
    return res.status(500).json({ error: 'Upload failed: ' + err.message });
  }
}
