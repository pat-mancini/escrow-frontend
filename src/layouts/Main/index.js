import Player from "@/components/Player";
import Footer from "./components/footer";
import Header from "./components/header";

const Main = ({ children, showBackend }) => {
  return (
    <div
      className={`relative mx-auto w-full ${
        showBackend == true ? "background-img" : "bg-transparent"
      }`}
    >
      {showBackend == false && <Player />}
      <Header />
      {children}
      <Footer />
    </div>
  );
};

export default Main;
