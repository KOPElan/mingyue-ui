#!/usr/bin/env node
import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { checkDirectory, formatDiagnostics } from '../dist/index.js'

const pkgRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const cmd = args[0]

function printHelp() {
  console.log(`MingYue UI AI CLI (@mingyue-ui/ai)

Usage:
  mingyue-ui check [paths...]                Check CSS/Vue/HTML/JSX files for glass & blur pitfalls
  mingyue-ui init [--dir .] [--target ...]   Install Agent SKILL.md (targets: agents | claude | cursor)
  mingyue-ui llms [--manifest]               Print llms.txt (or manifest.json) to stdout
`)
}

if (!cmd || cmd === '--help' || cmd === '-h') {
  printHelp()
  process.exit(0)
}

if (cmd === 'check') {
  const targets = args.slice(1).filter((a) => !a.startsWith('--'))
  const scanPaths = targets.length > 0 ? targets : ['src']
  const diagnostics = checkDirectory(scanPaths)
  console.log(formatDiagnostics(diagnostics))
  const hasError = diagnostics.some((d) => d.severity === 'error')
  process.exit(hasError ? 1 : 0)
}

if (cmd === 'init') {
  let targetDir = process.cwd()
  let targetKind = 'agents'
  let force = false
  for (let i = 1; i < args.length; i++) {
    if (args[i] === '--dir' && args[i + 1]) {
      targetDir = resolve(args[++i])
    } else if (args[i] === '--target' && args[i + 1]) {
      targetKind = args[++i]
    } else if (args[i] === '--force') {
      force = true
    }
  }

  const skillSrc = resolve(pkgRoot, 'skills/mingyue-ui/SKILL.md')
  const destMap = {
    agents: '.agents/skills/mingyue-ui/SKILL.md',
    claude: '.claude/skills/mingyue-ui/SKILL.md',
    cursor: '.cursor/rules/mingyue-ui.mdc',
  }
  const relDest = destMap[targetKind]
  if (!relDest) {
    console.error(`Unknown target "${targetKind}". Use: agents | claude | cursor`)
    process.exit(1)
  }
  const dest = resolve(targetDir, relDest)
  if (existsSync(dest) && !force) {
    console.error(`Already exists: ${dest} (pass --force to overwrite)`)
    process.exit(1)
  }
  mkdirSync(dirname(dest), { recursive: true })
  copyFileSync(skillSrc, dest)
  console.log(`Installed MingYue UI skill at ${dest}`)
  process.exit(0)
}

if (cmd === 'llms') {
  const useManifest = args.includes('--manifest')
  const file = resolve(pkgRoot, useManifest ? 'manifest.json' : 'llms.txt')
  process.stdout.write(readFileSync(file, 'utf8'))
  process.exit(0)
}

console.error(`Unknown command: ${cmd}`)
printHelp()
process.exit(1)
