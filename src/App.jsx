import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Nav, Footer } from './components'
import Home from './pages/Home'
import Events from './pages/Events'
import Vox from './pages/Vox'
import Contact from './pages/Contact'
import { supabase } from './lib/supabase';

async function testConnection() {
    const { data, error } = await supabase
        .from('connection_test')
        .select('*');

    if (error) {
        console.error('Connection failed:', error);
    } else {
        console.log('Connection successful:', data);
    }
}

testConnection();

export default function App() {
  const loc = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [loc.pathname])
  return (<>
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-brand focus:px-4 focus:py-2">Skip to content</a>
    <Nav />
    <AnimatePresence mode="wait">
      <motion.main id="main" key={loc.pathname} initial={{ opacity: 0, filter: 'blur(10px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }}
        exit={{ opacity: 0, filter: 'blur(10px)' }} transition={{ duration: 0.45 }}>
        <Routes location={loc}>
          <Route path="/" element={<Home />} /><Route path="/events" element={<Events />} />
          <Route path="/events/vox" element={<Vox />} /><Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
    <Footer />
  </>)
}
