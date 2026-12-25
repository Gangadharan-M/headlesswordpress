import { fetchWordPressCategories } from '../../lib/wordpress';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const categories = await fetchWordPressCategories();
    return res.status(200).json(categories);
  } catch (error) {
    console.error('Unable to fetch WordPress categories:', error);
    return res.status(502).json({ error: 'Unable to fetch WordPress categories' });
  }
}
