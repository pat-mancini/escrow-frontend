import "@/styles/globals.scss";
import Layout from "@/layouts/layout";
import { ChakraProvider } from "@chakra-ui/react";
import { extendTheme } from '@chakra-ui/react';
import { WagmiConfig, configureChains, createConfig } from "wagmi";
import { mainnet, goerli, polygonMumbai, sepolia } from '@wagmi/core/chains'
import { jsonRpcProvider } from '@wagmi/core/providers/jsonRpc'
import { MetaMaskConnector } from '@wagmi/core/connectors/metaMask'
import { StoreProvider } from "easy-peasy";
import store from '@/store';
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const theme = extendTheme({
  fonts: {
    heading: `'UnitedKingdomFont', sans-serif`,
    body: `'SfProDisplayRegular', sans-serif`,
  },
  colors: {
    green: {
      "50": "#EB00FF",
      "100": "#B2F5EA",
      "200": "#81E6D9",
      "300": "#4FD1C5",
      "400": "#38B2AC",
      "500": "#EB00FF",
      "600": "#E6FFFA",
      "700": "#81E6D9",
      "800": "#234E52",
      "900": "#1D4044"
    },
  }
});

const { chains, publicClient, webSocketPublicClient } = configureChains(
  [sepolia],
  [jsonRpcProvider({
    rpc: (chain) => {
      if (chain.id == mainnet.id) {
        return {
          http: 'https://eth-mainnet.g.alchemy.com/v2/AJQ3xAToNbhrRgr-JKAnZzYYT0-KrC8P',
          webSocket: 'wss://eth-mainnet.g.alchemy.com/v2/AJQ3xAToNbhrRgr-JKAnZzYYT0-KrC8P'
        }
      } else if (chain.id == goerli.id) {
        return {
          http: 'https://eth-goerli.g.alchemy.com/v2/ZCKGMAa8VUVlwSU3XhlREkPDWIDyAvbQ',
          webSocket: 'wss://eth-goerli.g.alchemy.com/v2/ZCKGMAa8VUVlwSU3XhlREkPDWIDyAvbQ'
        }
      } else if (chain.id == polygonMumbai.id) {
        return  {
          http: 'https://polygon-mumbai.g.alchemy.com/v2/Ns5fI1hfcy06usLf4LUEq-r7zyOz8mXv',
          webSocket: 'wss://polygon-mumbai.g.alchemy.com/v2/Ns5fI1hfcy06usLf4LUEq-r7zyOz8mXv'
        }
      } else if (chain.id == sepolia.id) {
        return  {
          http: 'https://eth-sepolia.g.alchemy.com/v2/G-SigSrXvO_sukaHVyJQHn6jqeGa2aLv',
          webSocket: 'wss://eth-sepolia.g.alchemy.com/v2/G-SigSrXvO_sukaHVyJQHn6jqeGa2aLv'
        }
      }
    }
  })]
)

const config = createConfig({
  autoConnect: true,
  connectors: [
    new MetaMaskConnector({ chains }),
    // new CoinbaseWalletConnector({
    //   chains,
    //   options: {
    //     appName: 'wagmi',
    //   },
    // }),
    // new WalletConnectConnector({
    //   chains,
    //   options: {
    //     projectId: '...',
    //   },
    // }),
    // new InjectedConnector({
    //   chains,
    //   options: {
    //     name: 'Injected',
    //     shimDisconnect: true,
    //   },
    // }),
  ],
  publicClient,
  webSocketPublicClient,
})


function App({ Component, pageProps }) {

  return (
    <StoreProvider store={store}>
      <ChakraProvider theme={theme}>
        <WagmiConfig config={config}>
          <Layout>
            <ToastContainer
              className={'customized'}
              autoClose={3000}
              draggable
              hideProgressBar={false}
              closeOnClick={false}
              theme="colored"
            />
            <Component {...pageProps} />
          </Layout>
        </WagmiConfig>
      </ChakraProvider>
    </StoreProvider>
  );
}

export default App;
