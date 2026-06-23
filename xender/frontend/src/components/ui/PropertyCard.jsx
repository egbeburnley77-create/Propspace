import { Link } from 'react-router-dom';

const PropertyCard = ({ property }) => {
  const { _id, title, price, city, country, type, imageUrls } = property;
  const img = imageUrls?.[0] || 'https://placehold.co/400x240?text=No+Image';

  return (
    <Link to={`/properties/${_id}`} className="property-card">
      <img
        src={img}
        alt={title}
        className="property-image"
        onError={(e) => { e.target.src = 'https://placehold.co/400x240?text=No+Image'; }}
      />
      <div className="property-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.75rem', background: 'var(--border)', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>
            {type}
          </span>
          <span className="property-price">${price.toLocaleString()}</span>
        </div>
        <h3 className="property-title">{title}</h3>
        <p className="property-location">{city}, {country}</p>
      </div>
    </Link>
  );
};

export default PropertyCard;
