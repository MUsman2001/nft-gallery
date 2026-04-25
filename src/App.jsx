import { useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import NFTGallery from './components/NFTGallery';
import NFTDetails from './components/NFTDetails';
import nftsData from './data/nfts';
import './App.css';

function App() {
  const [nfts] = useState(nftsData);

  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <h1>EXPLORE DIGITAL ART</h1>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<NFTGallery nfts={nfts} />} />
            <Route path="/nft/:id" element={<NFTDetails nfts={nfts} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;