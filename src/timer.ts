export type TimerStatus = 'ready' | 'running' | 'paused'

export class MeetingTimer {
  private accumulated = 0
  private startedAt: number | null = null
  private state: TimerStatus = 'ready'

  get status(): TimerStatus {
    return this.state
  }

  elapsed(now: number) {
    const current = this.startedAt === null ? 0 : now - this.startedAt
    return (this.accumulated + current) / 1000
  }

  start(now: number) {
    this.startedAt ??= now
    this.state = 'running'
  }

  pause(now: number) {
    if (this.startedAt === null) return
    this.accumulated += now - this.startedAt
    this.startedAt = null
    this.state = 'paused'
  }

  reset() {
    this.accumulated = 0
    this.startedAt = null
    this.state = 'ready'
  }
}
