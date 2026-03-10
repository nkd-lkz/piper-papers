const GITHUB_REPO_URL = 'https://github.com/nkd-lkz/piper-papers'

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="text-sm text-gray-600">
              <span className="font-semibold text-gray-800">Piper Papers</span> — 松灵 Piper 机械臂科研论文开源合集
            </p>
            <p className="text-xs text-gray-400 mt-1">
              本平台完全开源，欢迎 Fork 后自行维护和扩展
            </p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              GitHub
            </a>
            <span className="text-gray-300">|</span>
            <a
              href={`${GITHUB_REPO_URL}/fork`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
            >
              Fork 此项目
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
