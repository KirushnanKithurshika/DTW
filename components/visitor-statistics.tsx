import Script from "next/script";

/**
 * Cloudflare Web Analytics: free visitor statistics without cookies.
 * Nothing loads until NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN is set.
 */
export function VisitorStatistics() {
  const token = process.env.NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN;
  if (!token) return null;

  return (
    <Script
      src="https://static.cloudflareinsights.com/beacon.min.js"
      data-cf-beacon={JSON.stringify({ token })}
    />
  );
}
