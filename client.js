// diffnt-plugin Client half (pkg-24)
// Full-screen Diffs view registered in the conversation.view ring.
// This is the value passed as `code.client` to cordis_define.

const CSS = `
.dn-view { display: flex; flex-direction: column; min-height: 100%; font-size: 13px; }
.dn-view-head { display: flex; align-items: center; gap: 10px; padding: 10px 16px; border-bottom: 1px solid rgba(128,128,128,.25); flex-wrap: nowrap; overflow-x: auto; position: sticky; top: 0; z-index: 20; min-height: 45px; box-sizing: border-box; background: #f7f7f8; }
@media (prefers-color-scheme: dark) { .dn-view-head { background: #1c2128; } }
.dn-view-body { display: flex; flex: 1; min-height: 0; }
.dn-tree { width: 280px; flex: 0 0 auto; overflow: auto; padding: 8px; border-right: 1px solid rgba(128,128,128,.2); position: sticky; top: 45px; align-self: flex-start; max-height: calc(100vh - 45px); box-sizing: border-box; background: #f7f7f8; }
@media (prefers-color-scheme: dark) { .dn-tree { background: #1c2128; } }
.dn-content { flex: 1; min-width: 0; overflow: auto; padding: 12px 16px; }
.dn-tree-row { display: flex; align-items: center; gap: 6px; padding: 2px 6px; border-radius: 6px; cursor: pointer; font-size: 12.5px; white-space: nowrap; overflow: hidden; }
.dn-tree-row:hover { background: rgba(128,128,128,.12); }
.dn-tree-row-on { background: rgba(88,166,255,.2); }
.dn-tree-dir { font-weight: 600; }
.dn-tree-arrow { width: 14px; flex: 0 0 auto; display: inline-block; opacity: .6; text-align: center; }
.dn-tree-name { overflow: hidden; text-overflow: ellipsis; }
.dn-chip { display: inline-block; font-size: 9.5px; font-weight: 700; letter-spacing: .05em; padding: 0 5px; border-radius: 999px; margin-left: auto; flex: 0 0 auto; }
.dn-chip-mod { color: #1f6feb; border: 1px solid rgba(31,111,235,.4); }
.dn-chip-add { color: #1a7f37; border: 1px solid rgba(46,160,67,.5); }
.dn-chip-del { color: #cf222e; border: 1px solid rgba(248,81,73,.5); }
.dn-chip-new { color: #953800; border: 1px solid rgba(183,111,0,.5); }
.dn-chip-ren { color: #8250df; border: 1px solid rgba(130,80,223,.5); }
@media (prefers-color-scheme: dark) { .dn-chip-mod { color: #58a6ff; } .dn-chip-add { color: #3fb950; } .dn-chip-del { color: #f85149; } .dn-chip-new { color: #ffa657; } .dn-chip-ren { color: #d2a8ff; } }
.dn-seg { display: inline-flex; border: 1px solid rgba(128,128,128,.4); border-radius: 6px; overflow: hidden; flex: 0 0 auto; }
.dn-seg button { border: 0; background: transparent; color: inherit; padding: 3px 10px; font-size: 11.5px; cursor: pointer; white-space: nowrap; }
.dn-seg-on { background: rgba(88,166,255,.25); font-weight: 600; }
.dn-diff-head { display: flex; flex-direction: column; gap: 6px; margin-bottom: 12px; }
.dn-diff-head-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.dn-file { margin-bottom: 12px; }
.dn-file-head { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11.5px; padding: 4px 8px; border-radius: 6px 6px 0 0; background: rgba(88,166,255,.14); overflow-wrap: anywhere; cursor: pointer; }
.dn-file pre { margin: 0; padding: 6px 8px; border-radius: 0 0 6px 6px; background: rgba(128,128,128,.06); font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11.5px; line-height: 1.45; white-space: pre-wrap; word-break: break-all; }
.dn-add { color: #1a7f37; background: rgba(46,160,67,.14); display: block; }
.dn-del { color: #cf222e; background: rgba(248,81,73,.14); display: block; }
.dn-hunk { color: #0969da; display: block; }
.dn-meta { color: #57606a; display: block; font-weight: 600; }
.dn-ctx { display: block; }
@media (prefers-color-scheme: dark) { .dn-add { color: #3fb950; } .dn-del { color: #f85149; } .dn-hunk { color: #58a6ff; } .dn-meta { color: #8b949e; } }
.dn-sign { opacity: .5; }
.dn-lang { display: inline-block; margin-left: 8px; font-size: 10px; padding: 0 6px; border-radius: 999px; background: rgba(128,128,128,.18); vertical-align: middle; }
.dn-tok-comment { font-style: italic; color: #6a737d; }
.dn-tok-string { color: #0a3069; }
.dn-tok-keyword { color: #cf222e; }
.dn-tok-number { color: #0550ae; }
.dn-tok-fn { color: #8250df; }
.dn-tok-type { color: #953800; }
.dn-tok-punct { opacity: .75; }
@media (prefers-color-scheme: dark) {
.dn-tok-comment { color: #8b949e; }
.dn-tok-string { color: #a5d6ff; }
.dn-tok-keyword { color: #ff7b72; }
.dn-tok-number { color: #79c0ff; }
.dn-tok-fn { color: #d2a8ff; }
.dn-tok-type { color: #ffa657; }
}
.dn-fv { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11.5px; line-height: 1.45; border: 1px solid rgba(128,128,128,.2); border-radius: 6px; overflow: hidden; }
.dn-fv-row { display: flex; white-space: pre-wrap; word-break: break-all; cursor: pointer; }
.dn-fv-row:hover { filter: brightness(.96); }
.dn-fv-gutter { flex: 0 0 44px; text-align: right; padding-right: 8px; opacity: .4; user-select: none; }
.dn-fv-marker { flex: 0 0 16px; text-align: center; user-select: none; opacity: .75; }
.dn-fv-code { flex: 1; min-width: 0; }
.dn-fv-add { background: rgba(46,160,67,.14); }
.dn-fv-add .dn-fv-marker { color: #1a7f37; font-weight: 700; }
.dn-fv-del { background: rgba(248,81,73,.14); }
.dn-fv-del .dn-fv-marker { color: #cf222e; font-weight: 700; }
.dn-fv-target { background: rgba(255, 196, 0, .16); }
@media (prefers-color-scheme: dark) { .dn-fv-add .dn-fv-marker { color: #3fb950; } .dn-fv-del .dn-fv-marker { color: #f85149; } .dn-fv-row:hover { filter: brightness(1.06); } }
.dn-split { border: 1px solid rgba(128,128,128,.2); border-radius: 6px; overflow: hidden; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11.5px; line-height: 1.45; }
.dn-split-head { display: flex; border-bottom: 1px solid rgba(128,128,128,.2); }
.dn-split-head .dn-split-cell { padding: 3px 8px; opacity: .6; font-size: 11px; }
.dn-split-row { display: flex; white-space: pre-wrap; word-break: break-all; cursor: pointer; }
.dn-split-row:hover { filter: brightness(.96); }
.dn-split-cell { flex: 1; min-width: 0; display: flex; }
.dn-split-cell + .dn-split-cell { border-left: 1px solid rgba(128,128,128,.15); }
@media (prefers-color-scheme: dark) { .dn-split-row:hover { filter: brightness(1.06); } }
.dn-btn { border: 1px solid rgba(128,128,128,.45); background: transparent; color: inherit; border-radius: 6px; padding: 4px 12px; cursor: pointer; font-size: 12px; white-space: nowrap; }
.dn-error { border: 1px solid rgba(207,34,46,.45); background: rgba(207,34,46,.08); padding: 8px 10px; border-radius: 6px; font-size: 12px; white-space: pre-wrap; }
.dn-muted { opacity: .6; font-size: 12px; white-space: nowrap; }
.dn-empty { padding: 16px 4px; }
`

