export function ReviewCard() {
  return (
    <div className="review-card">
      <div className="review-card__header">
        <span className="review-card__stars" aria-label="5 out of 5 stars">
          ★★★★★
        </span>
        <span className="review-card__name">John</span>
      </div>
      <p className="review-card__quote">
        "I love this website! It makes practicing so easy and relaxing."
      </p>
    </div>
  );
}
