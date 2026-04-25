import { Link } from 'react-router-dom';

function NFTCard({ nft }) {
  return (
    <Link to={`/nft/${nft.id}`} className="nft-card">
      <img src={nft.image} alt={nft.name} className="nft-card-image" />
      <div className="nft-card-info">
        <h3>{nft.name}</h3>
        <p className="nft-artist">Artist: {nft.artist}</p>
        <p className="nft-price">Price: {nft.price}</p>
      </div>
    </Link>
  );
}

export default NFTCard;