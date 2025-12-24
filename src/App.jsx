import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './Components/Navbar'
import ArticleContent from './Components/ArticleContent'
import Footer from './Components/Footer'
import AnimatedArticle from './Components/Animate'
import ScrollToTop from './Components/ScrollToTop'
import Terbaru from './Components/Terbaru/Terbaru'
import Politik from './Components/Politik/Politik'
import Olahraga from './Components/Olahraga/Olahraga'
import Bisnis from './Components/Bisnis/Bisnis'
import rawData from './json/article.json'




function App() {
  const [listBeritaUpdate, setListBeritaUpdate] = useState([])
  const [listBeritaPolitik, setListBeritaPolitik] = useState([])
  const [listBeritaOlahraga, setListBeritaOlahraga] = useState([])
  const [listBeritaBisnis, setListBeritaBisnis] = useState([])
  const [listBanner, setListBanner] = useState([])
  
  useEffect(() => {
    // Anggap saja kita ambil dari file lokal yang sudah di-import
    setListBeritaUpdate(rawData.update);
  }, [])
  

  useEffect(() => {
    // Anggap saja kita ambil dari file lokal yang sudah di-import
    setListBeritaPolitik(rawData.politik);
  }, [])

  useEffect(() => {
    // Anggap saja kita ambil dari file lokal yang sudah di-import
    setListBeritaBisnis(rawData.bisnis);
  }, [])

  useEffect(() => {
    // Anggap saja kita ambil dari file lokal yang sudah di-import
    setListBeritaOlahraga(rawData.olahraga);
  }, [])

  useEffect(() => {
    // Anggap saja kita ambil dari file lokal yang sudah di-import
    setListBanner(rawData.banner);
  }, [])


  
  return (
    
    
    <Router>
      <ScrollToTop/>
      <Navbar/>
    <Routes>
      <Route path='/' element={
        <AnimatedArticle>
          <Terbaru data={listBeritaUpdate} dataBanner={listBanner}/>
        </AnimatedArticle>
      }/>
        <Route path='/politics' element={
            <Politik data={listBeritaPolitik} dataBanner={listBanner}/>
        }/>
      <Route path='/business' element={
        <>
        <Bisnis data={listBeritaBisnis} dataBanner={listBanner}/>
        </>
      }/>
      <Route path='/sports' element={
        <Olahraga data={listBeritaOlahraga} dataBanner={listBanner}/>
      }/>
      <Route path="/article/:id" element={
        <>
        <ArticleContent/>
        </>
        } />
    </Routes>
<Footer/>
    </Router>
  )
}

export default App
