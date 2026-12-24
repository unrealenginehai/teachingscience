import { useEffect, useRef, useState } from 'react'
import { renderAsync } from 'docx-preview'
import { ArrowLeft, Download } from 'lucide-react'

export default function FasterDocumentViewer({ navigate }) {
  const contentRef = useRef(null)
  const styleRef = useRef(null)
  const [status, setStatus] = useState('loading')
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    let active = true

    async function loadDocument() {
      try {
        const response = await fetch('/resource/other/faster.docx', { signal: controller.signal })
        if (!response.ok) throw new Error(`Could not load Faster.docx (${response.status}).`)
        await renderAsync(await response.arrayBuffer(), contentRef.current, styleRef.current, { breakPages: true })
        if (active) setStatus('ready')
      } catch (error) {
        if (error.name === 'AbortError') return
        console.error('Faster English document could not be displayed', error)
        if (active) {
          setErrorMessage(error.message || 'The document could not be displayed.')
          setStatus('error')
        }
      }
    }

    void loadDocument()
    return () => {
      active = false
      controller.abort()
    }
  }, [])

  return (
    <div className="content english-resource-page">
      <button className="back-library" onClick={() => navigate('english-resources')}><ArrowLeft size={16} /> All English resources</button>
      <div className="english-document-heading">
        <PageHeading eyebrow="ENGLISH · FASTER ENGLISH" title="Faster.docx" text="Original document preview." />
        <a className="secondary english-document-download" href="/resource/other/faster.docx" download="faster.docx">
          <Download size={16} /> Download DOCX
        </a>
      </div>
      <div className="english-document-status" role="status" aria-live="polite">
        {status === 'loading' && 'Loading document…'}
        {status === 'error' && <span className="english-document-error">{errorMessage}</span>}
        {status === 'ready' && 'Document loaded.'}
      </div>
      <div className="english-document-viewer">
        <div ref={styleRef} />
        <div ref={contentRef} />
      </div>
    </div>
  )
}

function PageHeading({ eyebrow, title, text }) {
  return <div className="page-heading"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{text && <p>{text}</p>}</div>
}
