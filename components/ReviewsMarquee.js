const REVIEWS = [
  { name: '[Client name 1]', detail: '[Add approved client review here.]' },
  { name: '[Client name 2]', detail: '[Add approved client review here.]' },
  { name: '[Client name 3]', detail: '[Add approved client review here.]' },
  { name: '[Client name 4]', detail: '[Add approved client review here.]' },
  { name: '[Client name 5]', detail: '[Add approved client review here.]' },
];

function ReviewCard({ review }) {
  return (
    <article className="review-chat-card flex w-[min(82vw,360px)] shrink-0 flex-col gap-gutter-md rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xl shadow-lg">
      <div className="flex items-start justify-between gap-gutter-sm">
        <h3 className="font-label text-label-md text-light-on-surface">{review.name}</h3>
        <span className="rounded-full bg-light-primary/10 px-gutter-sm py-1 font-label text-label-sm text-light-primary">Client</span>
      </div>
      <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant">{review.detail}</p>
      <div className="mt-auto flex items-center gap-1 text-accent" aria-label="5 out of 5 stars">
        {Array.from({ length: 5 }, (_, index) => (
          <span key={index} aria-hidden="true">★</span>
        ))}
      </div>
    </article>
  );
}

export default function ReviewsMarquee() {
  return (
    <section className="reviews-marquee overflow-hidden" aria-label="Client reviews">
      <div className="reviews-marquee-track flex w-max py-gutter-sm">
        <div className="flex shrink-0 gap-gutter-md pr-gutter-md">
          {REVIEWS.map((review) => <ReviewCard key={review.name} review={review} />)}
        </div>
        <div className="flex shrink-0 gap-gutter-md pr-gutter-md" aria-hidden="true">
          {REVIEWS.map((review) => <ReviewCard key={`copy-${review.name}`} review={review} />)}
        </div>
      </div>
    </section>
  );
}
