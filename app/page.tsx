import { permanentRedirect } from "next/navigation";

export default function Home() {
  /**
   * The docs subdomain has no landing page of its own; `/docs/` is the front
   * door. 308 rather than 307 so search engines consolidate any authority the
   * bare host has picked up onto the destination instead of holding both.
   * Slash included so this lands on the canonical URL directly, rather than
   * bouncing through Next's trailing-slash normalisation on the way.
   */
  permanentRedirect("/docs/");
}
