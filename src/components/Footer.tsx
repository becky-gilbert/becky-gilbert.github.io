import { profile } from '../data/profile'
import './Footer.css'

const SOURCE = 'https://github.com/becky-gilbert/becky-gilbert.github.io'
// Worked out once when the page loads. Components should be "pure": the same
// props give the same output, so values like the current date stay outside.
const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer">
      <p>
        © {YEAR} {profile.name}
      </p>
      <p>
        Built with React and Vite. <a href={SOURCE}>View the source on GitHub</a>
      </p>
    </footer>
  )
}
