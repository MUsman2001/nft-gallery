import { useParams, useNavigate } from 'react-router-dom';

function NFTDetails({ nfts }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const nft = nfts.find(n => n.id === id);

  if (!nft) {
    return <p className="not-found">NFT not found!</p>;
  }

  return (
    <div className="nft-details-container">
      <button onClick={() => navigate('/')} className="back-button">
        &larr; Back to Gallery
      </button>
      <div className="nft-details-content">
        <img src={nft.image} alt={nft.name} className="nft-details-image" />
        <div className="nft-details-info">
          <h2>{nft.name}</h2>
          <p><strong>Artist:</strong> {nft.artist}</p>
          <p><strong>Price:</strong> {nft.price}</p>
          <p><strong>Description:</strong> {nft.description}</p>
          <p><strong>Category:</strong> {nft.category}</p>
        </div>
      </div>
    </div>
  );
}

export default NFTDetails;