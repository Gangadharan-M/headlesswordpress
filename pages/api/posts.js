import {
  fetchWordPressCategories,
  fetchWordPressMedia,
  fetchWordPressPostsResponse,
} from '../../lib/wordpress';

function getQueryValue(value) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const page = Math.max(1, Number.parseInt(getQueryValue(req.query.page), 10) || 1);
    const perPage = Math.min(
      100,
      Math.max(1, Number.parseInt(getQueryValue(req.query.per_page), 10) || 10)
    );
    const search = getQueryValue(req.query.search)?.trim() || '';
    const categoryFilter = getQueryValue(req.query.categories)?.trim() || '';
    const response = await fetchWordPressPostsResponse({
      page,
      perPage,
      search,
      categories: categoryFilter,
      context: 'view',
      fields: 'id,date,slug,title,excerpt,categories,featured_media',
    });
    const [posts, allCategories, allMedia] = await Promise.all([
      response.json(),
      fetchWordPressCategories(),
      fetchWordPressMedia(),
    ]);

    posts.forEach((post) => {
      const postCategories = allCategories.filter((category) =>
        (post.categories || []).includes(category.id)
      );

      post._embedded = {
        ...(post._embedded || {}),
        'wp:term': [{ value: postCategories }, { value: [] }],
        'wp:featuredmedia': [
          allMedia.find((media) => media.id === post.featured_media),
        ].filter(Boolean),
      };
    });

    return res.status(200).json({
      posts,
      total: Number(response.headers.get('X-WP-Total')) || posts.length,
      totalPages:
        Number(response.headers.get('X-WP-TotalPages')) ||
        (posts.length > 0 ? 1 : 0),
    });
  } catch (error) {
    console.error('Unable to fetch WordPress posts:', error);
    return res.status(502).json({ error: 'Unable to fetch WordPress posts' });
  }
}
