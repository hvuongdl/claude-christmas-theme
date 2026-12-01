export type UsageSnapshot = {
  contextPercent?: number
  contextTokens?: number
  contextWindow: number
  limits: { kind: string; percentUsed: number; resetsAt?: string }[]
  costUsd?: number
}

declare module 'claude-code' {
  interface PluginState {
    christmas: { usage: UsageSnapshot | null; isUsageHidden: boolean }
  }
}
