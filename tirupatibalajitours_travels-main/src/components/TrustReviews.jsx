import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, MapPin, Quote, Star } from 'lucide-react';
import { useData } from '../context/DataContext';
import './TrustReviews.css';

const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=Tirupati%20Balaji%20Tours%20Travels%20Taxi%20in%20Tirupati';

export default function TrustReviews({ compact = false }) {
  const { reviews } = useData();
  const trackRef = useRef(null);
  const [expanded, setExpanded] = useState({});

  const scrollByCard = (dir) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  const toggleExpand = (id) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className={`trust-section section ${compact ? 'trust-compact' : ''}`}>
      <div className="trust-wrap">
        <div className="trust-copy">
          <p className="eyebrow">TRUSTED BY TRAVELLERS</p>
          <h2>Real journeys.<br /><span>Real experiences.</span></h2>
          <p>See what travellers are saying about Taxi in Tirupati. Read the latest feedback on our Google Maps listing before you plan your next journey.</p>
          <div className="trust-score">
            <div className="score-stars">
              {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={18} fill="currentColor" />)}
            </div>
            <strong>4.8</strong>
            <span>Google customer rating ({reviews.length} featured)</span>
          </div>
          <div className="trust-actions">
            <a className="button" href={mapsUrl} target="_blank" rel="noreferrer">
              View on Google Maps <ExternalLink size={15} />
            </a>
            <a className="button secondary" href={mapsUrl} target="_blank" rel="noreferrer">
              Write a Review <MapPin size={15} />
            </a>
          </div>
        </div>

        <div className="review-carousel-wrap">
          <div className="review-carousel-controls">
            <button type="button" className="review-nav-btn" onClick={() => scrollByCard(-1)} aria-label="Previous reviews">
              <ChevronLeft size={18} />
            </button>
            <button type="button" className="review-nav-btn" onClick={() => scrollByCard(1)} aria-label="Next reviews">
              <ChevronRight size={18} />
            </button>
          </div>
          <div className="review-carousel-track" ref={trackRef}>
            {reviews.map((review, idx) => {
              const key = review.id || review.name || idx;
              const isLong = (review.text || '').length > 130;
              const isOpen = !!expanded[key];
              const stars = Math.min(5, Math.max(1, Number(review.rating) || 5));
              return (
                <article className="review-card review-slide" key={key}>
                  <Quote className="quote-mark" size={22} />
                  <div className="review-stars">
                    {Array.from({ length: stars }).map((_, i) => (
                      <Star key={i} size={13} fill="currentColor" />
                    ))}
                  </div>
                  <p className={isLong && !isOpen ? 'review-text-clamp' : ''}>{review.text}</p>
                  {isLong && (
                    <button type="button" className="review-read-more" onClick={() => toggleExpand(key)}>
                      {isOpen ? 'Show less' : 'Read more'}
                    </button>
                  )}
                  <footer>
                    <span className="review-avatar">{(review.name || 'G').charAt(0).toUpperCase()}</span>
                    <div>
                      <strong>{review.name}</strong>
                      <small>{review.source || 'Google review'}{review.date ? ` • ${review.date}` : ''}</small>
                    </div>
                  </footer>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
