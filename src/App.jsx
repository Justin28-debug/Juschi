import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { useState } from "react";
import Home from "./components/Home";
import Products from "./components/Product"
import Header from "./components/Header";
import Footer from "./components/Footer";
import Product_Page from "./components/Product_page";
import Login from "./components/Login";
import Profile from "./components/Profile";
import {AuthProvider} from"./context/AuthProvider"
import { PrivateRoute } from "./context/PrivateRoute";

function App() {
  return (
    <>
      <Router>
        <AuthProvider>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Product_Page />} />
          <Route path="/login" element={<Login />} />
          <Route
              path="/profile"
              element={
                <PrivateRoute>
                  <Profile />
                </PrivateRoute>
              }
            />
        </Routes>
        <Footer />
        </AuthProvider>
      </Router>
    </>
  );
}

export default App;

