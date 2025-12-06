export const metadata = {
  title: "Cresta | The Unified Platform for Human and AI Agents",
  description: "Save money, grow revenue, and deliver better CX with a platform that transforms every level of the contact center.",
  openGraph: {
    title: "Cresta | The Unified Platform for Human and AI Agents",
    description: "Save money, grow revenue, and deliver better CX with a platform that transforms every level of the contact center.",
    image: "https://cdn.prod.website-files.com/67fe49bf21b9f9d5b910d3c9/68750b878ff87ac0375f90be_Website-OG-1-3.jpg",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cresta | The Unified Platform for Human and AI Agents",
    description: "Save money, grow revenue, and deliver better CX with a platform that transforms every level of the contact center.",
    image: "https://cdn.prod.website-files.com/67fe49bf21b9f9d5b910d3c9/68750b878ff87ac0375f90be_Website-OG-1-3.jpg",
  },
};

import "@styles/global.css";
import "@styles/index-inline.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-wf-domain="cresta.com" data-wf-page="67fe49c021b9f9d5b910d464" data-wf-site="67fe49bf21b9f9d5b910d3c9">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://www.cresta.com" />
        <link rel="icon" type="image/png" href="https://cdn.prod.website-files.com/67fe49bf21b9f9d5b910d3c9/687226b772882bc86937e3d4_favicon.png" />
        <link rel="apple-touch-icon" href="https://cdn.prod.website-files.com/67fe49bf21b9f9d5b910d3c9/687226ba77f454c5d9b0e9d2_webclip.png" />
        <meta name="google-site-verification" content="FrQIvoqLn-sjqCItCgZB2tr6Pc5HSQFAVrEVQrHeigY" />
        
        <script type="text/javascript">
          {`
            window.wf = window.wf || {};
            window.wf.ready = function(callback) { callback(); };
          `}
        </script>

        <link rel="stylesheet" href="https://cdn.prod.website-files.com/67fe49bf21b9f9d5b910d3c9/css/cresta-staging.shared.4dfd80b6a.min.css" />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/helenmadeit/videoplayer/main.css" />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Cresta",
            "url": "https://www.cresta.com/",
            "logo": "https://cdn.prod.website-files.com/67fe49bf21b9f9d5b910d3c9/68c972216d7d60e059ebf1ee_Logo%20112x112_Cresta.svg",
            "sameAs": [
              "https://www.linkedin.com/company/cresta-inc/",
              "https://x.com/cresta",
              "https://www.youtube.com/@CrestaAI"
            ]
          })}
        </script>

        <style>{`
          body {
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
            font-smoothing: antialiased;
            text-rendering: optimizeLegibility;
          }
          
          body.dark {
            background-color: #0C071A;
          }
          
          *[tabindex]:focus-visible,
          input[type="file"]:focus-visible {
            outline: 0.125rem solid #4d65ff;
            outline-offset: 0.125rem;
          }
          
          .w-richtext> :not(div):first-child,
          .w-richtext>div:first-child> :first-child {
            margin-top: 0 !important;
          }
          
          .w-richtext>:last-child,
          .w-richtext ol li:last-child,
          .w-richtext ul li:last-child {
            margin-bottom: 0 !important;
          }
          
          .div-square::after {
            content: "";
            display: block;
            padding-bottom: 100%;
          }
          
          .container-medium,
          .container-small,
          .container-large,
          .container-huge {
            margin-right: auto !important;
            margin-left: auto !important;
          }
          
          .ts-3lines {
            display: -webkit-box;
            overflow: hidden;
            -webkit-line-clamp: 3;
            -webkit-box-orient: vertical;
          }
          
          .ts-2lines {
            display: -webkit-box;
            overflow: hidden;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
          }
          
          .ts-1line {
            display: -webkit-box;
            overflow: hidden;
            -webkit-line-clamp: 1;
            -webkit-box-orient: vertical;
          }
          
          .display-inlineflex {
            display: inline-flex;
          }
          
          .hide {
            display: none !important;
          }
          
          .no-scrollbar,
          [data-scrollbar="none"] {
            -ms-overflow-style: none;
            overflow: -moz-scrollbars-none;
          }
          
          .no-scrollbar::-webkit-scrollbar,
          [data-scrollbar="none"]::-webkit-scrollbar {
            display: none;
          }
          
          .swiper {
            overflow: visible;
          }
          
          .products_bg {
            display: none;
          }
        `}</style>
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
