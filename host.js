// diffnt-plugin Host half (pkg-24)
// Read-only git via the shell service, unconfined per user approval.
// Handlers: diff.get, files.list, diff.file, file.read, file.old.
// This is the value passed as `code.host` to cordis_define.

// ---- git: run read-only commands directly, unconfined (user-approved) ----
async function runGit(shell, workdir, command, timeoutMs, stdoutMaxBytes) {
  let result
  try {
    const spec = shell.resolve({
      command: command,
      workdir: workdir,
      timeoutMs: timeoutMs,
      stdoutMaxBytes: stdoutMaxBytes,
      sandboxPolicy: { mode: 'danger-full-access', workspaceRoot: workdir },
    })
    result = await shell.run(spec)
  } catch (error) {
    return { ok: false, error: String(error && error.message ? error.message : error) }
  }
  const stdout = result.stdout && typeof result.stdout.text === 'string' ? result.stdout.text : ''
  const stderr = result.stderr && typeof result.stderr.text === 'string' ? result.stderr.text : ''
  if (result.timedOut) return { ok: false, error: 'git command timed out' }
  return { ok: true, exitCode: result.exitCode, stdout: stdout, stderr: stderr, truncated: !!(result.stdout && result.stdout.truncated) }
}

const execGit = (shell, workdir, command) => runGit(shell, workdir, command, 20000, 1048576)

function parseStatus(raw) {
  const changed = {}
  const untracked = []
  const lines = raw.split('\n')
  for (const rawLine of lines) {
    const line = rawLine.replace(/\r$/, '')
    if (!line) continue
    const code = line.slice(0, 2)
    let path = line.slice(3)
    const arrow = path.indexOf(' -> ')
    if (arrow !== -1) path = path.slice(arrow + 4)
    if (code === '??') untracked.push(path)
    else changed[path] = code.trim() || 'M'
  }
  return { changed: changed, untracked: untracked }
}

function isSafeRelPath(file) {
  if (typeof file !== 'string') return false
  if (file.length === 0 || file.charAt(0) === '/') return false
  return file.split('/').indexOf('..') === -1
}

