/** @type {import('next').NextConfig} */
const nextConfig = {
    async rewrites() {
        return [
            {
                source: '/api/:path*',
                destination: 'http://cloud-society.com:3001/:path*' // Proxy to Backend

            }
        ];
    },
    output: "standalone"
};

export default nextConfig;
