# pi-seq-reads

pi runs all tool calls from one assistant message in parallel. If the model sends
`bash: ./build.sh` and `read: out/result.json` together, the read can run before the
script has written the file, and the model then works from stale or missing contents.

This extension re-registers the built-in `read`, `grep`, `find`, `ls`, `edit` and `write`
tools with `executionMode: "sequential"`. pi runs a batch sequentially, in the order the
model wrote it, whenever any tool in it is sequential. So every batch that touches files
runs one call at a time.

## What stays parallel

- Batches with no file tools, e.g. `bash` + `bash`, `bash` + `web_search`, several `subagent` calls.
- `bash` is not overridden, so it keeps working with extensions that replace it (pi-pause).
  To make bash batches sequential too, add `executionMode: "sequential"` where that bash is registered.

## Install

Add the path to `packages` in `~/.pi/agent/settings.json`:

```json
"packages": ["../../Code/pi-seq-reads"]
```
