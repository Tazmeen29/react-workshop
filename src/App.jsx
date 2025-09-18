import React from 'react' 
import Header from './components/Header'
import Slider from './components/Slider'
import Footer from './components/Footer'
import Product from './components/Product'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Register from './pages/Register'
import PageNotFound from './components/PageNotFound'

function App() {
  return (
    <>
      <Router>
        <div className= "container-fluid">
          <div className="row mb-1">
            <div className="col-12">
              <Header />
            </div>
          </div>

          <Routes>
            <Route
              path="/"
              element={
                <>
                  <div className="row mb-1">
                    <div className="col-12">
                      <Slider/>
                    </div>
                  </div>  
                  
                  <div className="container d-flex">
                    <div className="row mb-1">
                      <div className="col-sm-6 col-md-4 col-lg-3">
                        <Product
                          imgSrc='/imgs/r2.png'
                          title="Rings"
                          text="Trendy designs blended with traditional elegance — rings that shine with you."
                          btnText="Explore"
                        />
                      </div>

                      <div className="col-sm-6 col-md-4 col-lg-3">
                        <Product
                          imgSrc='/imgs/chain.png'
                          title="Necklace chain"
                          text="Exquisite chains and necklaces designed to add sparkle to every moment."
                          btnText="Explore"
                        />
                      </div>
                      <div className="col-sm-6 col-md-4 col-lg-3">
                        <Product
                          imgSrc='/imgs/bracelet.png'
                          title="Bracelet"
                          text="Adorn your wrist with elegant bracelets designed for every occasion."
                          btnText="Explore"
                        />
                      </div>
                      <div className="col-sm-6 col-md-4 col-lg-3">
                        <Product
                          imgSrc='/imgs/earing.png'
                          title="Earing"
                          text="From simple studs to dazzling danglers, find earrings for every moment."
                          btnText="Explore"
                        />
                      </div>           
                    </div>  
                  </div>
                </>
              }
          ></Route>
            <Route path="/about" element={<About />}></Route>
            <Route path="/service" element={<Services />}></Route>
            <Route path="/contact" element={<Contact />}></Route>
            <Route path="/login" element={<Login />}></Route>
            <Route path="register" element={<Register />}></Route>
            <Route path="*" element={<PageNotFound />}></Route>

         
          </Routes>

          <div className="row">
            <div className="col-12 px-0">
              <Footer/>
            </div>
          </div>
        </div>

      </Router>
    
    </>
      
  )
}

export default App