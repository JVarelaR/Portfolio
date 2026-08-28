import './App.css'
import { Navbar } from './Components/Navbar'
import { HeroSection } from './HeroSection'
import { AboutMe } from './AboutMe'
import ProjectList from './ProjectList'
import { Contact } from './Contact'

function App() {

  return (
    <>
      <Navbar></Navbar>
      <HeroSection></HeroSection>
      <AboutMe></AboutMe>
      <ProjectList></ProjectList>
      <Contact></Contact>
    </>
  )
}

export default App
