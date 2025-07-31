/* eslint-disable @typescript-eslint/no-explicit-any */
import type { NextConfig } from "next";
import path from "path";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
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
