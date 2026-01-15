import  { useContext } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import ShowProduct from './components/product/ShowProduct';
import { BrowserRouter as Router,Routes,Route } from "react-router-dom";
import ProductDetail from './components/product/ProductDetail';
import ProductDetailC from './components/chinees/ProductDetaill';
import ProductDetailP from './components/bikaner/ProductDetailP';

import Navbar from './components/Navbar';
import Footer from './components/product/Footer';
import SearchProduct from './components/product/SearchProduct';
import Register from './components/user/Register';
import Login from './components/user/Login';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Timeline from './Timeline';
import Profile from './components/user/Profile';
import Customize from './Customize';
import Cart from './components/Cart';
import Address from './components/Address';
import Checkout from './components/Checkout';
import OrderConfirmation from './components/OrderConfirmation';
import OrderStatus from './components/OrderStatus';
import MealPlanner from './components/MealPlanner';
import Milan from './components/milan/Milan';
import Bikaner from './components/bikaner/Bikaner';
import Chinees from './components/chinees/Chinees';
import Tiffin from './components/tiffin/Tiffin';
import TiffinDetail from './components/tiffin/TiffinDetail';
import AboutDivs from './components/About';
import CurrentTime from './components/CurrentTime';
import FoodRequestForm from './components/userAddFood';
import BiteBoxServices from './components/BiteBoxServices';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermOfService';
import ComboOffer from './components/combooffer/ComboOffer';
import FoodSelector from './components/FoodSelector';
import  LanuchingOffer from './components/LanuchingOffer';
import  LunchSection from './components/LunchSection';
import Specialoffer from './components/Specialoffer';
import AllProducts from './components/SearchProducts';
import MealOption from './components/chinees/MealOption'
import Grocery from './components/grocery'
import VerifyIdentity from './components/Admin/mainPage';
import Orders from './components/Admin/orderDetail';
import Admin from './components/Admin/Admin';
import AddProductPage from './components/Admin/addfoodh';
import FoodDetail from './components/Admin/editHomeproduct';
import OrderList from './components/Admin/AdminOrder';
import MilanFoodDetail from './components/Admin/milanfoodapi';
import PizzaLiveFoodDetai from './components/Admin/PizzaLiveApi';
import { GoogleOAuthProvider } from '@react-oauth/google'; // ✅ Add this line
import AddProductMilanPage from './components/Admin/addFoodMilan';
import AddProductChineesPage from './components/Admin/AddChineesFood'
// import EditProductbikanerPage from './components/Admin/editbikaner';
// import AddProductBikanerPage from './components/Admin/AddBikanerFood';
import EditProductChineesPage from './components/Admin/editchineesfood';

const App = () => {
 
  const clientId = "423558393671-beem6vkngic1gge514ucmj40vb9gs04i.apps.googleusercontent.com";

  return (
    <GoogleOAuthProvider clientId={clientId}> {/* ✅ Wrap entire app inside this */}
    <Router>
      <Navbar/>
      <ToastContainer />
      <Routes>
    
        <Route path="/" element={<ShowProduct/>} />
        <Route path="/product/search/:term" element={<SearchProduct/>} />
        <Route path="/product/:id" element={<ProductDetail/>} />
        <Route path="/product/chinees/:id" element={<ProductDetailC/>} />
        <Route path="/product/bikaner/:id" element={<ProductDetailP/>} />
       <Route path='/register' element={<Register/>}/>
       <Route path='/login' element={<Login/>}/>
       <Route path="/product/:id" element={<ProductDetail/>} />
       <Route path='/timeline' element={<Timeline/>}/>
       <Route path='/profile' element={<Profile/>}/>
       <Route path='/customize' element={<Customize/>}/>
       <Route path='/cart' element={<Cart/>}/>
       <Route path='/shipping' element={<Address/>}/>
       <Route path='/checkout' element={<Checkout/>}/>
       <Route path='/confirmOrder' element={< OrderConfirmation/>}/>
       <Route path='/track' element={< OrderStatus/>}/>
       <Route path='/meal' element={< MealPlanner/>}/>
       <Route path='/milan/product' element={< Milan/>}/>
       <Route path='/pizza/product' element={< Bikaner/>}/>
       <Route path='/chinees/product' element={< Chinees/>}/>
       <Route path='/tiffin-menu' element={< Tiffin/>}/>
       <Route path="/product/tiffin/:id" element={<TiffinDetail/>} />
       <Route path="/About_us" element={<AboutDivs/>} />
       <Route path="/time" element={<CurrentTime/>} />
       <Route path="/Add/fev/dish/user" element={<FoodRequestForm/>} />
       <Route path="/BiteBox/Services" element={<BiteBoxServices/>} />
       <Route path="/BiteBox/Privacy_Policy" element={<PrivacyPolicy/>} />
       <Route path="/BiteBox/Term_of_Service" element={< TermsOfService/>} />
       <Route path="/combo_offer" element={< ComboOffer/>} />
       <Route path="/custom_food" element={< FoodSelector/>} />
       <Route path="/offer_launching" element={< LanuchingOffer/>} />
       <Route path="/lunch_dinner" element={< LunchSection/>} />
       <Route path="/Specialoffer" element={< Specialoffer/>} />
       <Route path="/Special" element={< AllProducts/>} />
       <Route path="/meal/option" element={< MealOption/>} />
       <Route path="/grocery" element={< Grocery/>} />
       <Route path="/bitebox_join" element={< VerifyIdentity/>} />
       <Route path="/homeAdmin" element={< Orders/>} />
       <Route path="/homeAdminPage" element={< Admin/>} />
       <Route path="/homepagefood" element={< AddProductPage/>} />
       <Route path="/edithomeproduct" element={< FoodDetail/>} />
       <Route path="/OrderEdit" element={< OrderList/>} />
       <Route path="/milanfood" element={<MilanFoodDetail/>} />
       <Route path="/pizzalive" element={<PizzaLiveFoodDetai/>} />
       <Route path="/addmilanfood" element={<AddProductMilanPage/>} />
       <Route path="/editchineesfood" element={<EditProductChineesPage/>} />
       {/* <Route path="/editbikanerfood" element={<EditProductbikanerPage/>} />
       <Route path="/addbikanerfood" element={<AddProductBikanerPage/>} /> */}
       <Route path="/addchineesfood" element={<AddProductChineesPage/>} />
 
      </Routes>
     <Footer/>
    </Router>
    </GoogleOAuthProvider>
  );
}

export default App;
