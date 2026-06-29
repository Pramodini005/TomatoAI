import React, { Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider } from './context/AuthContext'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Skeleton from './components/ui/Skeleton'

// Lazy load pages
const Landing = React.lazy(() => import('./pages/Landing'))
const Predict = React.lazy(() => import('./pages/Predict'))
const Dashboard = React.lazy(() => import('./pages/Dashboard'))
const History = React.lazy(() => import('./pages/History'))
const ModelArchitecture = React.lazy(() => import('./pages/ModelArchitecture'))
const Admin = React.lazy(() => import('./pages/Admin'))
const About = React.lazy(() => import('./pages/About'))
const Contact = React.lazy(() => import('./pages/Contact'))
const NotFound = React.lazy(() => import('./pages/NotFound'))

const Login = React.lazy(() => import('./pages/Login'))

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow pt-16">
              <Suspense fallback={<div className="p-8"><Skeleton className="h-64 w-full" /></div>}>
                <Routes>
                  <Route path="/" element={<Landing />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/predict" element={<Predict />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/history" element={<History />} />
                  <Route path="/model" element={<ModelArchitecture />} />
                  <Route path="/admin" element={<Admin />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
          </div>
          <ToastContainer position="bottom-right" theme="colored" />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
