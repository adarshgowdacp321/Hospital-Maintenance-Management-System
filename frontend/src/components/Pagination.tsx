import React from 'react'

type Props = {
  page: number
  setPage: (p: number) => void
  pageSize: number
  setPageSize: (s: number) => void
  hasNext: boolean
}

export default function Pagination({ page, setPage, pageSize, setPageSize, hasNext }: Props) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1} className="px-3 py-1 rounded bg-slate-100 disabled:opacity-50">Prev</button>
        <span className="text-sm">Page <strong>{page}</strong></span>
        <button onClick={() => setPage(page + 1)} disabled={!hasNext} className="px-3 py-1 rounded bg-slate-100 disabled:opacity-50">Next</button>
      </div>
      <div className="flex items-center gap-2">
        <label className="text-sm text-slate-500">Per page</label>
        <select value={pageSize} onChange={(e) => setPageSize(Number(e.target.value))} className="rounded px-2 py-1 border">
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={50}>50</option>
        </select>
      </div>
    </div>
  )
}
