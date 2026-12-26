/**
 * @mingyue-ui/ai — Isomorphic static guardrail checker (zero Node imports).
 * Safe to run both in the Node CLI and directly inside browsers / playgrounds.
 */

export type CheckSeverity = 'error' | 'warning'

export interface CheckRuleMeta {
  id:
    | 'no-backdrop-on-modal-backdrop'
    | 'webkit-backdrop-order'
    | 'no-glass-in-scroll'
    | 'no-nested-glass'
    | 'prefer-semantic-glass'
  severity: CheckSeverity
  summary: string
  fix: string
}

export interface CheckDiagnostic {
  file: string
  line: number
  ruleId: CheckRuleMeta['id']
  severity: CheckSeverity
  message: string
  fix: string
}

export const CHECK_RULES: CheckRuleMeta[] = [
  {
    id: 'no-backdrop-on-modal-backdrop',
    severity: 'error',
    summary: 'Modal and sidebar backdrops must never apply backdrop-filter or backdrop-blur.',
    fix: 'Remove backdrop-filter / backdrop-blur from the backdrop element so child glass dialogs retain full Chromium blur.',
  },
  {
    id: 'webkit-backdrop-order',
    severity: 'error',
    summary: '-webkit-backdrop-filter must be declared before standard backdrop-filter.',
    fix: 'Declare -webkit-backdrop-filter immediately before backdrop-filter with the same value.',
  },
  {
    id: 'no-glass-in-scroll',
    severity: 'error',
    summary: 'Avoid .my-glass / <MyGlass> / v-my-glass inside overflow scrolling containers.',
    fix: 'Replace with zero-blur .my-capsule / <MyCapsule>, or render floating overlays via <Teleport to="body">.',
  },
  {
    id: 'no-nested-glass',
    severity: 'error',
    summary: 'Avoid nesting .my-glass / <MyGlass> inside another glass ancestor.',
    fix: 'Keep glass surfaces as siblings (e.g. .my-window-glass-bg) or Teleport overlays to body.',
  },
  {
    id: 'prefer-semantic-glass',
    severity: 'warning',
    summary: 'Avoid raw Tailwind backdrop-blur + hardcoded bg-white/ or bg-black/ utilities.',
    fix: 'Use .my-glass, .my-popover, or .my-capsule so dark and light themes stay consistent.',
  },
]

const VOID_TAGS = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'param',
  'source',
  'track',
  'wbr',
  'path',
  'circle',
  'rect',
  'line',
  'stop',
])

const RULE_BY_ID = new Map(CHECK_RULES.map((r) => [r.id, r]))

function pushDiag(
  out: CheckDiagnostic[],
  file: string,
  line: number,
  ruleId: CheckRuleMeta['id'],
  lines: string[],
  customMessage?: string,
) {
  const prevLine = line >= 2 ? lines[line - 2] ?? '' : ''
  const curLine = lines[line - 1] ?? ''
  if (
    prevLine.includes('mingyue-ui-disable-next-line') ||
    curLine.includes('mingyue-ui-disable-line')
  ) {
    return
  }
  const meta = RULE_BY_ID.get(ruleId)!
  out.push({
    file,
    line,
    ruleId,
    severity: meta.severity,
    message: customMessage ?? meta.summary,
    fix: meta.fix,
  })
}

