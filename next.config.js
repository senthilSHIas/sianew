/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  output: 'export',
  
  trailingSlash: true,
  images:{
    unoptimized: true, 
   
  },
   //basePath:'/stagehome',
   productionBrowserSourceMaps: true,
   env: {
    GOOGLE_PRIVATE_KEY: process.env.GOOGLE_PRIVATE_KEY,
  },
}

module.exports = nextConfig

