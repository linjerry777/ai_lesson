

// Profile links carry the channel (/link?s=yt&c=xun, or the older /link?s=xun). Each channel is its own
// static page, so the right colours and videos are there from the first paint. Keys: lib/link-channels.ts
const CHANNEL = '(?<channel>nailao|mochi|xun|ada|rivals|tw)'

const nextConfig = {
  async rewrites() {
    return { beforeFiles: ['c', 's'].map(key => ({ source: '/link', has: [{ type: 'query', key, value: CHANNEL }], destination: '/link/:channel' })) }
  },
  outputFileTracingIncludes: {
    '/api/course-resources': ['./course-resources/codex-remotion-lab.zip'],
    // Video notes and free resources are read from disk at request time.
    '/**': ['./content/**/*.json'],
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
      { protocol: 'https', hostname: 'avatars.githubusercontent.com' },
    ],
  },
}

export default nextConfig
