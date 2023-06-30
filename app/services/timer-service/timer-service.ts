export class TimerService {
  private static listeners = {}
  private static interval = null

  static addListener(callback : FunctionType, uniqueKey? : number) {
    if (callback) {
      const key = uniqueKey ? '' + Date.now() + uniqueKey : '' + Date.now()
      this.listeners[key] = callback
      this.startTimer()
      return key
    } else {
      return null
    }
  }

  static removeListener(key: string) {
    if (key && this.listeners[key]) {
      delete this.listeners[key]
    }
    if (!Object.keys(this.listeners).length) {
      this.stopTimer()
    }
  }

  static removeAllListeners() {
    this.listeners = {}
    this.stopTimer()
  }

  private static startTimer() {
    if (!this.interval) {
      this.interval = setInterval(() => {
        Object.keys(this.listeners).forEach(key => this.listeners[key]?.())
      }, 1000)
    }
  }

  private static stopTimer() {
    if (this.interval) {
      clearInterval(this.interval)
      this.interval = null
    }
  }

}
