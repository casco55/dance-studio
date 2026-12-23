import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useDocumentMeta } from './hooks/useDocumentMeta'
import { useRevealOnScroll } from './hooks/useRevealOnScroll'
import { useScrollToTop } from './hooks/useScrollToTop'
import { Footer } from './sections/Footer'
import { Header } from './sections/Header'
import { BlogView } from './views/BlogView'
import { ContactView } from './views/ContactView'
import { HomeView } from './views/HomeView'
import { InstructorsView } from './views/InstructorsView'
import { LocationsView } from './views/LocationsView'
import { PricingView } from './views/PricingView'
import { ProgramsView } from './views/ProgramsView'
import { ScheduleView } from './views/ScheduleView'

export function App() {
  const { pathname } = useLocation()

  useRevealOnScroll(pathname)
  useScrollToTop(pathname)
  useDocumentMeta(pathname)

  return (
    <div id="top" className="min-h-screen flex flex-col bg-background text-on-background">
      <Header />
      <main
        key={pathname}
        id="main-content"
        data-testid="main-content"
        className="flex-1 page-content-transition"
      >
        <Routes>
          <Route path="/" element={<HomeView />} />
          <Route path="/programs" element={<ProgramsView />} />
          <Route path="/instructors" element={<InstructorsView />} />
          <Route path="/schedule" element={<ScheduleView />} />
          <Route path="/locations" element={<LocationsView />} />
          <Route path="/pricing" element={<PricingView />} />
          <Route path="/blog" element={<BlogView />} />
          <Route path="/contact" element={<ContactView />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
