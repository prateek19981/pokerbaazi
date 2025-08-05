import { Logger } from '@utils'
import moment from 'moment'

interface ServerTimeResponse extends APIResponse{
  request: Record<string, string>
}

export class ServerTime {
  private static instance: ServerTime
  private serverTime: number | null
  private delta: number

  private constructor() {
    this.serverTime = null
    this.delta = 0
  }

  public static getInstance(): ServerTime {
    if (!ServerTime.instance) {
      ServerTime.instance = new ServerTime()
    }
    return ServerTime.instance
  }

  public getdelta(): number {
    return this.delta
  }

  public getCurrentTime(): number | null {
    if (Math.abs(this.delta) > 5000) {
      return moment().add(this.delta, 'milliseconds').valueOf()
    }
    return moment.now()
  }

  public setNetworkTimeWithLatencyCompensation(response: ServerTimeResponse): void {
    try {
      const url = response?.request?.responseURL || ''
      const urlWithTime = url.includes('nxtgenapi.pokerbaazi.com')
      if (urlWithTime) {
        const serverTime = moment(response?.headers?.date) ?? moment.now()
        const delta = serverTime.diff(moment.now())
        this.delta = delta
        this.serverTime = serverTime.valueOf()
      }
    } catch (error) {
      Logger.error(`NTP sync failed: ${error}`, error)
      throw error
    }
  }
}