import Head from "next/head";

const Layout = ({ children }) => {
  return (
    <>
      <Head>
        <title>Middleman</title>
        <meta name="title" content="middleman" />
      </Head>
      {children}
    </>
  );
};
export default Layout;
