# diffnt-plugin — Diffs view for DeepSeek Harness

A self-contained dynamic Cordis plugin: a full-screen **Diffs** tab in the
conversation view ring with a file tree (changed-only / all-files), whole-file
diff views (stacked or side-by-side against HEAD), syntax highlighting, and
line-accurate jumps from the "All changes" summary.

- `host.js` — the Host half (`code.host` value).
- `client.js` — the Client half (`code.client` value).
- `manifest.json` — the `cordis_define` arguments for the first version.

---

## How dynamic plugins work (read first)

Dynamic Cordis plugins are **session-owned and process-local**: they live only
in the running harness process and are **lost when the harness restarts**.
Installation therefore means two things:

1. Keep these source files somewhere durable (this folder, ideally in git).
2. Load the plugin into a session whenever the harness has (re)started —
   this is two tool calls the harness agent performs for you.

---

## Installation (one-time)

### 1. Put the source somewhere durable

The plugin is plain source — copy the folder anywhere:

```bash
cp -r diffnt-plugin ~/diffnt-plugin        # example: your home directory
cd ~/diffnt-plugin && git init && git add -A \
  && git commit -m "diffnt-plugin source"  # optional: version it
```

No build step, no dependencies — the files are consumed as-is.

### 2. (Optional) Commit it to a repo

```bash
git remote add origin <your-remote-url>
git push -u origin main
```

A solo user can skip the remote; a local git repo or even the bare folder is
enough.

---

## Loading into a session

Open a DeepSeek Harness session whose workspace is (or contains) the plugin
folder, then send the agent this message:

> Define and run the diffnt plugin from the `diffnt-plugin` folder: read
> `host.js` as `code.host` and `client.js` as `code.client`, name it
> "Code Diffs", use plugin kind "new" with idPrefix "diffnt", then activate
> it with cordis_run.

The agent will:

1. Call `cordis_define` (kind `new`, idPrefix `diffnt`) — the host returns a
   `pluginId` (e.g. `diffnt-1`) and a `packageId` (e.g. `pkg-1`).
2. Call `cordis_run` with those ids, mode `run`.
3. Approve the activation when the harness asks (the client half is
   browser code, so first activation requires your approval).
4. Wait for the asynchronous completion notice.

### Verification

After the run completes, the top conversation bar shows the **Diffs** tab
(note: dynamic tabs sort *before* Chat and Trajectory — a platform rule).
Click it: you should see the file tree and the "All changes" diff summary.

- Click a file → whole-file view with inline change markers.
- **Stacked / Side by side** toggle → unified view or old-HEAD | current columns.
- Double-click a diff line in "All changes" → opens that file at the exact line.

---

## Updating the plugin (same session)

Plugin versions are immutable Packages under one Plugin. To ship a change:

1. Edit `host.js` / `client.js` in the folder.
2. Ask the agent:

   > Update the diffnt plugin: define a new Package from the changed
   > `diffnt-plugin/host.js` and `client.js` using plugin kind "existing"
   > with the current pluginId, then cordis_run mode "update".

3. A failed update leaves the old version untouched as
   `currentPackageId` — retry the new Package with `update`, or roll back
   with `run` on the current `packageId`.

**Never overwrite an old Package** — always append a new one.

---

## Requirements

- The session workspace must be a git repository (`git` must be on PATH).
- The host half runs read-only git commands (`rev-parse`, `log`, `status`,
  `diff`, `show`) and passes an explicit `danger-full-access` sandbox policy
  for them (approved during the original build). If your deployment forbids
  that, change the `sandboxPolicy` line in `host.js` — the plugin then uses
  the deployment's default sandbox policy for git.

---

## Troubleshooting

| Symptom | Cause / fix |
| --- | --- |
| `not a git repository` | The active workspace has no `.git` — open a session whose workspace is a git repo. |
| `bad revision 'HEAD'` | The repo has no commits yet; the plugin automatically falls back to an empty-tree diff (all files show as new). |
| Diffs tab missing after a harness restart | Expected — dynamic plugins do not survive restarts; reload it with the load instructions above. |
| Side-by-side shows "old (HEAD) — unavailable" | The file is untracked or the repo is unborn; there is no committed old version. |

---

## Permanent installation (optional, heavier)

To make the plugin survive restarts and load automatically, it must become a
static package in the harness repository: a `packages/extensions/*` web plugin
(tsdown client bundle with a `dsh.client` manifest) plus a host cordis row in
the composition. The agent can scaffold that from these same files on request.
