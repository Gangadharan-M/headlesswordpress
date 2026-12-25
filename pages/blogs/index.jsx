import BlogCollection from '../../components/BlogCollection';
import CategoryNavigation from '../../components/CategoryNavigation';

export default function Index() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow light">Developer articles</p>
          <h1>The DevJournal blog</h1>
          <p>Search practical guides and learn something useful today.</p>
        </div>
      </section>
      <CategoryNavigation compact title="" />
      <BlogCollection
        showSearch
        showPagination
        title="All articles"
        intro="Browse the complete WordPress post library."
      />
    </>
  );
}
