// Google reviews shown on the site.
//
// Two ways to fill the review box, both using only REAL reviews from the Google Business Profile:
//  1. Live: set NEXT_PUBLIC_GOOGLE_PLACES_KEY (a Places API (New) key restricted to www.visaconsultancy.pk)
//     and SITE.gbp.placeId. The box then loads the rating, count and latest reviews from Google in the browser.
//  2. Static: copy reviews from the profile into REVIEWS below (exact wording, first name, stars, date).
//     Static reviews also feed the AggregateRating schema; never add a review that is not on Google.

export type Review = { author: string; rating: number; text: string; date: string };

export const REVIEWS: Review[] = [];

/** Overall rating and count exactly as shown on the Google profile (read from the Maps listing on 21 Dec 2026). Update when it changes. */
export const GBP_RATING: { rating: number; count: number; asOf: string } | null = { rating: 4.8, count: 204, asOf: "December 2026" };

export const PLACES_KEY = process.env.NEXT_PUBLIC_GOOGLE_PLACES_KEY || "";
