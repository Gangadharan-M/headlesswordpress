import PropTypes from 'prop-types';
import BlogCollection from '../../components/BlogCollection';
import CategoryNavigation from '../../components/CategoryNavigation';
import { fetchWordPressCategories } from '../../lib/wordpress';
import { htmlToText } from '../../lib/wordpress-utils';

export async function getStaticPaths() {
  return { paths: [], fallback: 'blocking' };
}

export async function getStaticProps({ params }) {
  const categories = await fetchWordPressCategories(params.slug);
  const category = categories[0];

  if (!category) {
    return { notFound: true };
  }

  return {
    props: {
      category: {
        id: category.id,
        name: category.name,
        description: category.description,
        slug: category.slug,
      },
    },
    revalidate: 60,
  };
}

export default function CategoryPage({ category }) {
  const name = htmlToText(category.name);
  const description = htmlToText(category.description);

  return (
    <>
      <section className="page-hero category-hero">
        <div className="container">
          <p className="eyebrow light">WordPress category</p>
          <h1>{name}</h1>
          <p>{description || `Browse all ${name} articles from the WordPress journal.`}</p>
        </div>
      </section>
      <CategoryNavigation compact title="" />
      <BlogCollection
        categoryId={category.id}
        categoryName={name}
        showSearch
        showPagination
        title={`${name} articles`}
        intro={`Posts published in the ${name} category.`}
      />
    </>
  );
}

CategoryPage.propTypes = {
  category: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    description: PropTypes.string,
    slug: PropTypes.string.isRequired,
  }).isRequired,
};
