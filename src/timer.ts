export class MeetingTimer {
  private accumulated = 0
  private startedAt: number | null = null

  get status() {
    if (this.startedAt !== null) return 'running'
    return this.accumulated > 0 ? 'paused' : 'ready'
  }

  elapsed(now: number) {
    const current = this.startedAt === null ? 0 : now - this.startedAt
    return (this.accumulated + current) / 1000
  }

  start(now: number) {
    this.startedAt ??= now
  }

  pause(now: number) {
    if (this.startedAt === null) return
    this.accumulated += now - this.startedAt
    this.startedAt = null
  }

  reset() {
    this.accumulated = 0
    this.startedAt = null
  }
}
