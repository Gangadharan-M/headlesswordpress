import PropTypes from 'prop-types';
import CategoryGrid from '../../components/CategoryGrid';
import { fetchWordPressCategories } from '../../lib/wordpress';

export async function getStaticProps() {
  const categories = await fetchWordPressCategories();

  return {
    props: {
      categories: categories
        .filter((category) => category.count > 0)
        .map((category) => ({
          id: category.id,
          name: category.name,
          slug: category.slug,
          count: category.count,
        })),
    },
    revalidate: 60,
  };
}

export default function CategoriesPage({ categories }) {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow light">Browse the journal</p>
          <h1>All categories</h1>
          <p>Choose a topic and explore every related developer article.</p>
        </div>
      </section>
      <section className="section categories-page">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Developer topics</p>
              <h2>Explore by category</h2>
              <p className="section-intro">
                Browse WordPress categories with article counts and open a topic
                to view its posts.
              </p>
            </div>
          </div>
          <CategoryGrid categories={categories} />
        </div>
      </section>
    </>
  );
}

CategoriesPage.propTypes = {
  categories: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      slug: PropTypes.string.isRequired,
      count: PropTypes.number.isRequired,
    })
  ).isRequired,
};
