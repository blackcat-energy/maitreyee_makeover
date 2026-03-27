import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export default async function handler(req, res) {
  if (req.method !== 'DELETE') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { lookId } = req.body;
  if (!lookId) {
    return res.status(400).json({ error: 'lookId is required' });
  }

  try {
    // Delete all resources under seema-beauty/*/*/{lookId}/
    // We search by prefix across both categories
    for (const cat of ['makeup', 'hairdo']) {
      const prefix = `seema-beauty/${cat}/${lookId}`;
      const result = await cloudinary.api.resources({
        type: 'upload',
        prefix,
        max_results: 100,
      });

      const publicIds = result.resources.map((r) => r.public_id);
      if (publicIds.length > 0) {
        await cloudinary.api.delete_resources(publicIds);
        // Also remove the empty folder
        await cloudinary.api.delete_folder(prefix).catch(() => {});
      }
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Delete error:', err);
    return res.status(500).json({ error: 'Delete failed: ' + err.message });
  }
}
