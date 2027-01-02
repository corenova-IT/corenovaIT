// corenovait.com is the UK and worldwide site (lib/uk.ts); corenovait.com.au is the Australian one.
// uk.localhost:3000 shows the UK site on your own computer.
const UK_HOST = "(?:(?:www\\.)?corenovait\\.com|uk\\.localhost)";
const onUk = [
  [{ type: "host", value: UK_HOST }],
  // When the web server in front passes the address on in this header instead
  [{ type: "header", key: "x-forwarded-host", value: UK_HOST }],
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Hostinger runs this as a live Next.js/Node app (confirmed via its
  // response headers), not a static export served over FTP — the app
  // needs a real server anyway now that /api/contact is a live route.

  async rewrites() {
    return {
      beforeFiles: onUk.flatMap((has) => [
        { source: "/", has, destination: "/uk" },
        { source: "/:file(robots\\.txt|sitemap\\.xml)", has, destination: "/uk/:file" },
        // Pages only: not the API, pictures, styles or scripts
        { source: "/:path((?!api/|_next/|opengraph-image|uk$|uk/)[^.]+)", has, destination: "/uk/:path" },
      ]),
    };
  },

  // The inner address of the UK pages is not for visitors
  async redirects() {
    return ["corenovait\\.com", "corenovait\\.com\\.au"].map((host) => ({
      source: "/uk/:path*",
      has: [{ type: "host", value: `(?:www\\.)?${host}` }],
      destination: "https://corenovait.com/:path*",
      permanent: true,
    }));
  },

  // Let returning visitors reuse the videos for a week. When a video is
  // replaced under the same name, change the ?v= number where it is used.
  async headers() {
    return [
      {
        source: "/home/assets/:file(.*\\.(?:mp4|webm))",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800" }],
      },
    ];
  },
};

export default nextConfig;
