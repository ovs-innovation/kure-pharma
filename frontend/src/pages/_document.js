import Document, { Html, Head, Main, NextScript } from "next/document";

class MyDocument extends Document {
  static async getInitialProps(ctx) {
    const initialProps = await Document.getInitialProps(ctx);

    // Default SEO settings - API call removed to prevent blocking errors
    const setting = {
      favicon: "/favicon.png",
      meta_title: "Kure Pharma – Trusted Pharmaceutical Distributor",
      meta_description: "Quality medicines and pharmaceutical sourcing across India",
      meta_keywords: "pharma medicines oncology critical care kure pharma",
      meta_url: "https://kurepharma.com/",
      meta_img: "https://kurepharma.com/og-image.png",
    };

    return { ...initialProps, setting };
  }

  render() {
    const setting = this.props.setting;
    const ogImage = setting?.meta_img || "https://kurepharma.com/og-image.png";
    return (
      <Html lang="en">
        <Head>
          <link rel="icon" href={setting?.favicon || "/favicon.png"} />
          <link rel="apple-touch-icon" href={setting?.favicon || "/favicon.png"} />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap" rel="stylesheet" />
          <meta
            property="og:title"
            content={
              setting?.meta_title ||
              "Kure Pharma – Trusted Pharmaceutical Distributor"
            }
          />
          <meta property="og:type" content="website" />
          <meta
            property="og:description"
            content={
              setting?.meta_description ||
              "Quality medicines and pharmaceutical sourcing across India"
            }
          />
          <meta
            name="keywords"
            content={setting?.meta_keywords || "pharma medicines oncology critical care kure pharma"}
          />
          <meta
            property="og:url"
            content={
              setting?.meta_url || "https://kurepharma.com/"
            }
          />
          <meta property="og:image" content={ogImage} />
          <meta property="og:image:secure_url" content={ogImage} />
          <meta property="og:image:type" content="image/png" />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta
            property="og:image:alt"
            content={
              setting?.meta_title ||
              "Kure Pharma – Trusted Pharmaceutical Distributor"
            }
          />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:image" content={ogImage} />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
