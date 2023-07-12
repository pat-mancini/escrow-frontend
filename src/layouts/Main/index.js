import Footer from "./components/footer";
import Header from "./components/header";

const Main = ({ children, showBackend }) => {
  return (
    <div className={`relative mx-auto w-full ${showBackend == true ? "background-img" : "bg-black"}`}>
      <Header />
      {children}
      <Footer />
    </div>
  );
};

export default Main;
