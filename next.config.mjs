/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  /* config options here */
   images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        // port: '',
        // pathname: 'p6Q0fchX/81a72-DDFc-KL-AC-SL1500.jpg',
        // search: '',
      
      },
      {
        protocol:'https',
        hostname:'images.food52.com'
      },
      {
        protocol:'https',
        hostname:'img.freepik.com'
      }
    ],
  },
  // 
};

export default nextConfig;
