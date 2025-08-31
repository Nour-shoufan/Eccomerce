import { Navbars  } from './Component/Navbar/Navbars';
import './App.css';
import './input.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Route, Routes ,Outlet} from 'react-router-dom';
import { Footer } from './Component/Footer/Footer';
import { Prodect } from './Component/Home/Prodect';
import { Cart } from './Component/Navbar/Cart';
import { ProductDate } from './api/api';
import { Hero } from './Component/Hero/Hero';
import { Filter } from './Component/Filttring/Filter';
import { Detealse } from './Component/Detealse';
  const Layout= ()=>{
    return(
      <>
       <Navbars/>
         <Outlet/>
         <Footer/>
      </>
         
    )
  
  }

function App() {
 
  
   return(

<Routes>
       <Route path='/' element={<Layout/>}>
      
        <Route index element={<Hero/>}/>
       <Route   path='prodect'
        element={<Prodect/>}></Route>
          
       <Route path='/cart' element={<Cart/>}></Route>
        {/* <Route path='/products/:id' element={Filter}></Route> */}
        {/* <Route path='/de' element={}></Route> */}
        
       </Route>
         <Route path='prodect/:id' element={<Detealse/>}></Route>
     </Routes>
     


   )
     

  
  

 
}

export default App;
