import { useEffect, useState } from 'react'

// Reads a file's real size from the server (Content-Length), so download
// links never show an out-of-date, hard-coded size. Returns "" until known.
export function useFileSize(url) {
  const [size, setSize] = useState('')
  useEffect(() => {
    if (!url) return
    let cancelled = false
    fetch(url, { method: 'HEAD' })
      .then((res) => {
        const bytes = Number(res.headers.get('content-length'))
        if (!cancelled && res.ok && bytes > 0) setSize(formatBytes(bytes))
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [url])
  return size
}

export function formatBytes(bytes) {
  if (bytes >= 1e6) return `${(bytes / 1e6).toFixed(1)} MB`
  return `${Math.max(1, Math.round(bytes / 1e3))} KB`
}
