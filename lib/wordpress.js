export function getWordPressApiUrl() {
  const apiUrl = process.env.WP_API_URL;

  if (!apiUrl) {
    throw new Error('WP_API_URL is not configured');
  }

  return apiUrl.replace(/\/+$/, '');
}

export async function fetchWordPressPostsResponse(options = {}) {
  const settings =
    typeof options === 'string' ? { slug: options } : options;
  const url = new URL(getWordPressApiUrl());
  url.searchParams.set('rest_route', '/wp/v2/posts');
  url.searchParams.set(
    'per_page',
    String(settings.perPage || (settings.slug ? 1 : 100))
  );
  url.searchParams.set('_embed', 'author,wp:featuredmedia,wp:term');
  url.searchParams.set(
    'context',
    settings.context || (settings.slug ? 'view' : 'embed')
  );

  if (settings.fields) {
    url.searchParams.set('_fields', settings.fields);
  }

  if (settings.slug) {
    url.searchParams.set('slug', settings.slug);
  } else {
    url.searchParams.set('page', String(settings.page || 1));

    if (settings.search) {
      url.searchParams.set('search', settings.search);
    }

    if (settings.categories) {
      url.searchParams.set('categories', settings.categories);
    }

  }

  const response = await fetch(url.toString(), { cache: 'no-store' });

  if (!response.ok) {
    throw new Error(`WordPress API request failed (${response.status})`);
  }

  return response;
}

export async function fetchWordPressPosts(options = {}) {
  const settings =
    typeof options === 'string' ? { slug: options } : options;
  const response = await fetchWordPressPostsResponse(options);
  const posts = await response.json();

  if (settings.slug && posts[0]) {
    const categories = await fetchWordPressCategoriesForPost(posts[0].id);
    posts[0]._embedded = {
      ...(posts[0]._embedded || {}),
      'wp:term': [{ value: categories }, { value: [] }],
    };
  }

  return posts;
}

async function fetchWordPressCategoriesForPost(postId) {
  const url = new URL(getWordPressApiUrl());
  url.searchParams.set('rest_route', '/wp/v2/categories');
  url.searchParams.set('post', String(postId));
  url.searchParams.set('per_page', '100');

  const response = await fetch(url.toString(), { cache: 'no-store' });

  if (!response.ok) {
    throw new Error(
      `WordPress post categories request failed (${response.status})`
    );
  }

  return response.json();
}

export async function fetchWordPressCategories(slug) {
  const url = new URL(getWordPressApiUrl());
  url.searchParams.set('rest_route', '/wp/v2/categories');
  url.searchParams.set('per_page', '100');
  url.searchParams.set('hide_empty', 'false');

  if (slug) {
    url.searchParams.set('slug', slug);
  }

  const response = await fetch(url.toString(), { cache: 'no-store' });

  if (!response.ok) {
    throw new Error(`WordPress categories request failed (${response.status})`);
  }

  return response.json();
}

export async function fetchWordPressMedia() {
  const url = new URL(getWordPressApiUrl());
  url.searchParams.set('rest_route', '/wp/v2/media');
  url.searchParams.set('per_page', '100');
  url.searchParams.set('context', 'embed');

  const response = await fetch(url.toString(), { cache: 'no-store' });

  if (!response.ok) {
    throw new Error(`WordPress media request failed (${response.status})`);
  }

  return response.json();
}
