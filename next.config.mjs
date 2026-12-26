/** @type {import('next').NextConfig} */
const nextConfig = {
   basePath: "/ysbs",
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
