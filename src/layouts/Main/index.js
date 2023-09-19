import Player from "@/components/Player";
import Footer from "./components/footer";
import Header from "./components/header";

const Main = ({ children, showBackend }) => {
  return (
    <div
      className={`relative mx-auto w-full ${
        showBackend == true ? "bg-transparent" : "bg-black"
      }`}
    >
      {showBackend == true && <Player />}
      <Header />
      {children}
      <Footer />
    </div>
  );
};

export default Main;
