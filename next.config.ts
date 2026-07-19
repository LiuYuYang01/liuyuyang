import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
 images: {
 remotePatterns: [
 { protocol: 'https', hostname: 'q.qlogo.cn' },
 { protocol: 'https', hostname: 'bu.dusays.com' },
 { protocol: 'https', hostname: 'api.dicebear.com' },
 { protocol: 'https', hostname: 'cdn.simpleicons.org' },
 ],
 },
};

export default nextConfig;
