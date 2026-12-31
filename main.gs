const PROP = PropertiesService.getScriptProperties().getProperties()

function main() {
  const searched = searchBookmarks()
  console.log(`[main] searched.length = ${searched.length}`)

  const muteDomains = (PROP.MUTE_DOMAINS || '')
    .split(',')
    .map(domain => domain.trim())
    .filter(Boolean)

  // Stop at LAST_EID before filtering so a muted or untagged newest entry still acts as a cursor.
  const recent = []
  for (const bookmark of searched) {
    if (PROP.LAST_EID && String(bookmark.entry.eid) === PROP.LAST_EID) break
    recent.push(bookmark)
  }

  const targets = recent.filter(bookmark => {
    const isMute = muteDomains.some(domain => bookmark.entry.url.includes(domain))
    return (bookmark.comment || '').includes('[あとで読む]') && !isMute
  })
  console.log(`[main] targets.length = ${targets.length}`)

  // Send oldest to newest and abort before updating LAST_EID on failure; Buoy's API is idempotent on retry.
  for (const bookmark of [...targets].reverse()) {
    console.log(JSON.stringify(bookmark))
    if (!addBuoy(bookmark)) {
      throw new Error(`Failed to add bookmark to Buoy: ${bookmark.entry.url}`)
    }
    Utilities.sleep(100)
  }

  if (searched.length === 0) return
  const lastEid = String(searched[0].entry.eid)
  console.log(`[main] lastEid = ${lastEid}`)
  PropertiesService.getScriptProperties().setProperty('LAST_EID', lastEid)
}
