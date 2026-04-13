import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Home from './features/Home/pages/Home.jsx'
import Footer from './components/Footer.jsx'
import UserTerms from './features/Legal/UserTerms.jsx'
import VendorTerms from './features/Legal/UserTerms.jsx'
import UserPrivacy from './features/Legal/UserPrivacy.jsx'
import VendorPrivacy from './features/Legal/VendorPrivacy.jsx'
import DeepLinkRedirect from './features/Home/pages/DeepLinkRedirect.jsx'
import ShopLinkRedirect from './features/Home/pages/ShopLinkRedirect.jsx';


export default function App() {
  return (
    <div>
        <Routes>
          <Route path="/" element={<Home/>}></Route>

          <Route path="/UserTerms" element={<UserTerms/>}></Route>
          <Route path="/VendorTerms" element={<VendorTerms/>}></Route>
          <Route path="/UserPrivacy" element={<UserPrivacy/>}></Route>
          <Route path="/VendorPrivacy" element={<VendorPrivacy/>}></Route>

          <Route path="/:flavor/*" element={<DeepLinkRedirect />} />
          <Route path="/user/*" element={<ShopLinkRedirect />} />

        </Routes>
        <Footer/>
    </div>
  )
}
