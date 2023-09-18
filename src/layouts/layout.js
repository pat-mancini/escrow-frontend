import Head from "next/head";

const Layout = ({ children }) => {
  return (
    <>
      <Head>
        <title>Escrow</title>
        <meta name="title" content="Escrow" />
      </Head>
      {children}
    </>
  );
};
export default Layout;