// ---- tiny syntax highlighter ----
const KEYWORDS = {
  py: new Set('and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield True False None'.split(' ')),
  c: new Set('auto break case char const continue default do double else enum extern float for goto if inline int long register restrict return short signed sizeof static struct switch typedef union unsigned void volatile while _Bool'.split(' ')),
  js: new Set('async await break case catch class const continue debugger default delete do else export extends finally for function if import in instanceof let new of return static super switch this throw try typeof var void while with yield'.split(' ')),
  sh: new Set('if then elif else fi case esac for select while until do done in function time break continue return exit export readonly local set unset shift trap'.split(' ')),
  go: new Set('break case chan const continue default defer else fallthrough for func go goto if import interface map package range return select struct switch type var'.split(' ')),
  rs: new Set('as async await break const continue dyn else enum extern fn for if impl in let loop match mod move mut pub ref return self Self static struct super trait type unsafe use where while true false'.split(' ')),
  json: new Set('true false null'.split(' ')),
}

const LANG_BY_EXT = {
  c: 'c', h: 'c', cc: 'c', cpp: 'c', py: 'py', pyw: 'py', js: 'js', mjs: 'js', cjs: 'js', jsx: 'js', ts: 'js', tsx: 'js',
  sh: 'sh', bash: 'sh', zsh: 'sh', go: 'go', rs: 'rs', css: 'css', scss: 'css', html: 'html', htm: 'html', json: 'json', md: 'md',
  txt: 'plain', yml: 'plain', yaml: 'plain', toml: 'plain', ini: 'plain', conf: 'plain',
}

function langForPath(path) {
  const m = /\.([A-Za-z0-9]+)$/.exec(path || '')
  const ext = m ? m[1].toLowerCase() : ''
  return LANG_BY_EXT[ext] || 'plain'
}

