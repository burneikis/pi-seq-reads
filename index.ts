import {
  createEditToolDefinition,
  createFindToolDefinition,
  createGrepToolDefinition,
  createLsToolDefinition,
  createReadToolDefinition,
  createWriteToolDefinition,
  type ExtensionAPI,
} from "@earendil-works/pi-coding-agent";

// pi runs the tool calls of one assistant message in parallel unless any tool in that batch is
// `executionMode: "sequential"`, in which case the whole batch runs in source order. Marking the
// file tools sequential means a read can never race a bash/write/edit sent in the same message.
// bash is left alone (pi-pause owns it), so a batch of only bash calls still runs in parallel.
const FILE_TOOLS = [
  createReadToolDefinition,
  createGrepToolDefinition,
  createFindToolDefinition,
  createLsToolDefinition,
  createEditToolDefinition,
  createWriteToolDefinition,
];

export default function (pi: ExtensionAPI) {
  const cwd = process.cwd();
  for (const create of FILE_TOOLS) {
    const tool = create(cwd);
    pi.registerTool({
      ...tool,
      promptSnippet: tool.promptSnippet,
      promptGuidelines: tool.promptGuidelines,
      executionMode: "sequential",
    });
  }
}
