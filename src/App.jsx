import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { Home } from './components/HomePages/Home'
import { Contact } from './components/Contact/Contact'
import { Online } from './components/onlinePages/Online'
import { BookPages } from './components/BookSamples/BookPages'
import { FilmWatch } from './components/FilmPages/Filmwatch'
import { TestPages } from './components/TestPages/TestPages'
import { DoctorPage } from './components/DataDoctor/DoctorPage'
import { About } from './components/About/About'

function App() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/haqqimizda' element={<About />} />
        <Route path='/onlinexidmetlər' element={<Online />} />
        <Route path='/kitabtövsiyyeləri' element={<BookPages />} />
        <Route path='/filmtövsiyyeleri' element={<FilmWatch />} />
        <Route path='/testler' element={<TestPages />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/doctor/:id' element={<DoctorPage />} />
      </Routes>
    </div>
  )
}

export { App }
