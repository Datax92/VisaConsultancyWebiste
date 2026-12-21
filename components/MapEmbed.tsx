import { SITE } from "@/lib/site";

const ADDRESS = `${SITE.address.street}, ${SITE.address.city} ${SITE.address.postal}, Pakistan`;
/** Searching the Business Profile name pins the verified Google listing itself (address alone does not geocode Aaly Plaza). */
export const MAP_QUERY = encodeURIComponent(`${SITE.gbp.name}, Blue Area, Islamabad`);
export const ADDRESS_TEXT = ADDRESS;
export const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;
export const DIRECTIONS_LINK = `https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`;

/** Keyless Google Maps embed of the office, lazy-loaded so it costs nothing until scrolled to. */
export function MapEmbed({ height = 320, className = "" }: { height?: number; className?: string }) {
  return (
    <div className={`map-embed ${className}`} style={{ height }}>
      <iframe
        title={`Map: ${SITE.name}, ${SITE.address.street}, Islamabad`}
        src={`https://maps.google.com/maps?q=${MAP_QUERY}&z=17&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
