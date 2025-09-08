import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ShopProvider } from "./context/ShopContext";
import HomePage from "./pages/Home";
import ProductsPage from "./pages/Products";
import ItemPage from "./pages/Item";
import AboutPage from "./pages/About";
import InvestPage from "./pages/Invest";
import PaymentPage from "./pages/Payments";
import ContactPage from "./pages/Contacts";
import LoginPage from "./pages/Login";
import SignupPage from "./pages/Signup";
import ProfilePage from "./pages/Profile";
import OrdersPage from "./pages/Orders";
import CartPage from "./pages/Carts";
import LikesPage from "./pages/Likes";
import Showcase from "./pages/Showcase";



export default function App(){
  return(
    <ShopProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage/>}/> {/*main page*/}
        
          <Route path="/products" element={<ProductsPage/>}/>
          <Route path="/showcase" element={<Showcase/>}/>
          <Route path="/product/:id" element={<ItemPage/>}/>

          <Route path="/cart" element={<CartPage/>}/>
          <Route path="/likes" element={<LikesPage/>}/>
          <Route path="/profile" element={<ProfilePage/>}/>
          <Route path="/orders" element={<OrdersPage/>}/>

          <Route path="/login" element={<LoginPage/>}/>
          <Route path="/signup" element={<SignupPage/>}/>

          <Route path="/about" element={<AboutPage/>}/>
          <Route path="/invest" element={<InvestPage/>}/>
          <Route path="/payments" element={<PaymentPage/>}/>
          <Route path="/contacts" element={<ContactPage/>}/>
       </Routes>
     </Router> 
    </ShopProvider>  
  );
}
