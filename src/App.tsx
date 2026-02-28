import React, {useEffect, useState} from 'react';
import {Route, Routes, useSearchParams, useLocation} from 'react-router-dom';
import HomePage from "./pages/HomePage/HomePage";
import NotFound from "./pages/NotFound/NotFound";
import Header from "./components/navigation/header/Header";
import CatalogPage from "./pages/CatalogPage/CatalogPage";
import InformationPage from "./pages/InformationPage/InformationPage";
import QuestionsPage from "./pages/QuestionsPage/QuestionsPage";
import StationsPage from "./pages/StationsPage/StationsPage";
import Footer from "./components/navigation/footer/Footer";
import CarPage from "./pages/CarPage/CarPage";
import NewsPage from "./pages/NewsPage/NewsPage";
import MainModal from "./components/modal/MainModal/MainModal";
import TestDrive from "./components/forms/TestDrive/TestDrive";
import Modals from "./components/modal/Modals";

const App = () => {
    const [searchParams] = useSearchParams()
    const location = useLocation()
     useEffect(() => {
         window.scrollTo(0, 0)
     }, [searchParams.get("page"), location.pathname])

    return (
        <div>
            <Header/>
            <Modals/>
          <Routes>
              <Route path="/" element={<HomePage/>}/>
              <Route path="*" element={<NotFound/>}/>
              <Route path="/catalog" element={<CatalogPage/>}/>
              <Route path="/catalog/:car" element={<CarPage/>}/>
              <Route path="/information" element={<InformationPage/>}/>
              <Route path="/information/:news" element={<NewsPage/>}/>
              <Route path="/questions" element={<QuestionsPage/>}/>
              <Route path="/stations" element={<StationsPage/>}/>
          </Routes>
            <Footer/>
        </div>
    );
};

export default App;