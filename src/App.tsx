import { Route, Routes } from 'react-router'
import Layout from '@/components/Layout'
import { About, Accessibility, NotFound, Privacy, Safety, Terms } from '@/pages/Info'
import Assessment from '@/pages/Assessment'
import CompassPage from '@/pages/CompassPage'
import Contact from '@/pages/Contact'
import Exchange from '@/pages/Exchange'
import Home from '@/pages/Home'
import { ArticlePage, Library } from '@/pages/Library'
import { Network, RegisterOrganization, RegisterProfessional } from '@/pages/Network'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="compass" element={<CompassPage />} />
        <Route path="compass/wellness-assessment" element={<Assessment />} />
        <Route path="compass/resource-library" element={<Library />} />
        <Route path="compass/resource-library/:slug" element={<ArticlePage />} />
        <Route path="wellness-exchange" element={<Exchange />} />
        <Route path="partnership-network" element={<Network />} />
        <Route path="partnership-network/register-organization" element={<RegisterOrganization />} />
        <Route path="partnership-network/register-professional" element={<RegisterProfessional />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="accessibility" element={<Accessibility />} />
        <Route path="safety" element={<Safety />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
