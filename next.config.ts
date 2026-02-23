import type { NextConfig } from 'next';

/** @type {import('next').NextConfig} */
interface SecurityHeader {
  key: string;
  value: string;
}

interface HeaderConfig {
  source: string;
  headers: SecurityHeader[];
}

interface ImageConfig {
  domains: string[];
  formats: string[];
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  swcMinify: true,

  // Безопасность
  headers: async () => [
    {
      source: '/(.*)',
      headers: [
        {
          key: 'X-Frame-Options',
          value: 'DENY',
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff',
        },
        {
          key: 'X-XSS-Protection',
          value: '1; mode=block',
        },
        {
          key: 'Referrer-Policy',
          value: 'strict-origin-when-cross-origin',
        },
        {
          key: 'Permissions-Policy',
          value: 'camera=(), microphone=(), geolocation=()',
        },
      ],
    },
  ],

  // Изоляция кода
  serverExternalPackages: [],

  // Оптимизация изображений
  images: {
    domains: [],
    formats: ['image/avif', 'image/webp'],
  },

  // Конфигурация webpack для безопасности
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
    }
    return config;
  },
};

module.exports = nextConfig;
