// Claude Code status line: model name and context window usage with a progress bar.
// Reads the session JSON from stdin and prints a single line.

const BAR_WIDTH = 20
const WARNING_THRESHOLD = 50
const DANGER_THRESHOLD = 80

const COLORS = {
  reset: '\x1b[0m',
  cyan: '\x1b[36m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
}

function pickColor(percentage) {
  if (percentage >= DANGER_THRESHOLD) return COLORS.red
  if (percentage >= WARNING_THRESHOLD) return COLORS.yellow
  return COLORS.green
}

function renderContext(percentage) {
  // used_percentage is null until the first API response
  if (typeof percentage !== 'number') {
    return `${'░'.repeat(BAR_WIDTH)} --%`
  }

  const clamped = Math.min(100, Math.max(0, percentage))
  const filled = Math.round((clamped / 100) * BAR_WIDTH)
  const bar = '█'.repeat(filled) + '░'.repeat(BAR_WIDTH - filled)

  return `${pickColor(clamped)}${bar} ${Math.round(clamped)}%${COLORS.reset}`
}

function renderStatusLine(rawInput) {
  let data = null
  try {
    data = JSON.parse(rawInput)
  } catch {
    // Fall through to the placeholders below
  }

  const model = data?.model?.display_name || 'Unknown model'
  const context = renderContext(data?.context_window?.used_percentage)

  return `${COLORS.cyan}${model}${COLORS.reset} | Context ${context}`
}

let input = ''
process.stdin.setEncoding('utf8')
process.stdin.on('data', (chunk) => {
  input += chunk
})
process.stdin.on('end', () => {
  process.stdout.write(renderStatusLine(input))
})