function langOfHeader(header) {
  const m = /^diff --git a\/(.+?) b\/(.+)$/.exec(header || '')
  let path = ''
  if (m) {
    path = m[2] === '/dev/null' ? m[1] : m[2]
    path = path.replace(/^"/, '').replace(/"$/, '')
  }
  return { lang: langForPath(path), path: path }
}

function tokenizeLine(text, lang, state) {
  const out = []
  let rest = text
  const emit = (t, cls) => { if (t) out.push({ text: t, cls: cls }) }
  while (rest.length > 0) {
    if (state.block) {
      const end = rest.indexOf('*/')
      if (end === -1) { emit(rest, 'tok-comment'); break }
      emit(rest.slice(0, end + 2), 'tok-comment')
      rest = rest.slice(end + 2)
      state.block = false
      continue
    }
    if ((lang === 'py' || lang === 'sh') && rest[0] === '#') { emit(rest, 'tok-comment'); break }
    if (lang === 'md' && rest[0] === '#') { emit(rest, 'tok-comment'); break }
    if (lang === 'css' && rest[0] === '#') {
      const hex = /^#[0-9a-fA-F]{3,8}\b/.exec(rest)
      if (hex) { emit(hex[0], 'tok-number'); rest = rest.slice(hex[0].length); continue }
    }
    if (rest[0] === '/' && rest[1] === '/') { emit(rest, 'tok-comment'); break }
    if (rest[0] === '/' && rest[1] === '*') {
      const end = rest.indexOf('*/', 2)
      if (end === -1) { emit(rest, 'tok-comment'); state.block = true; break }
      emit(rest.slice(0, end + 2), 'tok-comment')
      rest = rest.slice(end + 2)
      continue
    }
    const q = rest[0]
    if (q === '"' || q === "'" || (q === '`' && (lang === 'js' || lang === 'go' || lang === 'md'))) {
      let j = 1
      while (j < rest.length) {
        if (rest[j] === '\\') { j += 2; continue }
        if (rest[j] === q) break
        j++
      }
      const endIdx = j < rest.length ? j + 1 : rest.length
      emit(rest.slice(0, endIdx), 'tok-string')
      rest = rest.slice(endIdx)
      continue
    }
    let m = /^0x[0-9a-fA-F]+|^[0-9]*\.?[0-9]+([eE][+-]?[0-9]+)?/.exec(rest)
    if (m) {
      emit(m[0], 'tok-number')
      rest = rest.slice(m[0].length)
      continue
    }
    m = /^[A-Za-z_$][A-Za-z0-9_$]*/.exec(rest)
    if (m) {
      const word = m[0]
      const kws = KEYWORDS[lang]
      let cls
      if (kws && kws.has(word)) cls = 'tok-keyword'
      else if (/^\s*\(/.test(rest.slice(word.length))) cls = 'tok-fn'
      else if (/^[A-Z]/.test(word)) cls = 'tok-type'
      else cls = undefined
      emit(word, cls)
      rest = rest.slice(word.length)
      continue
    }
    emit(rest[0], /[{}()\[\];,<>=+\-*/%&|!?:.@]/.test(rest[0]) ? 'tok-punct' : undefined)
    rest = rest.slice(1)
  }
  return out
}

function renderSection(section, take, key, onOpenFile) {
  const header = section.header || ''
  const info = langOfHeader(header)
  const state = { block: false }
  const lines = section.lines.slice(0, take)
  const lineEls = []
  let newLine = null
  for (let j = 0; j < lines.length; j++) {
    const line = lines[j]
    if (line.charAt(0) === '\\') {
      lineEls.push(React.createElement('span', { key: j, className: 'dn-meta' }, line + '\n'))
      continue
    }
    const hunk = /^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(line)
    if (hunk) newLine = parseInt(hunk[1], 10)
    const marker = line.charAt(0)
    let lineNo = null
    if (marker === '+' || marker === ' ') lineNo = newLine === null ? null : newLine++
    const base = marker === '+' ? 'dn-add' : marker === '-' ? 'dn-del' : marker === ' ' ? 'dn-ctx' : 'dn-meta'
    const toks = tokenizeLine(line.slice(1), info.lang, state)
    lineEls.push(React.createElement('span', {
      key: j,
      className: base,
      onDoubleClick: lineNo !== null && onOpenFile ? () => onOpenFile(info.path, lineNo) : undefined,
    },
      React.createElement('span', { className: 'dn-sign' }, marker),
      toks.map((t, k) => React.createElement('span', { key: k, className: t.cls ? 'dn-' + t.cls : undefined }, t.text)),
      '\n',
    ))
  }
  return React.createElement('div', { key: key, className: 'dn-file' },
    header ? React.createElement('div', {
      className: 'dn-file-head',
      onDoubleClick: onOpenFile ? () => onOpenFile(info.path, 1) : undefined,
    }, header,
      info.lang !== 'plain' ? React.createElement('span', { className: 'dn-lang' }, info.lang) : null) : null,
    React.createElement('pre', null, lineEls),
  )
}

function splitDiff(text) {
  const sections = []
  let current = null
  const lines = text ? String(text).split('\n') : []
  for (const line of lines) {
    if (line.indexOf('diff --git ') === 0) {
      current = { header: line, lines: [] }
      sections.push(current)
    } else if (current !== null) {
      current.lines.push(line)
    }
  }
  return sections
}

function renderDiffParts(text, onOpenFile) {
  const sections = splitDiff(text)
  let budget = 8000
  const parts = []
  for (let i = 0; i < sections.length && budget > 0; i++) {
    const s = sections[i]
    const take = Math.min(s.lines.length, budget)
    budget -= take
    parts.push(renderSection(s, take, i, onOpenFile))
  }
  return parts
}

// ---- whole-file inline view helpers ----
function parseDiffHunks(text) {
  const hunks = []
  let current = null
  const lines = text ? String(text).split('\n') : []
  for (const line of lines) {
    const m = /^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/.exec(line)
    if (m) {
      current = { oldStart: parseInt(m[1], 10), newStart: parseInt(m[3], 10), ops: [] }
      hunks.push(current)
      continue
    }
    if (!current) continue
    if (line.charAt(0) === '+') current.ops.push({ type: 'add', text: line.slice(1) })
    else if (line.charAt(0) === '-') current.ops.push({ type: 'del', text: line.slice(1) })
    else if (line.charAt(0) === ' ') current.ops.push({ type: 'ctx', text: line.slice(1) })
  }
  return hunks
}

function toLines(text) {
  const lines = text ? String(text).split('\n') : []
  if (lines.length > 0 && lines[lines.length - 1] === '') lines.pop()
  return lines
}

function mergeInline(contentText, hunks, untracked) {
  const contentLines = toLines(contentText)
  if (untracked) {
    return contentLines.map((t, i) => ({ kind: 'add', line: i + 1, text: t }))
  }
  const adds = new Set()
  const dels = new Map()
  for (const h of hunks) {
    let nl = h.newStart
    let pending = []
    for (const op of h.ops) {
      if (op.type === 'del') { pending.push(op.text); continue }
      if (op.type === 'add') adds.add(nl)
      if (pending.length > 0) {
        if (!dels.has(nl)) dels.set(nl, [])
        dels.get(nl).push(...pending)
        pending = []
      }
      nl++
    }
    if (pending.length > 0) {
      if (!dels.has(nl)) dels.set(nl, [])
      dels.get(nl).push(...pending)
    }
  }
  const rows = []
  for (let i = 0; i < contentLines.length; i++) {
    const nl = i + 1
    const before = dels.get(nl)
    if (before) for (const t of before) rows.push({ kind: 'del', line: null, text: t })
    rows.push({ kind: adds.has(nl) ? 'add' : 'ctx', line: nl, text: contentLines[i] })
  }
  const tail = dels.get(contentLines.length + 1)
  if (tail) for (const t of tail) rows.push({ kind: 'del', line: null, text: t })
  return rows
}

function sideBySideRows(oldText, newText, hunks) {
  const oldLines = toLines(oldText)
  const newLines = toLines(newText)
  const rows = []
  let oldPos = 1
  let newPos = 1
  for (const h of hunks) {
    const gapOld = h.oldStart - oldPos
    const gapNew = h.newStart - newPos
    const gap = Math.max(gapOld, gapNew)
    for (let k = 0; k < gap; k++) {
      const ol = oldPos + k < h.oldStart ? oldPos + k : null
      const nl = newPos + k < h.newStart ? newPos + k : null
      rows.push({
        kind: 'ctx',
        oldLine: ol, oldText: ol !== null ? oldLines[ol - 1] : '',
        newLine: nl, newText: nl !== null ? newLines[nl - 1] : '',
      })
    }
    let o = h.oldStart
    let n = h.newStart
    for (const op of h.ops) {
      if (op.type === 'ctx') {
        rows.push({ kind: 'ctx', oldLine: o, oldText: oldLines[o - 1], newLine: n, newText: newLines[n - 1] })
        o++; n++
      } else if (op.type === 'add') {
        rows.push({ kind: 'add', oldLine: null, oldText: '', newLine: n, newText: newLines[n - 1] })
        n++
      } else {
        rows.push({ kind: 'del', oldLine: o, oldText: oldLines[o - 1], newLine: null, newText: '' })
        o++
      }
    }
    oldPos = o
    newPos = n
  }
  const tailOld = oldLines.length - oldPos + 1
  const tailNew = newLines.length - newPos + 1
  const tail = Math.max(tailOld, tailNew)
  for (let k = 0; k < tail; k++) {
    const ol = oldPos + k <= oldLines.length ? oldPos + k : null
    const nl = newPos + k <= newLines.length ? newPos + k : null
    rows.push({
      kind: 'ctx',
      oldLine: ol, oldText: ol !== null ? oldLines[ol - 1] : '',
      newLine: nl, newText: nl !== null ? newLines[nl - 1] : '',
    })
  }
  return rows
}

// ---- file tree: flat pre-order walk with indent guides ----
function statusChip(status) {
  if (!status) return null
  const code = status.charAt(0)
  let cls = 'dn-chip dn-chip-mod'
  if (code === 'A') cls = 'dn-chip dn-chip-add'
  else if (code === 'D') cls = 'dn-chip dn-chip-del'
  else if (code === '?') cls = 'dn-chip dn-chip-new'
  else if (code === 'R' || code === 'C') cls = 'dn-chip dn-chip-ren'
  return React.createElement('span', { className: cls }, code === '?' ? 'new' : code)
}

function buildTree(files) {
  const root = { name: '', dirs: {}, files: [] }
  for (const f of files) {
    const parts = f.path.split('/')
    let node = root
    for (let i = 0; i < parts.length - 1; i++) {
      const seg = parts[i]
      if (!node.dirs[seg]) node.dirs[seg] = { name: seg, dirs: {}, files: [] }
      node = node.dirs[seg]
    }
    node.files.push(f)
  }
  return root
}

function sortedDirNames(dirs) {
  return Object.keys(dirs).sort()
}

function guideStyle(depth) {
  if (depth < 1) return undefined
  const layers = []
  const positions = []
  for (let i = 0; i < depth; i++) {
    layers.push('linear-gradient(rgba(128,128,128,.14), rgba(128,128,128,.14))')
    positions.push((16 + i * 16) + 'px 0')
  }
  return {
    backgroundImage: layers.join(', '),
    backgroundSize: '1px 100%' + ', 1px 100%'.repeat(depth - 1),
    backgroundRepeat: 'no-repeat' + ', no-repeat'.repeat(depth - 1),
    backgroundPosition: positions.join(', '),
  }
}

function Tree(props) {
  const { root, collapsed, selected, onSelect, onToggleDir, onOpenFile } = props
  const rows = []

  const pushDir = (node, depth, prefix) => {
    for (const name of sortedDirNames(node.dirs)) {
      const child = node.dirs[name]
      const childPrefix = prefix ? prefix + '/' + name : name
      const isCollapsed = collapsed.has(childPrefix)
      rows.push({ kind: 'dir', key: 'd' + childPrefix, name: name, prefix: childPrefix, depth: depth, collapsed: isCollapsed })
      if (!isCollapsed) pushDir(child, depth + 1, childPrefix)
    }
    const sorted = node.files.slice().sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0))
    for (const f of sorted) rows.push({ kind: 'file', key: 'f' + f.path, file: f, depth: depth + 1 })
  }
  pushDir(root, 0, '')

  const elements = rows.map((row) => {
    const style = { paddingLeft: 8 + row.depth * 16 }
    const guides = guideStyle(row.depth)
    if (guides) Object.assign(style, guides)
    if (row.kind === 'dir') {
      return React.createElement('div', {
        key: row.key,
        className: 'dn-tree-row dn-tree-dir',
        style: style,
        onClick: () => onToggleDir(row.prefix),
      },
        React.createElement('span', { className: 'dn-tree-arrow' }, row.collapsed ? '▸' : '▾'),
        React.createElement('span', { className: 'dn-tree-name' }, row.name),
      )
    }
    const isSelected = selected === row.file.path
    return React.createElement('div', {
      key: row.key,
      className: 'dn-tree-row' + (isSelected ? ' dn-tree-row-on' : ''),
      style: style,
      onClick: () => onSelect(row.file.path),
      onDoubleClick: onOpenFile ? () => onOpenFile(row.file.path, 1) : undefined,
    },
      React.createElement('span', { className: 'dn-tree-arrow' }, ''),
      React.createElement('span', { className: 'dn-tree-name' }, row.file.path.split('/').pop()),
      statusChip(row.file.status),
    )
  })

  return React.createElement('div', null,
    React.createElement('div', {
      className: 'dn-tree-row' + (selected === null ? ' dn-tree-row-on' : ''),
      style: { paddingLeft: 8 },
      onClick: () => onSelect(null),
    },
      React.createElement('span', { className: 'dn-tree-arrow' }, ''),
      React.createElement('span', { className: 'dn-tree-name' }, 'All changes'),
    ),
    elements,
  )
}

