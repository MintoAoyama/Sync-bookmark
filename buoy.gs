const DEFAULT_BUOY_API_URL = 'https://buoy.mintoaoyama.com/api/v1/bookmarks'

function buildBuoyPayload(bookmark) {
  const payload = {
    url: bookmark.entry.url,
  }
  if (bookmark.entry.title) {
    payload.title = bookmark.entry.title
  }
  if (bookmark.comment) {
    payload.comment = bookmark.comment
  }
  const timestamp = Number(bookmark.timestamp)
  if (Number.isFinite(timestamp) && timestamp > 0) {
    payload.saved_at = new Date(timestamp * 1000).toISOString()
  }
  return payload
}

function addBuoy(bookmark) {
  const token = (PROP.BUOY_API_TOKEN || '').trim()
  if (!token) {
    throw new Error('BUOY_API_TOKEN is not set in ScriptProperties')
  }

  const endpoint = (PROP.BUOY_API_URL || DEFAULT_BUOY_API_URL).trim()
  const payload = buildBuoyPayload(bookmark)
  console.log(`[addBuoy] url = ${payload.url}`)
  const res = UrlFetchApp.fetch(endpoint, {
    method: 'post',
    contentType: 'application/json',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true,
  })

  const code = res.getResponseCode()
  const body = res.getContentText()
  if (code !== 200 && code !== 201) {
    console.error(`[addBuoy] status = ${code}, body = ${body}`)
    return false
  }
  console.log(`[addBuoy] status = ${code}, body = ${body}`)
  return true
}
