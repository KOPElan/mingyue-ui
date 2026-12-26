import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { extname, join, resolve } from 'node:path'
import { checkSource, type CheckDiagnostic } from './checker'

export * from './checker'

const DEFAULT_EXTENSIONS = new Set(['.css', '.vue', '.html', '.htm', '.jsx', '.tsx'])
const SKIP_DIRS = new Set(['node_modules', 'dist', '.git', 'coverage'])

export interface CheckDirectoryOptions {
  extensions?: string[]
}

function collectFiles(target: string, exts: Set<string>, out: string[]) {
  if (!existsSync(target)) return
  const st = statSync(target)
  if (st.isFile()) {
    if (exts.has(extname(target).toLowerCase())) {
      out.push(target)
    }
    return
  }
  if (!st.isDirectory()) return
  for (const entry of readdirSync(target, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue
      collectFiles(join(target, entry.name), exts, out)
    } else if (entry.isFile() && exts.has(extname(entry.name).toLowerCase())) {
      out.push(join(target, entry.name))
    }
  }
}

/**
 * Recursively scans files/directories on disk with the MingYue UI guardrail checker.
 */
export function checkDirectory(
  targets: string[],
  options?: CheckDirectoryOptions,
): CheckDiagnostic[] {
  const exts = options?.extensions
    ? new Set(options.extensions.map((e) => (e.startsWith('.') ? e.toLowerCase() : `.${e.toLowerCase()}`)))
    : DEFAULT_EXTENSIONS
  const files: string[] = []
  for (const t of targets) {
    collectFiles(resolve(t), exts, files)
  }
  const diagnostics: CheckDiagnostic[] = []
  for (const file of files) {
    const content = readFileSync(file, 'utf8')
    diagnostics.push(...checkSource(file, content))
  }
  return diagnostics
}

/** Formats diagnostics into a concise, human- & agent-readable report. */
export function formatDiagnostics(diagnostics: CheckDiagnostic[]): string {
  if (diagnostics.length === 0) {
    return '✓ MingYue UI check passed: 0 errors, 0 warnings.'
  }
  const lines: string[] = []
  let errors = 0
  let warnings = 0
  for (const d of diagnostics) {
    if (d.severity === 'error') errors++
    else warnings++
    lines.push(`${d.severity.toUpperCase()} [${d.ruleId}] ${d.file}:${d.line}`)
    lines.push(`  ${d.message}`)
    lines.push(`  Fix: ${d.fix}`)
  }
  lines.push(`\nSummary: ${errors} error(s), ${warnings} warning(s).`)
  return lines.join('\n')
}
