import React from "react";
import { DefaultSeo as NextSeo } from "next-seo";

//internal import
import useGetSetting from "@hooks/useGetSetting";

const DefaultSeo = () => {
  const { globalSetting } = useGetSetting();

  return (
    <NextSeo
      title={
        globalSetting?.meta_title ||
        "Kure Pharma – Trusted Pharmaceutical Distributor"
      }
      description={
        globalSetting?.meta_description ||
        "Quality medicines and pharmaceutical sourcing across India"
      }
      openGraph={{
        type: "website",
        locale: "en_IN",
        url: globalSetting?.meta_url || "https://kurepharma.com/",
        site_name:
          globalSetting?.meta_title ||
          "Kure Pharma – Trusted Pharmaceutical Distributor",
        images: [
          {
            url: "https://kurepharma.com/og-image.png",
            width: 1200,
            height: 630,
            alt: "Kure Pharma – Trusted Pharmaceutical Distributor",
          },
        ],
      }}
      twitter={{
        handle: "@handle",
        site: "@site",
        cardType: "summary_large_image",
      }}
      additionalMetaTags={[
        {
          name: "viewport",
          content:
            "minimum-scale=1, initial-scale=1, width=device-width, shrink-to-fit=no, viewport-fit=cover",
        },
        {
          name: "mobile-web-app-capable",
          content: "yes",
        },
        {
          name: "theme-color",
          content: "#ffffff",
        },
      ]}
      additionalLinkTags={[
        {
          rel: "icon",
          href: "/favicon.png",
        },
        {
          rel: "apple-touch-icon",
          href: "/favicon.png",
        },
        {
          rel: "manifest",
          href: "/manifest.json",
        },
      ]}
    />
  );
};

export default DefaultSeo;
