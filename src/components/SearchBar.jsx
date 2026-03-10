export default function SearchBar({ searchQuery, onSearchChange, allTags, selectedTags, onTagToggle, totalCount, filteredCount }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Hero Section */}
      <div className="text-center mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
          探索基于松灵 Piper 的科研论文
        </h2>
        <p className="text-gray-500 text-sm sm:text-base">
          共收录 <span className="font-semibold text-blue-600">{totalCount}</span> 篇论文
          {filteredCount !== totalCount && (
            <span>，当前展示 <span className="font-semibold text-blue-600">{filteredCount}</span> 篇</span>
          )}
        </p>
      </div>

      {/* Search Input */}
      <div className="max-w-2xl mx-auto mb-5">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="搜索论文标题、作者、摘要..."
            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-400 transition-shadow"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Tag Filters */}
      <div className="flex flex-wrap justify-center gap-2">
        {allTags.map((tag) => {
          const isSelected = selectedTags.includes(tag)
          return (
            <button
              key={tag}
              onClick={() => onTagToggle(tag)}
              className={`px-3 py-1.5 text-sm rounded-full border transition-all cursor-pointer ${
                isSelected
                  ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                  : 'bg-white text-gray-600 border-gray-300 hover:border-blue-400 hover:text-blue-600'
              }`}
            >
              {tag}
            </button>
          )
        })}
        {selectedTags.length > 0 && (
          <button
            onClick={() => selectedTags.forEach((t) => onTagToggle(t))}
            className="px-3 py-1.5 text-sm rounded-full border border-red-300 text-red-500 hover:bg-red-50 transition-all cursor-pointer"
          >
            清除筛选
          </button>
        )}
      </div>
    </div>
  )
}