// ---- per-file view: whole file, stacked or side by side ----
function FilePane(props) {
  const { file, diff, content, old, mode, targetLine, onOpenFile, onRefresh } = props
  const lang = langForPath(file)
  const rowRefs = React.useRef(new Map())

  React.useEffect(() => {
    if (targetLine === null || targetLine === undefined) return
    const el = rowRefs.current.get(targetLine)
    if (el && typeof el.scrollIntoView === 'function') el.scrollIntoView({ block: 'center' })
  }, [targetLine, diff, content, old, mode])

  if (!diff || diff.ok !== true) {
    return React.createElement('div', null,
      React.createElement('div', { className: 'dn-error' }, diff && diff.error ? diff.error : 'unknown error'),
      React.createElement('button', { type: 'button', className: 'dn-btn', onClick: onRefresh }, 'Retry'),
    )
  }
  if (!content || content.ok !== true) {
    const parts = renderDiffParts(diff.diff, onOpenFile)
    return React.createElement('div', null,
      React.createElement('div', { className: 'dn-diff-head' },
        React.createElement('div', { className: 'dn-diff-head-row' },
          React.createElement('span', null, file),
          diff.untracked ? React.createElement('span', { className: 'dn-chip dn-chip-new' }, 'untracked') : null,
          React.createElement('button', { type: 'button', className: 'dn-btn', onClick: onRefresh }, 'Refresh'),
        ),
        React.createElement('div', { className: 'dn-muted' }, content && content.error ? 'whole-file view unavailable: ' + content.error : 'whole-file view unavailable'),
      ),
      parts.length === 0
        ? React.createElement('div', { className: 'dn-muted dn-empty' }, 'No changes for this file.')
        : parts,
    )
  }

  const hunks = parseDiffHunks(diff.diff)
  const untracked = diff.untracked === true
  const hasOld = !untracked && old && old.ok === true
  const isSplit = mode === 'split'

  let rows
  if (isSplit) {
    rows = hasOld
      ? sideBySideRows(old.content, content.content, hunks)
      : toLines(content.content).map((t, i) => ({ kind: 'add', oldLine: null, oldText: '', newLine: i + 1, newText: t }))
  } else {
    rows = mergeInline(content.content, hunks, untracked)
  }

  let omitted = 0
  if (rows.length > 6000) {
    omitted = rows.length - 6000
    rows = rows.slice(0, 6000)
  }

  const tokenState = { block: false }

  let body
  if (isSplit) {
    const rowEls = rows.map((row, i) => {
      const jumpLine = row.newLine !== null ? row.newLine : row.oldLine
      const rowCls = 'dn-split-row' + (targetLine !== null && targetLine !== undefined && jumpLine === targetLine ? ' dn-fv-target' : '')
      const cell = (lineNo, text, marker, cls) => React.createElement('div', { className: 'dn-split-cell' + cls },
        React.createElement('span', { className: 'dn-fv-gutter' }, lineNo !== null ? String(lineNo) : ''),
        React.createElement('span', { className: 'dn-fv-marker' }, marker),
        React.createElement('span', { className: 'dn-fv-code' },
          tokenizeLine(text || '', lang, tokenState).map((t, k) => React.createElement('span', { key: k, className: t.cls ? 'dn-' + t.cls : undefined }, t.text)),
        ),
      )
      return React.createElement('div', {
        key: i,
        ref: jumpLine !== null ? (node) => { if (node) rowRefs.current.set(jumpLine, node); else rowRefs.current.delete(jumpLine) } : undefined,
        className: rowCls,
        onDoubleClick: jumpLine !== null && onOpenFile ? () => onOpenFile(file, jumpLine) : undefined,
      },
        cell(row.oldLine, row.oldText, row.kind === 'del' ? '-' : '', row.kind === 'del' ? ' dn-fv-del' : ''),
        cell(row.newLine, row.newText, row.kind === 'add' ? '+' : '', row.kind === 'add' ? ' dn-fv-add' : ''),
      )
    })
    body = React.createElement('div', { className: 'dn-split' },
      React.createElement('div', { className: 'dn-split-head' },
        React.createElement('div', { className: 'dn-split-cell' }, 'old (HEAD)' + (hasOld ? '' : ' — unavailable')),
        React.createElement('div', { className: 'dn-split-cell' }, 'current'),
      ),
      rowEls,
    )
  } else {
    const rowEls = rows.map((row, i) => React.createElement('div', {
      key: i,
      ref: row.line !== null ? (node) => { if (node) rowRefs.current.set(row.line, node); else rowRefs.current.delete(row.line) } : undefined,
      className: 'dn-fv-row' + (row.kind === 'add' ? ' dn-fv-add' : row.kind === 'del' ? ' dn-fv-del' : '') + (targetLine !== null && targetLine !== undefined && row.line === targetLine ? ' dn-fv-target' : ''),
      onDoubleClick: row.line !== null && onOpenFile ? () => onOpenFile(file, row.line) : undefined,
    },
      React.createElement('span', { className: 'dn-fv-gutter' }, row.line !== null ? String(row.line) : ''),
      React.createElement('span', { className: 'dn-fv-marker' }, row.kind === 'add' ? '+' : row.kind === 'del' ? '-' : ''),
      React.createElement('span', { className: 'dn-fv-code' },
        tokenizeLine(row.text, lang, tokenState).map((t, k) => React.createElement('span', { key: k, className: t.cls ? 'dn-' + t.cls : undefined }, t.text)),
      ),
    ))
    body = React.createElement('div', { className: 'dn-fv' }, rowEls)
  }

  return React.createElement('div', null,
    React.createElement('div', { className: 'dn-diff-head' },
      React.createElement('div', { className: 'dn-diff-head-row' },
        React.createElement('span', null, file),
        untracked ? React.createElement('span', { className: 'dn-chip dn-chip-new' }, 'untracked') : null,
        React.createElement('span', { className: 'dn-muted' }, hunks.length === 0 ? 'no changes' : hunks.length + ' hunk' + (hunks.length === 1 ? '' : 's')),
        React.createElement('button', { type: 'button', className: 'dn-btn', onClick: onRefresh }, 'Refresh'),
      ),
      diff.truncated ? React.createElement('div', { className: 'dn-error' }, 'Diff output was truncated.') : null,
    ),
    rows.length === 0
      ? React.createElement('div', { className: 'dn-muted dn-empty' }, 'File is empty.')
      : body,
    omitted > 0 ? React.createElement('div', { className: 'dn-muted dn-empty' }, '… ' + omitted + ' more lines (file too long to render inline)') : null,
  )
}

