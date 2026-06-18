import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import Home from './pages/Home.jsx'
import Overview from './pages/Overview.jsx'
import Beginner from './pages/Beginner.jsx'
import Seasons from './pages/Seasons.jsx'
import Birthdays from './pages/Birthdays.jsx'
import Schedule from './pages/Schedule.jsx'
import Crops from './pages/Crops.jsx'
import Skills from './pages/Skills.jsx'
import Fishing from './pages/Fishing.jsx'
import Mining from './pages/Mining.jsx'
import Villagers from './pages/Villagers.jsx'
import Money from './pages/Money.jsx'
import SteamPage from './pages/SteamPage.jsx'
import Recipes from './pages/Recipes.jsx'
import Bundles from './pages/Bundles.jsx'
import Achievements from './pages/Achievements.jsx'
import GingerIsland from './pages/GingerIsland.jsx'
import Casino from './pages/Casino.jsx'
import Notes from './pages/Notes.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 p-4 md:p-6 md:max-w-7xl md:mx-auto w-full">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/overview" element={<Overview />} />
          <Route path="/beginner" element={<Beginner />} />
          <Route path="/seasons" element={<Seasons />} />
          <Route path="/birthdays" element={<Birthdays />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/crops" element={<Crops />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/fishing" element={<Fishing />} />
          <Route path="/mining" element={<Mining />} />
          <Route path="/villagers" element={<Villagers />} />
          <Route path="/money" element={<Money />} />
          <Route path="/steam" element={<SteamPage />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/bundles" element={<Bundles />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/ginger-island" element={<GingerIsland />} />
          <Route path="/casino" element={<Casino />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="text-center py-4 text-sm border-t border-farm-border dark:border-dark-border text-farm-text2 dark:text-dark-text2 mt-8">
        🏡 星露谷物语 游玩手册 v1.0.0
      </footer>
    </div>
  )
}
