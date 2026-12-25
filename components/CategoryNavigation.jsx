import { useEffect, useState } from 'react';
import CategoryGrid from './CategoryGrid';

export default function CategoryNavigation({
  title = 'Browse by category',
  compact = false,
}) {
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadCategories() {
      try {
        const response = await fetch('/api/categories', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Unable to load categories (${response.status})`);
        }

        const data = await response.json();
        setCategories(
          Array.isArray(data)
            ? data.filter((category) => category.count > 0)
            : []
        );
      } catch (fetchError) {
        if (fetchError.name !== 'AbortError') {
          setError(fetchError.message);
        }
      }
    }

    loadCategories();
    return () => controller.abort();
  }, []);

  if (error) {
    return null;
  }

  return (
    <section className={compact ? 'category-nav compact' : 'category-nav'}>
      <div className="container">
        {!compact && <p className="eyebrow">Explore topics</p>}
        {title && <h2>{title}</h2>}
        <CategoryGrid categories={categories} compact={compact} />
      </div>
    </section>
  );
}
