import { useMemo, useState } from 'react'
import { buzzwords } from './data/buzzwords'
import emptySearchImage from './assets/empty-search.png'
import './App.css'

function normalizeText(text) {
  return text.trim().toLowerCase()
}

function App() {
  const [query, setQuery] = useState('')
  const [selectedTerm, setSelectedTerm] = useState('')
  const trimmedQuery = normalizeText(query)

  const results = useMemo(() => {
    if (!trimmedQuery) {
      return []
    }

    return buzzwords.filter((item) => {
      const searchable = [item.term, ...item.aliases].join(' ').toLowerCase()
      return searchable.includes(trimmedQuery)
    })
  }, [trimmedQuery])

  const visibleEntries = trimmedQuery ? results : buzzwords.slice(0, 12)
  const hasNoResult = trimmedQuery && results.length === 0
  const selectedEntry = visibleEntries.find((item) => item.term === selectedTerm) ?? null
  const statusText = trimmedQuery ? `找到 ${results.length} 个匹配词条` : '精选高频词'

  function handleQueryChange(event) {
    setQuery(event.target.value)
    setSelectedTerm('')
  }

  function handleClear() {
    setQuery('')
    setSelectedTerm('')
  }

  function handleSelectEntry(term) {
    setSelectedTerm(term)
  }

  function handleCloseDetail() {
    setSelectedTerm('')
  }

  return (
    <main className="app-shell">
      <section className="hero-section" aria-labelledby="page-title">
        <div className="hero-copy">
          <p className="eyebrow">互联网黑话翻译器</p>
          <h1 id="page-title">把黑话翻译成能听懂的人话</h1>
          <p className="intro">
            输入一个常见互联网黑话，马上看到它到底想表达什么。只查内置词库，不调用 AI，也不瞎编解释。
          </p>
        </div>

        <div className="hero-demo" aria-hidden="true">
          <div className="demo-panel demo-panel-jargon">
            <span className="demo-label">黑话输入</span>
            <div className="demo-token token-one">颗粒度</div>
            <div className="demo-token token-two">闭环</div>
            <div className="demo-token token-three">拉通</div>
          </div>

          <div className="demo-transform">
            <span className="pulse-dot"></span>
            <span>翻译中</span>
          </div>

          <div className="demo-panel demo-panel-plain">
            <span className="demo-label">人话输出</span>
            <strong>让所有人都能听懂</strong>
            <p>把模糊术语换成清楚、普通、可理解的话。</p>
          </div>
        </div>
      </section>

      <section className="translator-panel" aria-label="黑话查询">
        <label className="search-panel" htmlFor="buzzword-search">
          <span className="field-label">输入黑话词</span>
          <div className="search-row">
            <div className="search-box">
              <span className="search-icon" aria-hidden="true">
                ⌕
              </span>
              <input
                id="buzzword-search"
                type="search"
                value={query}
                onChange={handleQueryChange}
                placeholder="试试：颗粒度、闭环、赋能"
                autoComplete="off"
              />
            </div>
            <button
              type="button"
              className="clear-button"
              onClick={handleClear}
              disabled={!query}
            >
              清空
            </button>
          </div>
        </label>

        <div className="translator-meta" aria-live="polite">
          <span>{statusText}</span>
          <span>本地词库 · 26 个词条</span>
        </div>
      </section>

      <section className="content-section" aria-live="polite">
        <div className="section-heading">
          <h2>{trimmedQuery ? '翻译结果' : '热门黑话'}</h2>
          <p>
            {trimmedQuery
              ? results.length > 0
                ? '下面是最接近的通俗解释。'
                : '词库里还没有这个词。'
              : '先从这些高频词开始，听会时很容易遇到。'}
          </p>
        </div>

        {hasNoResult ? (
          <div className="empty-state">
            <img src={emptySearchImage} alt="" />
            <div>
              <strong>暂未收录“{query.trim()}”</strong>
              <p>第一版只解释内置词库里的词，不调用 AI，也不会编造答案。</p>
            </div>
          </div>
        ) : (
          <div className="dictionary-layout">
            <div className="term-list" aria-label={trimmedQuery ? '匹配词列表' : '热门黑话列表'}>
              {visibleEntries.map((item) => (
                <button
                  className="term-chip"
                  data-active={selectedEntry?.term === item.term}
                  key={item.term}
                  type="button"
                  onClick={() => handleSelectEntry(item.term)}
                >
                  <span>{item.term}</span>
                  <small>{item.aliases[0]}</small>
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {selectedEntry && (
        <div className="detail-overlay" role="presentation" onClick={handleCloseDetail}>
          <article
            aria-labelledby="detail-title"
            aria-modal="true"
            className="detail-dialog"
            role="dialog"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              aria-label="关闭解释卡片"
              className="detail-close"
              type="button"
              onClick={handleCloseDetail}
            >
              ×
            </button>
            <div className="detail-kicker">人话解释</div>
            <h3 id="detail-title">{selectedEntry.term}</h3>
            <p className="explanation">{selectedEntry.explanation}</p>
            <div className="example">
              <span>例句</span>
              <p>{selectedEntry.example}</p>
            </div>
          </article>
        </div>
      )}
    </main>
  )
}

export default App
