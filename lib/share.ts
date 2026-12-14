import type { Metadata } from "next";
import { site } from "./site";

const homeCard = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: `${site.name} — book entertainers for any event`,
};

/**
 * Link-preview tags (Open Graph + Twitter card) for a page. iMessage, WhatsApp, Facebook,
 * X, LinkedIn and Slack all read these when someone pastes or texts the link.
 */
export function share(
  path: string,
  title: string,
  description: string,
  image: { url: string; alt: string } = homeCard,
): Pick<Metadata, "openGraph" | "twitter"> {
  const img = { width: 1200, height: 630, type: "image/jpeg", ...image };
  return {
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      url: path,
      title,
      description,
      images: [img],
    },
    twitter: { card: "summary_large_image", title, description, images: [img] },
  };
}
