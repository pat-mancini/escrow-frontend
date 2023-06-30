import Footer from "./components/footer";
import Header from "./components/header";
import Image from "next/image";
import BackgroundImg from '@/assets/images/background.png';

const Main = ({ children }) => {
  return (
    <div className="relative mx-auto w-full background-img">
      <Header />
      {children}
      <Footer/>
    </div>
  );
};

export default Main;
