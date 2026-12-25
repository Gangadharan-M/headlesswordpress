
import './styles/style.css';
import './styles/responsive.css';
import Footer from '../components/Footer';
import Header from '../components/Header';



export default function App({ Component, pageProps }) {
    return (
      <div className="app-main">
        <Header />
        <main>
          <Component {...pageProps} />
        </main>
        <Footer />
      </div>
    )
  }