// Handlers are registered inside apply: the sandbox has no global `ctx`,
// so services must be captured from the apply argument.
return {
  apply(ctx) {
    const shell = ctx.get('shell')
    const policy = ctx.get('sandboxPolicy')
    const fallbackRoot = policy && typeof policy.workspaceRoot === 'string' ? policy.workspaceRoot : ''
    const fs = ctx.get('fs')

    const resolveWorkdir = (args) => {
      const argPath = args && typeof args.path === 'string' ? args.path.trim() : ''
      const workdir = argPath.length > 0 ? argPath : fallbackRoot
      if (workdir.length === 0) return { ok: false, error: 'no workspace path available' }
      return { ok: true, workdir: workdir }
    }

    harness.handle('diff.get', async (args) => {
      if (shell === undefined) return { ok: false, error: 'the shell service is not available in this harness' }
      const resolved = resolveWorkdir(args)
      if (!resolved.ok) return resolved
      const workdir = resolved.workdir

      const top = await execGit(shell, workdir, 'git rev-parse --show-toplevel')
      if (!top.ok) return { ok: false, error: top.error }
      if (top.exitCode !== 0) return { ok: false, error: 'not a git repository: ' + workdir }
      const repoRoot = top.stdout.trim()

      const log = await execGit(shell, workdir, 'git log -1 --pretty=format:%h%x09%s%x09%ci')
      const status = await execGit(shell, workdir, 'git status --porcelain=v1 --untracked-files=normal')
      const diff = await execGit(shell, workdir, 'git diff HEAD -- .')

      const commit = { hash: '', subject: '', date: '' }
      if (log.ok && log.exitCode === 0) {
        const parts = log.stdout.split('\t')
        commit.hash = parts[0] || ''
        commit.subject = parts[1] || ''
        commit.date = parts[2] || ''
      }

      const files = []
      const untracked = []
      if (status.ok && status.exitCode === 0) {
        const parsed = parseStatus(status.stdout)
        for (const p of Object.keys(parsed.changed)) files.push({ status: parsed.changed[p], path: p })
        for (const p of parsed.untracked) untracked.push(p)
      }

      let diffOutput = diff
      let unborn = false
      if (diff.ok && diff.exitCode !== 0) {
        if (/bad revision 'HEAD'|bad revision "HEAD"|unknown revision 'HEAD'/.test(diff.stderr)) {
          unborn = true
          const empty = await execGit(shell, workdir, 'git hash-object -t tree /dev/null')
          if (!empty.ok) return { ok: false, error: empty.error }
          if (empty.exitCode !== 0) {
            return { ok: false, error: empty.stderr.trim().split('\n')[0] || 'git hash-object failed' }
          }
          const emptyTree = empty.stdout.trim()
          const diff2 = await execGit(shell, workdir, 'git diff ' + emptyTree + ' -- .')
          if (!diff2.ok) return { ok: false, error: diff2.error }
          if (diff2.exitCode !== 0) {
            return { ok: false, error: diff2.stderr.trim().split('\n')[0] || 'git diff failed' }
          }
          diffOutput = diff2
        } else {
          const first = diff.stderr.trim().split('\n')[0]
          return { ok: false, error: first || 'git diff failed (exit ' + diff.exitCode + ')' }
        }
      } else if (!diff.ok) {
        return { ok: false, error: diff.error }
      }

      return {
        ok: true,
        repoRoot: repoRoot,
        workdir: workdir,
        commit: commit,
        files: files,
        untracked: untracked,
        diff: diffOutput.stdout,
        truncated: diffOutput.truncated,
        unborn: unborn,
      }
    })

    harness.handle('files.list', async (args) => {
      if (shell === undefined) return { ok: false, error: 'the shell service is not available in this harness' }
      const resolved = resolveWorkdir(args)
      if (!resolved.ok) return resolved
      const workdir = resolved.workdir

      const top = await execGit(shell, workdir, 'git rev-parse --show-toplevel')
      if (!top.ok) return { ok: false, error: top.error }
      if (top.exitCode !== 0) return { ok: false, error: 'not a git repository: ' + workdir }
      const repoRoot = top.stdout.trim()

      const status = await execGit(shell, workdir, 'git status --porcelain=v1 --untracked-files=all')
      const tracked = await execGit(shell, workdir, 'git ls-files -c')

      const parsed = status.ok && status.exitCode === 0 ? parseStatus(status.stdout) : { changed: {}, untracked: [] }
      const files = []
      const seen = new Set()
      if (tracked.ok && tracked.exitCode === 0) {
        const lines = tracked.stdout.split('\n')
        for (const rawLine of lines) {
          const p = rawLine.replace(/\r$/, '')
          if (!p) continue
          seen.add(p)
          files.push({ path: p, status: parsed.changed[p] || null })
        }
      }
      for (const p of parsed.untracked) {
        if (!seen.has(p)) {
          seen.add(p)
          files.push({ path: p, status: '??' })
        }
      }
      files.sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0))
      return { ok: true, repoRoot: repoRoot, files: files }
    })

    harness.handle('diff.file', async (args) => {
      if (shell === undefined) return { ok: false, error: 'the shell service is not available in this harness' }
      const resolved = resolveWorkdir(args)
      if (!resolved.ok) return resolved
      const workdir = resolved.workdir
      const file = args && typeof args.file === 'string' ? args.file.trim() : ''
      if (!isSafeRelPath(file)) return { ok: false, error: 'invalid file path' }

      const top = await execGit(shell, workdir, 'git rev-parse --show-toplevel')
      if (!top.ok) return { ok: false, error: top.error }
      if (top.exitCode !== 0) return { ok: false, error: 'not a git repository: ' + workdir }
      const repoRoot = top.stdout.trim()

      const status = await execGit(shell, workdir, 'git status --porcelain=v1 --untracked-files=all -- "' + file + '"')
      const st = status.ok && status.exitCode === 0 ? status.stdout.trim() : ''
      if (st.indexOf('??') === 0) {
        const d = await execGit(shell, workdir, 'git diff --no-index --no-color -- /dev/null "' + file + '"')
        if (!d.ok) return { ok: false, error: d.error }
        if (d.stdout === '' && /fatal|error/i.test(d.stderr)) {
          return { ok: false, error: d.stderr.trim().split('\n')[0] || 'cannot read file' }
        }
        return { ok: true, repoRoot: repoRoot, file: file, diff: d.stdout, untracked: true, truncated: d.truncated }
      }

      const d = await execGit(shell, workdir, 'git diff HEAD -- "' + file + '"')
      if (!d.ok) return { ok: false, error: d.error }
      if (d.exitCode !== 0) {
        if (/bad revision 'HEAD'|bad revision "HEAD"|unknown revision 'HEAD'/.test(d.stderr)) {
          const empty = await execGit(shell, workdir, 'git hash-object -t tree /dev/null')
          if (!empty.ok) return { ok: false, error: empty.error }
          if (empty.exitCode !== 0) {
            return { ok: false, error: empty.stderr.trim().split('\n')[0] || 'git hash-object failed' }
          }
          const emptyTree = empty.stdout.trim()
          const d2 = await execGit(shell, workdir, 'git diff ' + emptyTree + ' -- "' + file + '"')
          if (!d2.ok) return { ok: false, error: d2.error }
          if (d2.exitCode !== 0) {
            return { ok: false, error: d2.stderr.trim().split('\n')[0] || 'git diff failed' }
          }
          return { ok: true, repoRoot: repoRoot, file: file, diff: d2.stdout, untracked: false, truncated: d2.truncated }
        }
        const first = d.stderr.trim().split('\n')[0]
        return { ok: false, error: first || 'git diff failed (exit ' + d.exitCode + ')' }
      }
      return { ok: true, repoRoot: repoRoot, file: file, diff: d.stdout, untracked: false, truncated: d.truncated }
    })

    harness.handle('file.read', async (args) => {
      if (fs === undefined) return { ok: false, error: 'the fs service is not available in this harness' }
      const resolved = resolveWorkdir(args)
      if (!resolved.ok) return resolved
      const file = args && typeof args.file === 'string' ? args.file.trim() : ''
      if (!isSafeRelPath(file)) return { ok: false, error: 'invalid file path' }
      try {
        const target = await fs.resolve(file, { cwd: resolved.workdir })
        const info = await fs.stat(target)
        if (info === undefined) return { ok: false, error: 'file not found: ' + file }
        if (info.type === 'directory') return { ok: false, error: 'is a directory: ' + file }
        if (info.type === 'other') return { ok: false, error: 'not a regular file: ' + file }
        if (typeof info.size === 'number' && info.size > 2 * 1024 * 1024) return { ok: false, error: 'file too large to display (over 2 MB)' }
        const content = await fs.readText(target)
        return { ok: true, file: file, content: content }
      } catch (error) {
        return { ok: false, error: String(error && error.message ? error.message : error) }
      }
    })

    harness.handle('file.old', async (args) => {
      if (shell === undefined) return { ok: false, error: 'the shell service is not available in this harness' }
      const resolved = resolveWorkdir(args)
      if (!resolved.ok) return resolved
      const file = args && typeof args.file === 'string' ? args.file.trim() : ''
      if (!isSafeRelPath(file)) return { ok: false, error: 'invalid file path' }
      const d = await execGit(shell, resolved.workdir, 'git show "HEAD:' + file + '"')
      if (!d.ok) return { ok: false, error: d.error }
      if (d.exitCode !== 0) {
        const first = d.stderr.trim().split('\n')[0]
        return { ok: false, error: first || 'no committed version of ' + file }
      }
      return { ok: true, file: file, content: d.stdout }
    })
  },
}
