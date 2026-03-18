/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "wubpgjitwopvinjieqcq.supabase.co",
                pathname: "/storage/v1/object/public/cabin-images/**",
            },
            {
                protocol: "https",
                hostname: "media.vrbo.com",
                pathname: "/**",
            },
        ],
    },
};

export default nextConfig;