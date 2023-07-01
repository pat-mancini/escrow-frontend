import "@/styles/globals.scss";
import Layout from "@/layouts/layout";
import { ChakraProvider } from "@chakra-ui/react";
import { extendTheme } from '@chakra-ui/react'
function App({ Component, pageProps }) {
  const theme = extendTheme({
    fonts:{
      heading: `'Agrandir', sans-serif`,
      body: `'Agrandir', sans-serif`,
    },
    colors:{
      green:{
        "50": "#00D54B",
        "100": "#B2F5EA",
        "200": "#81E6D9",
        "300": "#4FD1C5",
        "400": "#38B2AC",
        "500": "#00D54B",
        "600": "#E6FFFA",
        "700": "#81E6D9",
        "800": "#234E52",
        "900": "#1D4044"
    },
    }
  })
  return (
    <ChakraProvider theme={theme}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </ChakraProvider>
  );
}

export default App;
