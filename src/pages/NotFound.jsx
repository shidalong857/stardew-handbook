import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="text-center py-16 animate-fadeIn">
      <div className="text-6xl mb-4">🔍</div>
      <h1 className="text-2xl font-bold mb-2 text-farm-text dark:text-dark-text">
        页面未找到
      </h1>
      <p className="mb-6 text-farm-text2 dark:text-dark-text2">
        你访问的页面不存在或已被移除
      </p>
      <Link
        to="/"
        className="inline-block px-5 py-2.5 bg-farm-green hover:bg-farm-green/90 text-white rounded-lg transition"
      >
        返回首页
      </Link>
    </div>
  )
}
