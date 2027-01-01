export function telecharger(texte, nom, type) {
  const url = URL.createObjectURL(new Blob([texte], { type }))
  Object.assign(document.createElement('a'), { href: url, download: nom }).click()
  setTimeout(() => URL.revokeObjectURL(url), 10000)
}
