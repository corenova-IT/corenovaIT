/** @type {import('next').NextConfig} */
const nextConfig = {
  // Hostinger runs this as a live Next.js/Node app (confirmed via its
  // response headers), not a static export served over FTP — the app
  // needs a real server anyway now that /api/contact is a live route.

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