function stripCssCommentsPreserveLines(src: string): string {
  return src.replace(/\/\*[\s\S]*?\*\//g, (match) => match.replace(/[^\n]/g, ' '))
}

function stripHtmlCommentsPreserveLines(src: string): string {
  return src.replace(/<!--[\s\S]*?-->/g, (match) => match.replace(/[^\n]/g, ' '))
}

function lineNumberAt(text: string, index: number): number {
  let line = 1
  for (let i = 0; i < index && i < text.length; i++) {
    if (text.charCodeAt(i) === 10) line++
  }
  return line
}

function checkCssChunk(
  file: string,
  css: string,
  baseLineOffset: number,
  allLines: string[],
  out: CheckDiagnostic[],
) {
  const cleaned = stripCssCommentsPreserveLines(css)
  // Scan CSS rule blocks (skip @media/@layer outer braces by matching innermost non-nested blocks)
  const blockRegex = /([^{};]+)\{([^{}]*)\}/g
  let match: RegExpExecArray | null
  while ((match = blockRegex.exec(cleaned)) !== null) {
    const selector = (match[1] ?? '').trim()
    const body = match[2] ?? ''
    const bodyStart = match.index + (match[0].indexOf('{') + 1)

    const stdMatch = /(?:^|[\s;])backdrop-filter\s*:\s*([^;]+)/i.exec(body)
    if (!stdMatch) continue

    const stdValue = (stdMatch[1] ?? '').trim().toLowerCase()
    const isBlurActive = stdValue !== 'none' && stdValue !== 'initial' && stdValue !== 'unset'
    const stdLine = baseLineOffset + lineNumberAt(cleaned, bodyStart + stdMatch.index) - 1

    if (
      isBlurActive &&
      /\.(my-modal-backdrop|ui-modal-backdrop|my-sidebar-backdrop)\b/.test(selector)
    ) {
      pushDiag(
        out,
        file,
        stdLine,
        'no-backdrop-on-modal-backdrop',
        allLines,
        `Selector "${selector}" applies backdrop-filter (${stdValue}) on a backdrop layer.`,
      )
    }

    if (isBlurActive) {
      const webkitMatch = /(?:^|[\s;])-webkit-backdrop-filter\s*:\s*([^;]+)/i.exec(body)
      if (!webkitMatch || webkitMatch.index > stdMatch.index) {
        pushDiag(
          out,
          file,
          stdLine,
          'webkit-backdrop-order',
          allLines,
          webkitMatch
            ? `In "${selector}", -webkit-backdrop-filter must appear before backdrop-filter.`
            : `In "${selector}", missing -webkit-backdrop-filter before backdrop-filter.`,
        )
      }
    }
  }
}

interface TagFrame {
  tag: string
  isGlass: boolean
  isScroll: boolean
  isTeleport: boolean
}

function checkTemplateChunk(
  file: string,
  markup: string,
  baseLineOffset: number,
  allLines: string[],
  out: CheckDiagnostic[],
) {
  const cleaned = stripHtmlCommentsPreserveLines(markup)
  const tagRegex = /<\/?([A-Za-z][A-Za-z0-9-]*)((?:"[^"]*"|'[^']*'|[^'">])*?)(\/?)>/g
  const stack: TagFrame[] = []
  let match: RegExpExecArray | null

  while ((match = tagRegex.exec(cleaned)) !== null) {
    const raw = match[0]
    const tag = match[1] ?? ''
    const lowerTag = tag.toLowerCase()
    const attrs = match[2] ?? ''
    const selfClosing = match[3] === '/' || VOID_TAGS.has(lowerTag)
    const isClosing = raw.startsWith('</')
    const line = baseLineOffset + lineNumberAt(cleaned, match.index) - 1

    if (isClosing) {
      for (let i = stack.length - 1; i >= 0; i--) {
        if (stack[i]!.tag === lowerTag) {
          stack.splice(i)
          break
        }
      }
      continue
    }

    // Rule: no-backdrop-on-modal-backdrop in template classes / inline style
    const isBackdrop = /\b(my-modal-backdrop|ui-modal-backdrop|my-sidebar-backdrop)\b/.test(attrs)
    const hasBackdropBlurClass = /\bbackdrop-blur(?:-[\w[\].]+)?\b/.test(attrs)
    const hasInlineBackdropFilter = /backdrop-filter\s*:\s*(?!none\b)/i.test(attrs)
    if (isBackdrop && (hasBackdropBlurClass || hasInlineBackdropFilter)) {
      pushDiag(
        out,
        file,
        line,
        'no-backdrop-on-modal-backdrop',
        allLines,
        `Element <${tag}> mixes backdrop scrim with backdrop blur.`,
      )
    }

    // Rule: prefer-semantic-glass (raw Tailwind backdrop-blur + hardcoded bg-white/ or bg-black/)
    if (hasBackdropBlurClass && /\bbg-(?:white|black)\/\d+/.test(attrs)) {
      pushDiag(out, file, line, 'prefer-semantic-glass', allLines)
    }

    const isTeleport = lowerTag === 'teleport'
    const isGlass =
      lowerTag === 'myglass' ||
      /\bmy-glass\b/.test(attrs) ||
      /\bv-my-glass\b/.test(attrs) ||
      /\bdata-my-glass\b/.test(attrs)
    const isScroll =
      /\boverflow-y-auto\b/.test(attrs) ||
      /\boverflow-auto\b/.test(attrs) ||
      /overflow(?:-y)?\s*:\s*(?:auto|scroll)/i.test(attrs)

    // Determine effective ancestors (stop at nearest Teleport / createPortal boundary)
    let insideScroll = false
    let insideGlass = false
    for (let i = stack.length - 1; i >= 0; i--) {
      const f = stack[i]!
      if (f.isTeleport) break
      if (f.isScroll) insideScroll = true
      if (f.isGlass) insideGlass = true
    }

    if (isGlass && insideScroll) {
      pushDiag(
        out,
        file,
        line,
        'no-glass-in-scroll',
        allLines,
        `<${tag}> uses Liquid Glass inside an overflow scrolling container.`,
      )
    } else if (isGlass && insideGlass) {
      pushDiag(
        out,
        file,
        line,
        'no-nested-glass',
        allLines,
        `<${tag}> nests Liquid Glass inside another glass ancestor.`,
      )
    }

    if (!selfClosing) {
      stack.push({ tag: lowerTag, isGlass, isScroll, isTeleport })
    }
  }
}

