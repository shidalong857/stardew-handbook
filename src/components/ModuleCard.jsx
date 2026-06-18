import { Link } from 'react-router-dom'

export default function ModuleCard({ icon, title, description, to }) {
  return (
    <Link
      to={to}
      className="module-card block bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 card-shadow hover:border-farm-green dark:hover:border-dark-green animate-fadeIn"
    >
      <div className="text-4xl mb-3">{icon}</div>
      <h3 className="text-lg font-bold mb-2 text-farm-text dark:text-dark-text">{title}</h3>
      <p className="text-sm text-farm-text2 dark:text-dark-text2">{description}</p>
    </Link>
  )
}
