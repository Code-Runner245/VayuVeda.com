import Header from './components/Header'
import Hero from './components/Hero'
import { Services, About, Conditions, Therapies, Steps, Doctor, QuoteBand, FAQ } from './components/Sections'
import Appointment from './components/Appointment'
import { Contact, Footer, FloatingActions } from './components/Contact'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Conditions />
        <Therapies />
        <Steps />
        <Doctor />
        <QuoteBand />
        <Appointment />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  )
}
