"use client";
import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";
import { REVIEWS, GBP_RATING, PLACES_KEY, type Review } from "@/lib/reviews";
import { Icon } from "./Icon";

type Live = { rating: number; count: number; reviews: Review[]; mapsUri?: string };

const Stars = ({ n, size = 16 }: { n: number; size?: number }) => (
  <span className="rv-stars" role="img" aria-label={`${n} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((i) => (
      <svg key={i} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path fill={i <= Math.round(n) ? "#fbbc04" : "rgba(148,163,184,.35)"} d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" /></svg>
    ))}
  </span>
);

const GoogleG = () => (
  <svg width="22" height="22" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>
);

export function Reviews({ title = "What our clients say on Google" }: { title?: string }) {
  const [live, setLive] = useState<Live | null>(null);

  useEffect(() => {
    if (!PLACES_KEY || !SITE.gbp.placeId) return;
    fetch(`https://places.googleapis.com/v1/places/${SITE.gbp.placeId}`, {
      headers: { "X-Goog-Api-Key": PLACES_KEY, "X-Goog-FieldMask": "rating,userRatingCount,reviews,googleMapsUri" },
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!d?.rating) return;
        setLive({
          rating: d.rating, count: d.userRatingCount ?? 0, mapsUri: d.googleMapsUri,
          reviews: (d.reviews || []).map((x: { authorAttribution?: { displayName?: string }; rating: number; text?: { text?: string }; originalText?: { text?: string }; relativePublishTimeDescription?: string }) => ({
            author: x.authorAttribution?.displayName || "Google user", rating: x.rating,
            text: x.originalText?.text || x.text?.text || "", date: x.relativePublishTimeDescription || "",
          })).filter((x: Review) => x.text),
        });
      })
      .catch(() => {});
  }, []);

  const rating = live ? { rating: live.rating, count: live.count, asOf: "" } : GBP_RATING;
  const list = live?.reviews.length ? live.reviews : REVIEWS;
  const profile = live?.mapsUri || SITE.gbp.url;

  return (
    <div className="rv glass">
      <div className="rv-head">
        <div className="rv-brand">
          <GoogleG />
          <div>
            <h2 className="rv-title">{title}</h2>
            <p className="rv-sub">Reviews from our Google Business Profile, <b>{SITE.gbp.name}</b></p>
          </div>
        </div>
        {rating && (
          <div className="rv-score">
            <b>{rating.rating.toFixed(1)}</b>
            <div><Stars n={rating.rating} size={18} /><span>{rating.count} Google reviews{rating.asOf ? ` · ${rating.asOf}` : ""}</span></div>
          </div>
        )}
      </div>

      {list.length > 0 ? (
        <div className="rv-grid">
          {list.slice(0, 6).map((r, i) => (
            <figure key={i} className="rv-card">
              <div className="rv-top"><span className="rv-av" aria-hidden="true">{r.author.charAt(0)}</span><div><b>{r.author}</b><Stars n={r.rating} size={14} /></div><span className="rv-date">{r.date}</span></div>
              <blockquote>{r.text.length > 320 ? r.text.slice(0, 317).trimEnd() + "…" : r.text}</blockquote>
            </figure>
          ))}
        </div>
      ) : (
        <p className="rv-empty">Rated {rating ? `${rating.rating.toFixed(1)} out of 5 from ${rating.count} reviews` : "highly"} on Google. Read what travellers say about our visa and ticketing service, or share your own experience. Every review is published by Google, not by us.</p>
      )}

      <div className="rv-actions">
        <a className="btn btn-apply" href={profile} target="_blank" rel="noopener"><Icon name="sparkle" size={16} /> Read all reviews on Google</a>
        <a className="btn btn-ghost" href={profile} target="_blank" rel="noopener"><Icon name="chat" size={16} /> Write a review</a>
      </div>
    </div>
  );
}
