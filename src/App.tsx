import { MotionConfig } from 'framer-motion'
import { ProjectShowcasePage } from './components/ProjectShowcasePage'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ProjectShowcasePage />
    </MotionConfig>
  )
}

export default App
