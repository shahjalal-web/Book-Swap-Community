const coverModules = import.meta.glob('../assets/covers/*.jpg', { eager: true, import: 'default' })
const avatarModules = import.meta.glob('../assets/avatars/*.png', { eager: true, import: 'default' })

function buildLookup(modules) {
  const lookup = {}
  Object.entries(modules).forEach(([path, url]) => {
    const filename = path.split('/').pop()
    lookup[filename] = url
  })
  return lookup
}

const covers = buildLookup(coverModules)
const avatars = buildLookup(avatarModules)

export function coverUrl(filename) {
  return covers[filename] || null
}

export function avatarUrl(filename) {
  return avatars[filename] || null
}

export const coverFilenames = Object.keys(covers).sort()
