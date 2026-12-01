/** Static export keeps the site hostable as plain files (GitHub Pages / Netlify). */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
