import { useEffect, useRef, useState } from 'react'
import { renderAsync } from 'docx-preview'
import { ArrowLeft, Download, Settings2 } from 'lucide-react'

const bundledDocumentUrl = '/resource/other/faster.docx'

export default function FasterDocumentViewer({ navigate, canManageResources = false }) {
  const [document, setDocument] = useState({ fileUrl: bundledDocumentUrl, title: 'Faster.docx', fileName: 'faster.docx' })
  const [sourceWarning, setSourceWarning] = useState('')

  useEffect(() => {
    let active = true
    async function loadManagedDocument() {
      try {
        const response = await fetch('/api/course-content?action=items&section=resources&subjectId=english&resourceKey=faster-english', {
          credentials: 'same-origin',
        })
        const result = await readApiJson(response)
        if (!response.ok) throw new Error(result.error || 'Could not check for an updated Faster English document.')
        const managedDocument = result.items.find(item => item.type === 'docx')
        if (active && managedDocument) {
          setDocument({
            fileUrl: managedDocument.fileUrl,
            title: managedDocument.title,
            fileName: managedDocument.fileName || 'faster.docx',
          })
        }
      } catch (error) {
        console.error('Could not check for the managed Faster English document', error)
        if (active) setSourceWarning('Could not check for an updated document. Showing the bundled Faster.docx instead.')
      }
    }

    void loadManagedDocument()
    return () => { active = false }
  }, [])

  return (
    <div className="content english-resource-page">
      <button className="back-library" onClick={() => navigate('english-faster')}><ArrowLeft size={16} /> Faster English lessons</button>
      <div className="english-document-heading">
        <PageHeading eyebrow="ENGLISH · FASTER ENGLISH" title={document.title} text="Original Faster English document." />
        <div className="english-document-actions">
          {canManageResources && <button className="secondary" onClick={() => navigate('resources')}><Settings2 size={16} /> Manage document</button>}
          <a className="secondary english-document-download" href={document.fileUrl} download={document.fileName}>
            <Download size={16} /> Download DOCX
          </a>
        </div>
      </div>
      {sourceWarning && <p className="english-document-status" role="status">{sourceWarning}</p>}
      <DocxPreview fileUrl={document.fileUrl} title={document.title} />
    </div>
  )
}

export function DocxPreview({ fileUrl, title }) {
  const contentRef = useRef(null)
  const styleRef = useRef(null)
  const [status, setStatus] = useState('loading')
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    let active = true

    async function loadDocument() {
      try {
        const response = await fetch(fileUrl, { signal: controller.signal })
        if (!response.ok) throw new Error(`Could not load ${title} (${response.status}).`)
        contentRef.current?.replaceChildren()
        styleRef.current?.replaceChildren()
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
  }, [fileUrl, title])

  return (
    <>
      <div className="english-document-status" role="status" aria-live="polite">
        {status === 'loading' && 'Loading document…'}
        {status === 'error' && <span className="english-document-error">{errorMessage}</span>}
        {status === 'ready' && 'Document loaded.'}
      </div>
      <div className="english-document-viewer">
        <div ref={styleRef} />
        <div ref={contentRef} />
      </div>
    </>
  )
}

async function readApiJson(response) {
  return response.json()
}

function PageHeading({ eyebrow, title, text }) {
  return <div className="page-heading"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{text && <p>{text}</p>}</div>
}
