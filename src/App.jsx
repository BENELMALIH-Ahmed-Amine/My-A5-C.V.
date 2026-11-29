import { Route, Routes } from 'react-router-dom';
import './App.css'
import DownLoad from './DownLoad';

import Dev_Full2025 from './C.V.s/Dev_Full2025'
import Master2025 from './C.V.s/Master2025'

import TechCard from './Cards/TechCard';
import Slid from './Cards/Slid';

import Taha from './Externals/Taha'

import Alphamissense from './Posters/Alphamissense';

function App() {
  // const downloadPDF = () => {
  //   window.open('http://localhost:3001/generate-pdf');
  // };

  //   document.addEventListener('keydown', (k) => {
  //     if (k == 'g') {
  //       downloadPDF data-html2canvas-ignore="true"
  //     }
  // console.log(k);
  // 
  // })

  return (
    // <div className='C.V. w-full h-[150vh] flex justify-center bg-green-300'>
    // <div className='CARDS w-full h-[650px] flex justify-center'>
    <div className='w-full h-full flex items-center justify-center bg-amber-500'>
      <Routes>
        {/* C. V.s */}
        {/* <Route path='/' element={<Dev_Full2025 />} /> */}
        {/* <Route path='/' element={<Master2025 />} /> */}

        {/* Cards */}
        {/* <Route path='/' element={<TechCard />} /> */}
        {/* <Route path='/' element={<Slid />} /> */}

        {/* Externals */}
        {/* <Route path='/' element={<Taha />} /> */}

        {/* Poesters */}
        <Route path='/' element={<Alphamissense />} />
        <Route path='/' element={<DownLoad />} />

      </Routes>
    </div>
  )
}

export default App
