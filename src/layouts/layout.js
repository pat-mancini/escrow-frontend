import Head from "next/head";
import { useEffect } from "react";

const Layout = ({ children }) => {  
  
  // useEffect(() => {
  //   const script = document.createElement("script");    
  //   script.src = "https://cdn.respond.io/widget/widget.js?wId=a5428789-23ff-48cf-b078-0fca08a564e7";
  //   script.id = "respondio__growth_tool"
  //   script.async = true;

  //   document.head.appendChild(script);

  //   return () => {
  //     document.head.removeChild(script);
  //   };
  // }, []);
  return (
    <>
      <Head>
        <title>Escrow</title>
        <meta name="title" content="Escrow" />
        <meta name="description" content="Escrow is a secure and neutral intermediary platform that holds and disburses funds on behalf of two parties involved in a transaction or service agreement, ensuring a trustworthy and transparent process." />
        <meta name="keywords" content="Escrow" />
        <meta
          property="og:image"
          content="https://helloescrow.com/logo.png"
        />
        <meta property="og:site_name" content="Escrow" />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://helloescrow.com/"
        />
        <meta property="og:title" content="Escrow" />
        <meta
          property="og:description"
          content="Escrow is a secure and neutral intermediary platform that holds and disburses funds on behalf of two parties involved in a transaction or service agreement, ensuring a trustworthy and transparent process."
        />

        <meta property="twitter:card" content="summary_large_image" />
        <meta
          property="twitter:url"
          content="https://helloescrow.com/"
        />
        <meta property="twitter:title" content="Escrow" />
        <meta
          property="twitter:description"
          content="Escrow is a secure and neutral intermediary platform that holds and disburses funds on behalf of two parties involved in a transaction or service agreement, ensuring a trustworthy and transparent process."
        />
        <meta
          property="twitter:card"
          content="https://helloescrow.com/logo.png"
        />
        <meta property="twitter:site_name" content="Escrow" />        
      </Head>
      {children}
    </>
  );
};
export default Layout;
