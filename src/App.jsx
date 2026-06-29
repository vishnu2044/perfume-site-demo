import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import CollectionsPage from './pages/CollectionsPage';
import ProductPage from './pages/ProductPage';
import OurStoryPage from './pages/OurStoryPage';
import BoutiquesPage from './pages/BoutiquesPage';
import ArtOfOudPage from './pages/ArtOfOudPage';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/collections" element={<CollectionsPage />} />
        <Route path="/product/promise" element={<ProductPage />} />
        <Route path="/our-story" element={<OurStoryPage />} />
        <Route path="/boutiques" element={<BoutiquesPage />} />
        <Route path="/art-of-oud" element={<ArtOfOudPage />} />
      </Routes>
    </Layout>
  );
}
