/**
 * One entry per tested page of https://docs.copilotkit.ai/react-native/deepagents, in sidebar
 * order (in-content pages last). docUrl, demoUrl and the filename are derived from project.config.ts.
 * The route is the mirror's query (`?page=<id>`): actions/android.actions.ts opens that page's screen
 * on the emulator (copilotqa://page/<id>) and the demo window (actions/android-mirror.ts) shows it.
 * Prompts, send labels and extra steps come from tools/probe-prompts.json at take time.
 * WebMCP was never registered (a no-op on React Native); its page is gone since 2026-12-13. Sub-agents is doc-only (the page has no
 * Deep Agents code), filmed as the doc read.
 */
import { definePages } from '../core/types';

/** Registered but not recorded, with the reason printed on every run. */
export const SKIP_RECORDING: Record<string, string> = {
  "subagents": "page says \"Not available for Langchain DeepAgents yet\".",
};

export const PAGES = definePages([
  {
    id: 'quickstart', look: 'b', shape: 'doc', name: 'Quickstart', videoName: 'Quickstart',
    docPath: '', route: '?page=quickstart',
    ideFile: 'MyCopilotApp/package.json', startLine: 1, endLine: 64,
    extraTabs: [
      { filePath: 'MyCopilotApp/index.js', startLine: 1, endLine: 8 },
      { filePath: 'MyCopilotApp/server.ts', startLine: 1, endLine: 26 },
      { filePath: 'MyCopilotApp/pages/quickstart/App.tsx', startLine: 1, endLine: 16 },
      { filePath: 'MyCopilotApp/pages/quickstart/src/ChatScreen.tsx', startLine: 1, endLine: 82 },
    ],
    findingFlow: 'v2', // AUTORECORDER §2c: v2 finding flow (rollout 2026-12-07)
    prompt: 'Tell me in one sentence what you can help with.',
  },
  {
    id: 'prebuilt-components', name: 'Prebuilt Components', videoName: 'PrebuiltComponents',
    docPath: 'prebuilt-components', route: '?page=prebuilt-components',
    ideFile: 'MyCopilotApp/pages/prebuilt-components/App.tsx', startLine: 1, endLine: 19,
    prompt: 'What can you do? Answer in one sentence.',
  },
  {
    id: 'markdown', name: 'Markdown Rendering', videoName: 'Markdown',
    docPath: 'custom-look-and-feel/markdown', route: '?page=markdown',
    ideFile: 'MyCopilotApp/pages/markdown/src/AssistantBubble.tsx', startLine: 1, endLine: 18,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/markdown/src/ChatScreen.tsx', startLine: 1, endLine: 49 },
      { filePath: 'MyCopilotApp/pages/markdown/App.tsx', startLine: 1, endLine: 17 },
    ],
    prompt: 'Give me a short markdown list of three fruits with one bold word.',
  },
  {
    id: 'headless-ui', name: 'Headless UI', videoName: 'HeadlessUI',
    docPath: 'custom-look-and-feel/headless-ui', route: '?page=headless-ui',
    ideFile: 'MyCopilotApp/pages/headless-ui/src/ChatScreen.tsx', startLine: 1, endLine: 130,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/headless-ui/src/Suggestions.tsx', startLine: 1, endLine: 13 },
      { filePath: 'MyCopilotApp/pages/headless-ui/src/WeatherTool.tsx', startLine: 1, endLine: 37, addedText: ['// Weather tool and card added for this demo, not in the doc (HARNESS).', '// The doc says to register a renderer for one of your tools, but gives no tool to do it with.'] },
      { filePath: 'MyCopilotApp/pages/headless-ui/App.tsx', startLine: 1, endLine: 21, addedText: ['<WeatherTool />'] },
    ],
    prompt: 'Say hello in one short sentence.',
  },
  {
    id: 'multimodal', name: 'Multimodal Attachments', videoName: 'MultimodalAttachments',
    docPath: 'multimodal-attachments', route: '?page=multimodal',
    ideFile: 'MyCopilotApp/pages/multimodal/src/ChatScreen.tsx', startLine: 1, endLine: 71,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/multimodal/App.tsx', startLine: 1, endLine: 17 },
    ],
    prompt: 'What is in this picture?',
  },
  {
    id: 'frontend-tools', name: 'Frontend Tools', videoName: 'FrontendTools',
    docPath: 'frontend-tools', route: '?page=frontend-tools',
    ideFile: 'MyCopilotApp/pages/frontend-tools/src/TaskScreen.tsx', startLine: 1, endLine: 26,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/frontend-tools/App.tsx', startLine: 1, endLine: 18 },
      { filePath: 'backend/frontend_tools.py', startLine: 1, endLine: 26 },
    ],
    prompt: 'Show only open tasks.',
  },
  {
    id: 'tool-based', name: 'Components as Tools', videoName: 'ComponentsAsTools',
    docPath: 'generative-ui/tool-based', route: '?page=tool-based',
    ideFile: 'MyCopilotApp/pages/tool-based/src/BarChart.tsx', startLine: 1, endLine: 39,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/tool-based/src/ChatScreen.tsx', startLine: 1, endLine: 14 },
      { filePath: 'backend/frontend_tools.py', startLine: 1, endLine: 26 },
    ],
    prompt: 'Show me a bar chart of quarterly sales.',
  },
  {
    id: 'tool-rendering', name: 'Tool Call Rendering', videoName: 'ToolCallRendering',
    docPath: 'generative-ui/tool-rendering', route: '?page=tool-rendering',
    ideFile: 'MyCopilotApp/pages/tool-rendering/src/WeatherCard.tsx', startLine: 1, endLine: 34,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/tool-rendering/src/ToolCallCard.tsx', startLine: 1, endLine: 20 },
      { filePath: 'backend/tool_rendering.py', startLine: 1, endLine: 17 },
    ],
    prompt: 'What is the weather in San Francisco?',
  },
  {
    id: 'state-rendering', look: 'b', name: 'State Rendering', videoName: 'StateRendering',
    findingFlow: 'v2', // AUTORECORDER §2c: v2 finding flow (rollout 2026-12-08)
    shape: 'doc', // AUTORECORDER §2b shape A: doc + evidence only
    docPath: 'generative-ui/state-rendering', route: '?page=state-rendering',
    ideFile: 'MyCopilotApp/pages/state-rendering/src/ResearchProgress.tsx', startLine: 1, endLine: 29,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/state-rendering/App.tsx', startLine: 1, endLine: 17 },
      { filePath: 'backend/shared_state.py', startLine: 1, endLine: 26 },
    ],
    prompt: 'Write a short report on electric cars.',
  },
  {
    id: 'shared-state', look: 'b', shape: 'doc', name: 'Shared State', videoName: 'SharedState',
    findingFlow: 'v2', // AUTORECORDER §2c: v2 finding flow (rollout 2026-12-08)
    docPath: 'shared-state', route: '?page=shared-state',
    ideFile: 'MyCopilotApp/pages/shared-state/src/NotesCard.tsx', startLine: 1, endLine: 34,
    extraTabs: [
      { filePath: 'backend/shared_state.py', startLine: 1, endLine: 26 },
    ],
    prompt: 'Remember that I like hiking.',
  },
  {
    id: 'rendering-in-app', look: 'b', shape: 'doc', findingFlow: 'v2', // AUTORECORDER §2b shape A: doc + evidence only
    name: 'Render agent state in your app', videoName: 'RenderingInApp',
    docPath: 'shared-state/rendering-in-app', route: '?page=rendering-in-app',
    ideFile: 'MyCopilotApp/pages/rendering-in-app/src/TaskBoard.tsx', startLine: 1, endLine: 59,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/rendering-in-app/App.tsx', startLine: 1, endLine: 24 },
    ],
    prompt: 'Which tasks on the board are done right now?', // the app toggles "Build a prototype" to done first (tools/probe-prompts.json before), so only the current board state gives the answer
  },
  {
    id: 'state-streaming', look: 'b', name: 'State Streaming', videoName: 'StateStreaming',
    findingFlow: 'v2', // AUTORECORDER §2c: v2 finding flow (rollout 2026-12-08)
    shape: 'doc', // AUTORECORDER §2b shape A: doc + evidence only
    docPath: 'shared-state/streaming', route: '?page=state-streaming',
    ideFile: 'MyCopilotApp/pages/state-streaming/src/DocumentView.tsx', startLine: 1, endLine: 19,
    extraTabs: [
      { filePath: 'backend/state_streaming.py', startLine: 1, endLine: 63 },
    ],
    prompt: 'Write a short poem about the sea.',
  },
  {
    id: 'agent-readonly', name: 'Agent Read-Only Context', videoName: 'AgentReadonly',
    docPath: 'shared-state/agent-readonly', route: '?page=agent-readonly',
    ideFile: 'MyCopilotApp/pages/agent-readonly/src/ProfileScreen.tsx', startLine: 1, endLine: 28,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/agent-readonly/App.tsx', startLine: 1, endLine: 27, addedText: ['useState("', '{/* HARNESS: name field'] },
      { filePath: 'backend/frontend_tools.py', startLine: 1, endLine: 26 },
    ],
    prompt: 'What is my name?',
  },
  {
    id: 'human-in-the-loop', look: 'b', shape: 'doc', name: 'HITL Overview', videoName: 'HumanInTheLoop',
    docPath: 'human-in-the-loop', route: '?page=human-in-the-loop',
    ideFile: 'MyCopilotApp/pages/human-in-the-loop/src/MeetingApproval.tsx', startLine: 1, endLine: 44,
    extraTabs: [
      { filePath: 'backend/frontend_tools.py', startLine: 1, endLine: 26 },
    ],
    findingFlow: 'v2', // AUTORECORDER §2c: v2 finding flow (rollout 2026-12-07)
    prompt: 'Book a meeting with Alex about the launch.',
  },
  {
    id: 'use-interrupt', look: 'b', name: 'Pausing the Agent for Input', videoName: 'UseInterrupt',
    findingFlow: 'v2', // AUTORECORDER §2c: v2 finding flow (rollout 2026-12-08)
    shape: 'doc', // AUTORECORDER §2b shape A: doc + evidence only
    docPath: 'human-in-the-loop/useInterrupt', route: '?page=use-interrupt',
    ideFile: 'MyCopilotApp/pages/use-interrupt/src/MeetingChat.tsx', startLine: 1, endLine: 39,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/use-interrupt/App.tsx', startLine: 1, endLine: 12 },
      { filePath: 'backend/interrupt_agent.py', startLine: 1, endLine: 36 },
    ],
    prompt: 'Book a call with Alex about the launch.',
  },
  {
    id: 'headless-interrupts', look: 'b', name: 'Headless Interrupts', videoName: 'HeadlessInterrupts',
    findingFlow: 'v2', // AUTORECORDER §2c: v2 finding flow (rollout 2026-12-08)
    shape: 'doc', // AUTORECORDER §2b shape A: doc + evidence only
    docPath: 'human-in-the-loop/headless', route: '?page=headless-interrupts',
    ideFile: 'MyCopilotApp/pages/headless-interrupts/src/HeadlessInterruptPanel.tsx', startLine: 1, endLine: 45,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/headless-interrupts/App.tsx', startLine: 1, endLine: 17 },
      { filePath: 'backend/interrupt_agent.py', startLine: 1, endLine: 36 },
    ],
    prompt: 'Book call (the page button sends the doc message)',
  },
  {
    id: 'governed-actions', look: 'b', shape: 'doc', name: 'Governed Action Approval UI', videoName: 'GovernedActions',
    findingFlow: 'v2', // AUTORECORDER §2c: v2 finding flow (rollout 2026-12-08)
    docPath: 'human-in-the-loop/governed-actions', route: '?page=governed-actions',
    ideFile: 'MyCopilotApp/pages/governed-actions/src/GovernedActionTool.tsx', startLine: 1, endLine: 37,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/governed-actions/src/GovernedActionCard.tsx', startLine: 1, endLine: 56 },
    ],
    prompt: 'Send an email to alex@example.com saying the launch moved to Friday. Ask for my approval first.',
  },
  {
    id: 'subagents', name: 'Sub-agents', videoName: 'SubAgents',
    docPath: 'multi-agent/subagents', route: '?page=subagents',
    // The page has no Deep Agents code (marked not available): nothing to build or drive on the device.
    docOnly: true, docViewDurationMs: 12_000,
    ideFile: 'MyCopilotApp/package.json', startLine: 1, endLine: 1,
    prompt: 'Say hello in one short sentence.',
  },
  {
    id: 'programmatic-control', name: 'Programmatic Control', videoName: 'ProgrammaticControl',
    docPath: 'programmatic-control', route: '?page=programmatic-control',
    ideFile: 'MyCopilotApp/pages/programmatic-control/src/AgentTrigger.tsx', startLine: 1, endLine: 37,
    extraTabs: [
      { filePath: 'MyCopilotApp/pages/programmatic-control/App.tsx', startLine: 1, endLine: 17 },
    ],
    prompt: "Run agent (the page button sends the doc message)",
  },
]);
