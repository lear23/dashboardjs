/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // aquí agregamos los dominios externos que queremos permitir
    domains: ["randomuser.me"],
  },
};

module.exports = nextConfig;
