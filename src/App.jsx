import React from "react";
import {BrowserRouter,Routes,Route,NavLink} from 'react-router-dom';
import Home from "./home";
import Details from "./details";
import Fetch from "./Fetch";
export default function App(){
  return(
<BrowserRouter>
<NavLink to="/" end={true}>Home</NavLink>
<NavLink to="/names" end>Names</NavLink>


<Routes>
<Route path="/" element={<Home />} />
<Route path="names" element={<Fetch />} />
<Route path="names/details/:userId" element={<Details />} />

</Routes>

</BrowserRouter>

  )
}