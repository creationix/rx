const notes = {
  mars: 'Mars is four UTF-8 bytes. The comma marks a string and 4 gives its length. This value also supplies the text for the pointer.',
  earth: 'The comma marks a string. The 5 says to take five bytes immediately before the comma, spelling “Earth”.',
  pointer: document.querySelector('#detail').textContent,
  array: 'Start here. The semicolon marks an array. The base-64 digit f tells the reader that the array contents occupy the preceding 15 bytes.'
}
const parts = document.querySelectorAll('[data-part]')
for (const part of parts) {
  part.addEventListener('click', () => {
    for (const other of parts) other.setAttribute('aria-pressed', String(other === part))
    document.querySelector('#detail').textContent = notes[part.dataset.part]
  })
}

// On the paired branches the public domains still serve the previous versions.
if (location.hostname === 'rx---revision-site.revision.site') {
  for (const link of document.querySelectorAll('a[href^="https://rx.run/"]')) {
    link.hostname = 'rx-run---revision-port.revision.site'
  }
}
