import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  formatDate,
  getCategories,
  getFeaturedImage,
  htmlToText,
} from '../lib/wordpress-utils';

function BlogCard({ post }) {
  const image = getFeaturedImage(post);
  const title = htmlToText(post.title?.rendered);
  const excerpt = htmlToText(post.excerpt?.rendered);
  const categories = getCategories(post);

  return (
    <article className="blog-card">
      <Link href={`/blogs/${post.slug}`} className="card-image-link">
        {image ? (
          <img src={image} alt={title} className="card-image" />
        ) : (
          <div className="card-placeholder" aria-hidden="true">D</div>
        )}
      </Link>
      <div className="card-body">
        <p className="card-date">{formatDate(post.date)}</p>
        {categories.length > 0 && (
          <div className="card-categories">
            {categories.slice(0, 2).map((category) => (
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
        <p className="card-excerpt">{excerpt}</p>
        <Link href={`/blogs/${post.slug}`} className="text-link">
          Read article <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

export default function BlogCollection({
  pageSize = 10,
  showSearch = false,
  showPagination = false,
  categoryId,
  categoryName = '',
  title = 'Latest articles',
  intro = '',
}) {
  const [posts, setPosts] = useState([]);
  const [searchInput, setSearchInput] = useState('');
  const [totalPages, setTotalPages] = useState(0);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const page = Math.max(
    1,
    Number.parseInt(Array.isArray(router.query.page) ? router.query.page[0] : router.query.page, 10) || 1
  );
  const search =
    (Array.isArray(router.query.search) ? router.query.search[0] : router.query.search) || '';

  useEffect(() => {
    setSearchInput(search);
  }, [search]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPosts() {
      setLoading(true);
      setError('');

      try {
        const params = new URLSearchParams({
          page: String(page),
          per_page: String(pageSize),
        });

        if (search) {
          params.set('search', search);
        }

        if (categoryId) {
          params.set('categories', String(categoryId));
        }

        const response = await fetch(`/api/posts?${params.toString()}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Unable to load posts (${response.status})`);
        }

        const data = await response.json();
        setPosts(Array.isArray(data.posts) ? data.posts : []);
        setTotalPages(Number(data.totalPages) || 0);
      } catch (fetchError) {
        if (fetchError.name !== 'AbortError') {
          setError(fetchError.message);
        }
      } finally {
        setLoading(false);
      }
    }

    loadPosts();
    return () => controller.abort();
  }, [categoryId, page, pageSize, search]);

  function updatePage(nextPage) {
    const query = { ...router.query, page: String(nextPage) };

    if (search) {
      query.search = search;
    } else {
      delete query.search;
    }

    router.push({ pathname: router.pathname, query }, undefined, {
      shallow: true,
      scroll: true,
    });
  }

  function submitSearch(event) {
    event.preventDefault();
    const query = { ...router.query, page: '1' };
    const nextSearch = searchInput.trim();

    if (nextSearch) {
      query.search = nextSearch;
    } else {
      delete query.search;
    }

    router.push({ pathname: router.pathname, query }, undefined, {
      shallow: true,
      scroll: true,
    });
  }

  return (
    <section className="section blog-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Explore the journal</p>
            <h2>{title}</h2>
            {intro && <p className="section-intro">{intro}</p>}
          </div>

          {showSearch && (
            <form className="search-form" onSubmit={submitSearch}>
              <label className="search-field">
                <span className="sr-only">Search articles</span>
                <input
                  type="search"
                  value={searchInput}
                  onChange={(event) => setSearchInput(event.target.value)}
                  placeholder={categoryName ? `Search ${categoryName}...` : 'Search articles...'}
                />
              </label>
              <button type="submit" className="button button-primary search-button">
                Search
              </button>
            </form>
          )}
        </div>

        {loading && (
          <div className="blog-grid" aria-label="Loading articles">
            {[0, 1, 2].map((item) => (
              <div className="card-skeleton" key={item}>
                <div />
                <span />
                <span />
              </div>
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="state-panel error-panel">
            <h3>Posts are unavailable</h3>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && posts.length === 0 && (
          <div className="state-panel">
            <h3>No articles found</h3>
            <p>Try a different search term.</p>
          </div>
        )}

        {!loading && !error && posts.length > 0 && (
          <>
            <div className="blog-grid">
              {posts.map((post) => (
                <BlogCard post={post} key={post.id} />
              ))}
            </div>

            {showPagination && totalPages > 1 && (
              <div className="pagination" aria-label="Blog pagination">
                <button
                  type="button"
                  className="pagination-button"
                  disabled={page <= 1}
                  onClick={() => updatePage(page - 1)}
                >
                  ← Previous
                </button>
                <span>Page {page} of {totalPages}</span>
                <button
                  type="button"
                  className="pagination-button"
                  disabled={page >= totalPages}
                  onClick={() => updatePage(page + 1)}
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
