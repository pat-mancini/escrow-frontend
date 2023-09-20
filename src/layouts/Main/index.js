import Player from "@/components/Player";
import Footer from "./components/footer";
import Header from "./components/header";

const Main = ({ children, showBackground }) => {
  return (
    <div
      className={`relative mx-auto w-full ${
        showBackground == true ? "bg-transparent" : "bg-black"
      }`}
    >
      {showBackground == true && <Player />}
      <Header showAnnounceBar={showBackground}/>
      {children}
      <Footer />
    </div>
  );
};

export default Main;
