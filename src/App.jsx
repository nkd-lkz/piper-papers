import { useState, useMemo } from 'react'
import Navbar from './components/Navbar'
import SearchBar from './components/SearchBar'
import PaperCard from './components/PaperCard'
import Footer from './components/Footer'
import papersData from './data/papers.json'

export default function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTags, setSelectedTags] = useState([])

  // 提取所有唯一标签
  const allTags = useMemo(() => {
    const tagSet = new Set()
    papersData.forEach((paper) => {
      paper.tags.forEach((tag) => tagSet.add(tag))
    })
    return Array.from(tagSet).sort()
  }, [])

  // 切换标签选中状态
  const handleTagToggle = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    )
  }

  // 根据搜索和标签筛选论文
  const filteredPapers = useMemo(() => {
    return papersData.filter((paper) => {
      // 搜索过滤
      const query = searchQuery.toLowerCase()
      const matchesSearch =
        !query ||
        paper.title.toLowerCase().includes(query) ||
        paper.authors.some((a) => a.toLowerCase().includes(query)) ||
        paper.abstract.toLowerCase().includes(query) ||
        (paper.venue && paper.venue.toLowerCase().includes(query))

      // 标签过滤
      const matchesTags =
        selectedTags.length === 0 ||
        selectedTags.some((tag) => paper.tags.includes(tag))

      return matchesSearch && matchesTags
    })
  }, [searchQuery, selectedTags])

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <main className="flex-1">
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          allTags={allTags}
          selectedTags={selectedTags}
          onTagToggle={handleTagToggle}
          totalCount={papersData.length}
          filteredCount={filteredPapers.length}
        />

        {/* Paper Cards Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          {filteredPapers.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPapers.map((paper) => (
                <PaperCard key={paper.id} paper={paper} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
              <h3 className="text-lg font-semibold text-gray-500 mb-1">未找到匹配的论文</h3>
              <p className="text-sm text-gray-400">请尝试更换搜索关键词或清除标签筛选</p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
