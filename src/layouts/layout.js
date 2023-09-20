import Head from "next/head";
import { useEffect } from "react";

const Layout = ({ children }) => {
  useEffect(() => {
    const script = document.createElement("script");    
    script.src = "https://cdn.respond.io/widget/widget.js?wId=eab0db88-4aa9-490a-8e88-a35b8bc2a7e1";
    script.id = "respondio__growth_tool"
    script.async = true;

    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);
  return (
    <>
      <Head>
        <title>Escrow</title>
        <meta name="title" content="Escrow" />
        <meta name="description" content="Escrow" />
        <meta name="keywords" content="Escrow" />
        <meta
          property="og:image"
          content="https://middleman-frontend.vercel.app/logo.png"
        />
        <meta property="og:site_name" content="Escrow" />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://middleman-frontend.vercel.app/"
        />
        <meta property="og:title" content="Escrow" />
        <meta
          property="og:description"
          content="Escrow is an Exclusive Sports Betting Community. Get a 75% Win Rate or your money back GUARANTEED!"
        />

        <meta property="twitter:card" content="summary_large_image" />
        <meta
          property="twitter:url"
          content="https://middleman-frontend.vercel.app/"
        />
        <meta property="twitter:title" content="Escrow" />
        <meta
          property="twitter:description"
          content="Escrow is an Exclusive Sports Betting Community. Get a 75% Win Rate or your money back GUARANTEED!"
        />
        <meta
          property="twitter:card"
          content="https://middleman-frontend.vercel.app/logo.png"
        />
        <meta property="twitter:site_name" content="Escrow" />        
      </Head>
      {children}
    </>
  );
};
export default Layout;