// ---- full-screen conversation view ----
function DiffView(props) {
  const ws = props.useWorkspaces((s) => ({ items: s.items, recent: s.recentWorkspaceId }))
  const current = props.useSessions((s) => s.current)
  const [filesState, setFilesState] = React.useState({ loading: true, data: null, error: null })
  const [fullState, setFullState] = React.useState({ loading: true, data: null, error: null })
  const [fileState, setFileState] = React.useState(null)
  const [selected, setSelected] = React.useState(null)
  const [mode, setMode] = React.useState('all')
  const [viewMode, setViewMode] = React.useState('stacked')
  const [targetLine, setTargetLine] = React.useState(null)
  const [collapsed, setCollapsed] = React.useState(new Set())

  const items = ws && Array.isArray(ws.items) ? ws.items : []
  let active = null
  if (current !== undefined && current !== null) {
    active = items.find((w) => Array.isArray(w.sessionIds) && w.sessionIds.indexOf(current) !== -1)
  }
  if (active === null && ws) active = items.find((w) => w.workspaceId === ws.recent)
  const path = active && typeof active.path === 'string' ? active.path : null

  const loadFiles = () => {
    setFilesState({ loading: true, data: null, error: null })
    host.call('files.list', { path: path }).then((result) => {
      setFilesState({ loading: false, data: result, error: null })
    }).catch((err) => {
      setFilesState({ loading: false, data: null, error: String(err && err.message ? err.message : err) })
    })
  }

  const loadFull = () => {
    setFullState({ loading: true, data: null, error: null })
    host.call('diff.get', { path: path }).then((result) => {
      setFullState({ loading: false, data: result, error: null })
    }).catch((err) => {
      setFullState({ loading: false, data: null, error: String(err && err.message ? err.message : err) })
    })
  }

  const safe = (promise) => promise.then((r) => r, (e) => ({ ok: false, error: String(e && e.message ? e.message : e) }))

  const loadFile = (file) => {
    setSelected(file)
    setFileState({ path: file, loading: true, diff: null, content: null, old: null, error: null })
    Promise.all([
      safe(host.call('diff.file', { path: path, file: file })),
      safe(host.call('file.read', { path: path, file: file })),
      safe(host.call('file.old', { path: path, file: file })),
    ]).then((results) => {
      setFileState((prev) => (prev && prev.path === file ? { path: file, loading: false, diff: results[0], content: results[1], old: results[2], error: null } : prev))
    })
  }

  React.useEffect(() => {
    loadFiles()
    loadFull()
  }, [path])

  const refresh = () => {
    loadFiles()
    if (selected === null) loadFull()
    else loadFile(selected)
  }

  const openFileAt = (file, line) => {
    setTargetLine(line || 1)
    setSelected(file)
    loadFile(file)
  }

  const fileError = filesState.error || (selected !== null && fileState && fileState.error)

  let treePane
  if (filesState.loading) {
    treePane = React.createElement('div', { className: 'dn-muted dn-empty' }, 'Loading files…')
  } else if (!filesState.data || filesState.data.ok !== true) {
    treePane = React.createElement('div', { className: 'dn-error' }, filesState.data && filesState.data.error ? filesState.data.error : 'failed to list files')
  } else {
    const all = filesState.data.files || []
    const shown = mode === 'changed' ? all.filter((f) => f.status) : all
    treePane = React.createElement(Tree, {
      root: buildTree(shown),
      collapsed: collapsed,
      selected: selected,
      onSelect: (file) => {
        setTargetLine(null)
        if (file === null) { setSelected(null); return }
        setSelected(file)
        loadFile(file)
      },
      onToggleDir: (prefix) => {
        const next = new Set(collapsed)
        if (next.has(prefix)) next.delete(prefix)
        else next.add(prefix)
        setCollapsed(next)
      },
      onOpenFile: openFileAt,
    })
  }

  let contentPane
  if (fileError) {
    contentPane = React.createElement('div', null,
      React.createElement('div', { className: 'dn-error' }, fileError),
      React.createElement('button', { type: 'button', className: 'dn-btn', onClick: refresh }, 'Retry'),
    )
  } else if (selected !== null) {
    if (!fileState || fileState.loading) {
      contentPane = React.createElement('div', { className: 'dn-muted dn-empty' }, 'Loading ' + selected + '…')
    } else {
      contentPane = React.createElement(FilePane, {
        key: selected,
        file: selected,
        diff: fileState.diff,
        content: fileState.content,
        old: fileState.old,
        mode: viewMode,
        targetLine: targetLine,
        onOpenFile: openFileAt,
        onRefresh: refresh,
      })
    }
  } else {
    if (fullState.loading) {
      contentPane = React.createElement('div', { className: 'dn-muted dn-empty' }, 'Loading diff…')
    } else if (!fullState.data || fullState.data.ok !== true) {
      contentPane = React.createElement('div', null,
        React.createElement('div', { className: 'dn-error' }, fullState.data && fullState.data.error ? fullState.data.error : 'unknown error'),
        React.createElement('button', { type: 'button', className: 'dn-btn', onClick: refresh }, 'Retry'),
      )
    } else {
      const data = fullState.data
      const parts = renderDiffParts(data.diff, openFileAt)
      contentPane = React.createElement('div', null,
        React.createElement('div', { className: 'dn-diff-head' },
          React.createElement('div', { className: 'dn-muted' }, data.unborn
            ? 'repo: ' + data.repoRoot + ' · no commits yet (unborn HEAD)'
            : 'repo: ' + data.repoRoot + ' · HEAD: ' + (data.commit.hash || '?') + ' ' + (data.commit.subject || '')),
          React.createElement('div', { className: 'dn-diff-head-row' },
            React.createElement('span', null, data.files.length + ' changed · ' + data.untracked.length + ' untracked'),
            React.createElement('button', { type: 'button', className: 'dn-btn', onClick: refresh }, 'Refresh'),
          ),
          data.unborn ? React.createElement('div', { className: 'dn-muted' }, 'No commits on this branch yet — every file is shown as new versus the empty tree.') : null,
          data.untracked.length > 0 ? React.createElement('div', { className: 'dn-muted' }, 'untracked: ' + data.untracked.join(', ')) : null,
          data.truncated ? React.createElement('div', { className: 'dn-error' }, 'Diff output was truncated.') : null,
          viewMode === 'split' ? React.createElement('div', { className: 'dn-muted' }, 'side-by-side view applies to a selected file — double-click a diff line to jump there.') : null,
        ),
        parts.length === 0
          ? React.createElement('div', { className: 'dn-muted dn-empty' }, data.unborn ? 'The tree is empty.' : 'Working tree matches HEAD (the last commit).')
          : parts,
      )
    }
  }

  return React.createElement('div', { className: 'dn-view' },
    React.createElement('div', { className: 'dn-view-head' },
      React.createElement('span', { className: 'dn-muted' }, 'Files'),
      React.createElement('div', { className: 'dn-seg' },
        React.createElement('button', { className: mode === 'changed' ? 'dn-seg-on' : undefined, onClick: () => setMode('changed') }, 'Changed only'),
        React.createElement('button', { className: mode === 'all' ? 'dn-seg-on' : undefined, onClick: () => setMode('all') }, 'All files'),
      ),
      React.createElement('div', { className: 'dn-seg' },
        React.createElement('button', { className: viewMode === 'stacked' ? 'dn-seg-on' : undefined, onClick: () => setViewMode('stacked') }, 'Stacked'),
        React.createElement('button', { className: viewMode === 'split' ? 'dn-seg-on' : undefined, onClick: () => setViewMode('split') }, 'Side by side'),
      ),
      React.createElement('button', { type: 'button', className: 'dn-btn', onClick: refresh }, 'Refresh'),
      React.createElement('span', { className: 'dn-muted' }, 'double-click a file or diff line to open it'),
    ),
    React.createElement('div', { className: 'dn-view-body' },
      React.createElement('div', { className: 'dn-tree' }, treePane),
      React.createElement('div', { className: 'dn-content' }, contentPane),
    ),
  )
}

return {
  inject: ['slots'],
  apply(ctx) {
    styles.insert(CSS)
    const slots = ctx.slots
    slots.inject('conversation.view', () => slots.register(
      { name: 'conversation.view', id: 'diff', order: 15, label: 'Diffs' },
      (props) => React.createElement(DiffView, props),
    ))
  },
}
