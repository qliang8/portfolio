import { personal } from '../data.js'

export default function Footer() {
  return (
    <footer>
      <p>
        Designed &amp; built by <a href="#home">{personal.name}</a>{' · '}
        {personal.role}{' · '}
        {new Date().getFullYear()}
      </p>
      <p style={{ marginTop: '.5rem', fontSize: '.8rem' }}>
        Built with React &amp; Vite{' · '}No frameworks, just good tests 😄
      </p>
    </footer>
  )
}
