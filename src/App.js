
import './App.css';
import { BrowserRouter,Link,Route,Routes } from 'react-router-dom';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import Products from './pages/Products';
import Service from './pages/Service';
import Clients from './pages/Clients';
function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <nav>
        <Link to={'/'}>Home  </Link>
        <Link to={'/portfolio'}>portfolio  </Link>
        <Link to={'/product'}>product  </Link>
        <Link to={'/service'}>Service  </Link>
        <Link to={'/clients'}>clients  </Link>
      </nav>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/portfolio' element={<Portfolio/>}/>
         <Route path='/product' element={<Products/>}/>
          <Route path='/service' element={<Service/>}/>
           <Route path='/clients' element={<Clients/>}/>
          </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
