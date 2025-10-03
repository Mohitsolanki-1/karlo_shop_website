
import './App.css';
import Navbar from './Project/Navbar'; 
import Home from './Project/Home';  
import {Routes, Route, useLocation} from 'react-router-dom'; 
import Products from './Project/Products'; 
import Product from './Project/Product';
import Cart from './Project/Cart';
import About from './Project/About';
import Footer from './Project/Footer';
// import Login from './Project/Login';

function App() {

  const location = useLocation();
  return (
<> 
   <Navbar/> 
        
<Routes>  
  <Route exact path ="/"     element={<Home />} />
 <Route exact path ="/products"    element={<Products/>}/> 
  <Route exact path='/products/:id'  element={<Product />}/>
   <Route exact path='/cart'  element={<Cart />}/> 
  <Route exact path='/about'  element={<About />}/>
  {/* <Route exact path="/login" element={<Login />} />  */}
  {/* <Route exact path='/cart'  element={<Cart />}/> */}

 </Routes>
   {/* </Routes> */}       
   

 {/* Footer hide on Cart page */}
      {location.pathname !== "/cart" && <Footer/>}
    

   

</>
  );
}

export default App;
