import PageHeader from '../components/PageHeader.jsx'
import { recipes } from '../data/recipes.js'

export default function Recipes() {
  return (
    <div className="animate-fadeIn">
      <PageHeader icon="🍳" title="配方大全" description="所有烹饪食谱和工匠制品" />

      <div className="bg-farm-surface dark:bg-dark-surface border border-farm-border dark:border-dark-border rounded-xl p-5 card-shadow">
        <h2 className="text-xl font-bold mb-3 text-farm-text dark:text-dark-text">📖 烹饪食谱与加工品</h2>
        <table>
          <thead><tr><th>名称</th><th>原料</th><th>效果/售价</th><th>制作</th></tr></thead>
          <tbody>
            {recipes.map((r, i) => (
              <tr key={i}>
                <td className="font-bold">{r.name}</td>
                <td>{r.ingredients}</td>
                <td>{r.effect}</td>
                <td className="text-sm text-farm-text2 dark:text-dark-text2">{r.source}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
