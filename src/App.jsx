import { motion } from 'framer-motion'
import Footer from './components/Footer'
import Resume from './components/Resume'
import Portfolio from './components/Portfolio'
import Hero from './components/Hero'
import About from './components/About'
import Contact from './components/Contact'
import Header from './components/Header'
import Skills from './components/Skills'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

function App() {
  return (
    <div className="min-h-screen text-[#F8FAFC] font-sans selection:bg-[#38BDF8]/30 overflow-x-hidden">

      {/* Main Content Area */}
      <div className="flex flex-col min-h-screen">
        <Header />

        {/* Main Content - Added Top Padding to prevent overlap */}
        <main className="flex-1 pt-24">
            <Hero />
            <About />
            
            <Skills />

            {/* Resume Section */}
            <div className="max-w-7xl mx-auto px-10">
              <Resume />
            </div>

            {/* Portfolio Section */}
            <div className="max-w-7xl mx-auto px-10">
              <Portfolio />
            </div>
            
            {/* Contact Section */}
            <Contact />
            
            <Footer />
        </main>
      </div>
      <ToastContainer />
    </div>
  )
}

export default App
