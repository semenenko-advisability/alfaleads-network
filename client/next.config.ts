/* eslint-disable @typescript-eslint/no-explicit-any */
import type { NextConfig } from "next";
import path from "path";
import crypto from "crypto";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  async headers() {
    // Generate a unique nonce for each request
    const nonce = crypto.randomBytes(16).toString("base64");

    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "x-csp-nonce",
            value: nonce,
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              `script-src 'self' https://www.googletagmanager.com https://mc.yandex.ru https://mc.yandex.com${
                process.env.NODE_ENV === "development"
                  ? " 'unsafe-eval' 'unsafe-inline'"
                  : ` 'nonce-${nonce}'`
              }`,
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: blob: https://ingenious-birthday-f607c6cbd8.strapiapp.com https://ingenious-birthday-f607c6cbd8.media.strapiapp.com http://localhost:1337 https://mc.yandex.ru https://mc.yandex.com https://www.google.com https://www.google.pl https://www.googleadservices.com https://googleads.g.doubleclick.net",
              "frame-src 'self' https://mc.yandex.ru https://mc.yandex.com",
              "font-src 'self' data:",
              "connect-src 'self' https://ingenious-birthday-f607c6cbd8.strapiapp.com https://dev-automation.alfaprojects.net https://api.hsforms.com https://staff.alfaleads.tech https://www.google-analytics.com https://analytics.google.com https://region1.google-analytics.com https://region1.analytics.google.com https://stats.g.doubleclick.net https://googleads.g.doubleclick.net https://mc.yandex.ru https://mc.yandex.com",
              "media-src 'self' data: blob: https://ingenious-birthday-f607c6cbd8.strapiapp.com https://ingenious-birthday-f607c6cbd8.media.strapiapp.com http://localhost:1337",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'self'",
              "upgrade-insecure-requests",
            ].join("; "),
          },
        ],
      },
    ];
  },
  images: {
    domains: ["localhost"],
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "1337",
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: "**.strapiapp.com",
        pathname: "**",
      },
    ],
  },
  webpack(config) {
    // alias @
    config.resolve.alias = {
      ...config.resolve.alias,
      "@": path.resolve(__dirname, "src"),
    };

    // svg
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"],
    });

    config.module.rules.forEach((rule: any) => {
      if ("oneOf" in rule && Array.isArray(rule.oneOf)) {
        rule.oneOf.forEach((one: any) => {
          if (Array.isArray(one.use)) {
            one.use.forEach((use: any) => {
              if (
                typeof use === "object" &&
                use.loader &&
                (use.loader.includes("sass-loader") ||
                  use.loader.includes("resolve-url-loader"))
              ) {
                use.options = {
                  ...use.options,
                  sourceMap: true,
                  sassOptions: {
                    includePaths: [path.resolve(__dirname, "src/styles")],
                  },
                };
              }
            });
          }
        });
      }
    });

    return config;
  },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
