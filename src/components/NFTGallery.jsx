import { useState, useEffect } from 'react';
import NFTCard from './NFTCard';
import FilterSort from './FilterSort';

function NFTGallery({ nfts }) {
  const [filteredNfts, setFilteredNfts] = useState(nfts);
  const [sortOrder, setSortOrder] = useState('price-asc');
  const [filterCategory, setFilterCategory] = useState('all');

  useEffect(() => {
    let currentNfts = [...nfts];

    // Filtering
    if (filterCategory !== 'all') {
      currentNfts = currentNfts.filter(nft => nft.category === filterCategory);
    }

    // Sorting
    currentNfts.sort((a, b) => {
      if (sortOrder === 'price-asc') {
        return parseFloat(a.price) - parseFloat(b.price);
      } else if (sortOrder === 'price-desc') {
        return parseFloat(b.price) - parseFloat(a.price);
      } else if (sortOrder === 'name-asc') {
        return a.name.localeCompare(b.name);
      }
      return 0;
    });

    setFilteredNfts(currentNfts);
  }, [nfts, sortOrder, filterCategory]);

  const availableCategories = ['all', ...new Set(nfts.map(nft => nft.category))];


  return (
    <div className="nft-gallery-container">
      <FilterSort
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        filterCategory={filterCategory}
        setFilterCategory={setFilterCategory}
        categories={availableCategories}
      />
      <div className="nft-grid">
        {filteredNfts.map(nft => (
          <NFTCard key={nft.id} nft={nft} />
        ))}
      </div>
    </div>
  );
}

export default NFTGallery;