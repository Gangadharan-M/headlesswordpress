import React from 'react';
import PropTypes from 'prop-types';
import Link from 'next/link';
import { fetchWordPressPosts } from '../../lib/wordpress';
import {
  formatDate,
  getAuthorName,
  getCategories,
  getFeaturedImage,
  htmlToText,
} from '../../lib/wordpress-utils';

export async function getStaticPaths() {
  return { paths: [], fallback: 'blocking' };
}

export async function getStaticProps({ params }) {
  const posts = await fetchWordPressPosts(params.slug);
  const post = posts[0];

  if (!post) {
    return { notFound: true };
  }

  return {
    props: { post },
    revalidate: 60,
  };
}

const PostPage = ({ post }) => {
  const title = htmlToText(post.title?.rendered);
  const image = getFeaturedImage(post);
  const categories = getCategories(post);

  return (
    <article>
      <section className="article-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/blogs">Blog</Link>
          </div>
          <p className="eyebrow light">Developer guide</p>
          <h1>{title}</h1>
          <div className="article-meta">
            <span>By {getAuthorName(post)}</span>
            <span>{formatDate(post.date)}</span>
          </div>
          {categories.length > 0 && (
            <div className="article-categories">
              {categories.map((category) => (
                <Link
                  href={`/categories/${category.slug}`}
                  key={category.id}
                >
                  {htmlToText(category.name)}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {image && (
        <div className="container article-cover-wrap">
          <img src={image} alt={title} className="article-cover" />
        </div>
      )}

      <section className="article-section">
        <div className="container article-layout">
          <aside className="article-aside">
            <p>Reading guide</p>
            <Link href="/blogs">← Back to all articles</Link>
          </aside>
          <div className="article-content">
            <div dangerouslySetInnerHTML={{ __html: post.content.rendered }} />
          </div>
        </div>
      </section>
    </article>
  );
};

PostPage.propTypes = {
  post: PropTypes.shape({
    title: PropTypes.shape({
      rendered: PropTypes.string.isRequired,
    }).isRequired,
    content: PropTypes.shape({
      rendered: PropTypes.string.isRequired,
    }).isRequired,
    date: PropTypes.string,
  }).isRequired,
};

export default PostPage;
