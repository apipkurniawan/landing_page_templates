import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // dua root layout (profil dan demo), jadi halaman 404 berdiri sendiri
  experimental: { globalNotFound: true },
};

export default nextConfig;
