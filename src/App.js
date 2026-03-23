
import { BrowserRouter, data, Route, Routes } from 'react-router-dom';
import './App.css';
import SignInComponent from './components/SignInComponent';
import SignUpComponent from './components/SignUpComponent';
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.min.js"
import GetproductComponent from './components/GetProductComponent';
import AddProductComponenet from './components/AddProductComponent';
import MakePaymentsComponet from './components/MakePaymentComponent';

function App() {


  return (
    <BrowserRouter>
      <div className="container-fluid">
        <div className="App">
          <header className="App-header">
            <h1>Sokogarden-Buy & Sell Online</h1>
          </header>

          <Routes>
            <Route path='/signup' element={<SignUpComponent />} />
            <Route path='/signin' element={<SignInComponent />} />
            <Route path='/addproduct' element={<AddProductComponenet/>} />
            <Route path='/' element={<GetproductComponent />} />
            <Route path='/makepayment' element={<MakePaymentsComponet/>} />
          </Routes>
        </div>

      </div>
    </BrowserRouter>
  );

}
export default App;
