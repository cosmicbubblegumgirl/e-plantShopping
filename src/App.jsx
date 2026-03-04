import { useEffect, useMemo, useState } from 'react';
import AboutUs from './components/AboutUs.jsx';
import Navbar from './components/Navbar.jsx';
import ProductList from './components/ProductList.jsx';
import CartItem from './components/CartItem.jsx';
import './App.css';

const validRoutes = ['home', 'plants', 'cart'];

const getRouteFromHash = () => {
  const route = window.location.hash.replace('#', '') || 'home';
  return validRoutes.includes(route) ? route : 'home';
};

function App() {
  const [route, setRoute] = useState(getRouteFromHash());
  const [showProductList, setShowProductList] = useState(getRouteFromHash() === 'plants');

  useEffect(() => {
    const onHashChange = () => setRoute(getRouteFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    setShowProductList(route === 'plants');
  }, [route]);

  const page = useMemo(() => {
    if (showProductList || route === 'plants') return <ProductList />;
    if (route === 'cart') return <CartItem />;

    return (
      <main
        className="landing-page"
        style={{
          '--landing-image': `url(${import.meta.env.BASE_URL}images/plants/tropical/tf1.jpg)`,
        }}
      >
        <div className="background-image" />
        <div className="landing-overlay" />
        <div className="landing-content">
          <p className="eyebrow">Paradise Nursery Shopping Application</p>
          <AboutUs />
          <button
            type="button"
            className="primary-button get-started-button"
            onClick={() => {
              setShowProductList(true);
              setRoute('plants');
              window.location.hash = 'plants';
            }}
          >
            Get Started
          </button>
        </div>
      </main>
    );
  }, [route, showProductList]);

  return (
    <div className="app-root">
      {(route === 'plants' || route === 'cart') && <Navbar currentRoute={route} />}
      {page}
    </div>
  );
}

export default App;
