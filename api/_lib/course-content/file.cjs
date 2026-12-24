const { ObjectId } = require('mongodb')
const { getDatabase } = require('../database.cjs')
const { handleError, sendJson } = require('../http.cjs')

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    sendJson(res, 405, { error: 'Method not allowed.' })
    return
  }

  try {
    const url = new URL(req.url, 'http://localhost')
    const id = url.searchParams.get('id')
    if (!id || id.length > 64) {
      sendJson(res, 400, { error: 'Choose valid course content.' })
      return
    }
    const { database, contentBucket } = await getDatabase()
    const item = await database.collection('content_items').findOne({ _id: id, status: 'published' })
    if (!item || !['pdf', 'docx'].includes(item.type) || !item.fileId) {
      sendJson(res, 404, { error: 'Course file was not found.' })
      return
    }

    const file = await database.collection('course_content_pdfs.files').findOne({ _id: new ObjectId(item.fileId) })
    if (!file) {
      sendJson(res, 404, { error: 'Course file was not found.' })
      return
    }
    const isDocx = item.type === 'docx'
    const safeName = String(item.fileName || (isDocx ? 'course-content.docx' : 'course-content.pdf')).replace(/["\\\r\n]/g, '_')
    res.setHeader('Content-Type', isDocx
      ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      : 'application/pdf')
    res.setHeader('Content-Disposition', `inline; filename="${safeName}"`)
    res.setHeader('Content-Length', file.length)
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('Cache-Control', isDocx ? 'no-store' : 'public, max-age=60')
    await new Promise((resolve, reject) => {
      const stream = contentBucket.openDownloadStream(file._id)
      stream.once('error', reject)
      res.once('finish', resolve)
      res.once('error', reject)
      stream.pipe(res)
    })
  } catch (error) {
    if (!res.headersSent) handleError(res, error)
    else res.destroy(error)
  }
}