/**
 * Checks a single file's source text against all MingYue UI optical & accessibility guardrails.
 */
export function checkSource(file: string, content: string): CheckDiagnostic[] {
  const out: CheckDiagnostic[] = []
  const lines = content.split(/\r?\n/)
  const lowerFile = file.toLowerCase()

  if (lowerFile.endsWith('.css')) {
    checkCssChunk(file, content, 1, lines, out)
    return out
  }

  if (lowerFile.endsWith('.vue')) {
    const templateMatch = /<template(?:\s[^>]*)?>([\s\S]*?)<\/template>/i.exec(content)
    if (templateMatch) {
      const tplStart = templateMatch.index + templateMatch[0].indexOf('>') + 1
      checkTemplateChunk(file, templateMatch[1] ?? '', lineNumberAt(content, tplStart), lines, out)
    }
    const styleRegex = /<style(?:\s[^>]*)?>([\s\S]*?)<\/style>/gi
    let sm: RegExpExecArray | null
    while ((sm = styleRegex.exec(content)) !== null) {
      const start = sm.index + sm[0].indexOf('>') + 1
      checkCssChunk(file, sm[1] ?? '', lineNumberAt(content, start), lines, out)
    }
    return out
  }

  if (
    lowerFile.endsWith('.html') ||
    lowerFile.endsWith('.htm') ||
    lowerFile.endsWith('.jsx') ||
    lowerFile.endsWith('.tsx')
  ) {
    const styleRegex = /<style(?:\s[^>]*)?>([\s\S]*?)<\/style>/gi
    let sm: RegExpExecArray | null
    while ((sm = styleRegex.exec(content)) !== null) {
      const start = sm.index + sm[0].indexOf('>') + 1
      checkCssChunk(file, sm[1] ?? '', lineNumberAt(content, start), lines, out)
    }
    checkTemplateChunk(file, content, 1, lines, out)
  }

  return out
}
