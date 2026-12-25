import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  formatDate,
  getCategories,
  getFeaturedImage,
  htmlToText,
} from '../lib/wordpress-utils';

export default function RandomPost() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadRandomPost() {
      try {
        const response = await fetch(
          '/api/posts?page=1&per_page=100',
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(`Unable to load random post (${response.status})`);
        }

        const data = await response.json();
        const posts = Array.isArray(data.posts) ? data.posts : [];
        const randomPost = posts[Math.floor(Math.random() * posts.length)];
        setPost(randomPost || null);
      } catch (fetchError) {
        if (fetchError.name !== 'AbortError') {
          setPost(null);
        }
      } finally {
        setLoading(false);
      }
    }

    loadRandomPost();
    return () => controller.abort();
  }, [refreshKey]);

  if (loading || !post) {
    return null;
  }

  const title = htmlToText(post.title?.rendered);
  const excerpt = htmlToText(post.excerpt?.rendered);
  const image = getFeaturedImage(post);
  const categories = getCategories(post);

  return (
    <section className="section random-post-section">
      <div className="container">
        <div className="random-post-heading">
          <div>
            <p className="eyebrow">Discover something new</p>
            <h2>Random post</h2>
          </div>
          <button
            type="button"
            className="button button-secondary dark"
            onClick={() => setRefreshKey((key) => key + 1)}
          >
            Show another
          </button>
        </div>

        <article className="random-post-card">
          <Link href={`/blogs/${post.slug}`} className="random-post-image">
            {image ? (
              <img src={image} alt={title} />
            ) : (
              <div className="card-placeholder" aria-hidden="true">D</div>
            )}
          </Link>
          <div className="random-post-content">
            <p className="card-date">{formatDate(post.date)}</p>
            {categories.length > 0 && (
              <div className="card-categories">
                {categories.slice(0, 3).map((category) => (
                  <Link
                    href={`/categories/${category.slug}`}
                    key={category.id}
                  >
                    {htmlToText(category.name)}
                  </Link>
                ))}
              </div>
            )}
            <h3>
              <Link href={`/blogs/${post.slug}`}>{title}</Link>
            </h3>
            <p>{excerpt}</p>
            <Link href={`/blogs/${post.slug}`} className="text-link">
              Read article <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
