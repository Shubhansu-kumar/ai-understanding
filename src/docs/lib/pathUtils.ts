export function normalizeRoute(route: string) {
  return route.length === 1 ? route : route.replace(/\/+$/, '')
}

export function toRouteFromSourcePath(sourcePath: string) {
  const pathWithoutExtension = sourcePath.replace(/\.md$/i, '')

  if (pathWithoutExtension === 'README') {
    return '/'
  }

  if (pathWithoutExtension.endsWith('/README')) {
    return `/${pathWithoutExtension.slice(0, -'/README'.length)}`
  }

  return `/${pathWithoutExtension}`
}

export function normalizeDocTarget(target: string, currentSourcePath?: string) {
  const targetWithoutQuotes = stripWrappingQuotes(target.trim())

  if (
    !targetWithoutQuotes ||
    targetWithoutQuotes.startsWith('#') ||
    isExternalTarget(targetWithoutQuotes)
  ) {
    return null
  }

  const [pathWithoutHash] = targetWithoutQuotes.split('#')
  const [pathWithoutQuery] = pathWithoutHash.split('?')

  if (!pathWithoutQuery) {
    return null
  }

  let normalizedTarget = pathWithoutQuery

  if (normalizedTarget.endsWith('/')) {
    normalizedTarget = `${normalizedTarget}README.md`
  } else if (!normalizedTarget.toLowerCase().endsWith('.md')) {
    normalizedTarget = `${normalizedTarget}.md`
  }

  const baseSegments =
    normalizedTarget.startsWith('/') || !currentSourcePath
      ? []
      : dirname(currentSourcePath)
          .split('/')
          .filter(Boolean)
  const targetSegments = normalizedTarget
    .replace(/^\/+/, '')
    .split('/')
    .filter(Boolean)

  return normalizePathSegments([...baseSegments, ...targetSegments]).join('/')
}

export function humanizePathSegment(value: string) {
  return value
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (character) => character.toUpperCase())
}

export function expandTabs(value: string) {
  return value.replace(/\t/g, '  ')
}

export function stripWrappingQuotes(value: string) {
  return value.replace(/^['"]|['"]$/g, '')
}

export function isExternalTarget(target: string) {
  return /^(?:https?:)?\/\//.test(target)
}

function normalizePathSegments(segments: string[]) {
  return segments.reduce<string[]>((normalizedSegments, segment) => {
    if (segment === '.' || segment === '') {
      return normalizedSegments
    }

    if (segment === '..') {
      normalizedSegments.pop()
      return normalizedSegments
    }

    normalizedSegments.push(segment)
    return normalizedSegments
  }, [])
}

function dirname(sourcePath: string) {
  const segments = sourcePath.split('/')

  if (segments.length <= 1) {
    return ''
  }

  return segments.slice(0, -1).join('/')
}
