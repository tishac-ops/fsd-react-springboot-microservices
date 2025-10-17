import HomePage from "./pages/HomePage";
import ProductPage from "./pages/ProductPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import ProductDetailPage from "./pages/ProductDetailPage";
// import Category from "./components/CategoryList/Category";
import { BrowserRouter,Routes, Route } from "react-router-dom";
import RegisterPage from "./pages/RegisterPage";
import RegistrationPage from "./pages/RegistrationPage";
import LoginPage from "./pages/LoginPage";

function App() {

  return (
    <BrowserRouter>
    <marquee behavior="" direction="">
      <h2>Black Friday Deals!</h2>
    </marquee>
    <Routes>
      <Route path="/" element={<HomePage/>} />
      <Route path="/about" element={<AboutPage/>} />
      <Route path="/category" element={<AboutPage/>} />
      <Route path="/contact" element={<ContactPage/>} />
      <Route path="/products" element={<ProductPage/>} />
      <Route path="/products/:id" element={<ProductDetailPage/>} />
      <Route path="/register" element={<RegisterPage/>} />
      <Route path="/registration" element={<RegistrationPage/>} />
      <Route path="/login" element={<LoginPage/>} />
      
      {/* <Route path="/productdetails" element={<ProductDetailPage/>} /> */}
    </Routes>
    </BrowserRouter>
  );
  // return (
  //   <div className="App">
  //     {/* <HomePage/> */}
  //     {/* <ProductPage/> */}
  //     {/* <ProductDetailPage/> */}
  //     {/* <AboutPage/> */}
    
  //   </div>
  // );
}

export default App;

//  npm i react-router-dom
