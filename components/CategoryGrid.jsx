import Link from 'next/link';
import { htmlToText } from '../lib/wordpress-utils';

const categoryIcons = {
  api: '🔌',
  database: '🗄️',
  docker: '🐳',
  kubernetes: '☸️',
  security: '🛡️',
  seo: '🔎',
  server: '🖥️',
  'web-development': '💻',
};

function getCategoryIcon(category) {
  const slug = category.slug.toLowerCase();
  const name = htmlToText(category.name).toLowerCase();

  return categoryIcons[slug]
    || categoryIcons[name]
    || (name.includes('database') ? '🗄️' : '📘');
}

export default function CategoryGrid({ categories, compact = false }) {
  if (compact) {
    return (
      <div className="category-list">
        {categories.map((category) => (
          <Link
            href={`/categories/${category.slug}`}
            className="category-chip"
            key={category.id}
          >
            <span>{htmlToText(category.name)}</span>
            <small>{category.count}</small>
          </Link>
        ))}
      </div>
    );
  }

  return (
    <div className="category-grid">
      {categories.map((category) => (
        <Link
          href={`/categories/${category.slug}`}
          className="category-card"
          key={category.id}
        >
          <span className="category-icon" aria-hidden="true">
            {getCategoryIcon(category)}
          </span>
          <span className="category-card-copy">
            <strong>{htmlToText(category.name)}</strong>
            <small>
              {category.count} {category.count === 1 ? 'article' : 'articles'}
            </small>
          </span>
          <span className="category-arrow" aria-hidden="true">→</span>
        </Link>
      ))}
    </div>
  );
}
