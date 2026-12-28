
import { ThemeToggle } from './componenets/common/ThemeToggle'

function App() {
 

  return (
   <>
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center">
        <h2>CreatorIQ</h2>
        <ThemeToggle />
      </div>

      <div className="mt-5">
        <h3>Welcome to CreatorIQ</h3>
        <p style={{ color: "var(--text-secondary)" }}>
          Your creator intelligence workspace.
        </p>
      </div>
    </div>
   </>
  )
}

export default App
