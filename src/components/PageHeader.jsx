import { Link } from 'react-router-dom'

export default function PageHeader({ icon, title, description }) {
  return (
    <div className="mb-6">
      <Link to="/" className="text-sm text-farm-green dark:text-dark-green hover:underline mb-2 inline-block">
        ← 返回首页
      </Link>
      <div className="flex items-center gap-3">
        <span className="text-3xl">{icon}</span>
        <h1 className="text-2xl md:text-3xl font-bold text-farm-text dark:text-dark-text">{title}</h1>
      </div>
      {description && (
        <p className="mt-2 text-farm-text2 dark:text-dark-text2">{description}</p>
      )}
    </div>
  )
}
