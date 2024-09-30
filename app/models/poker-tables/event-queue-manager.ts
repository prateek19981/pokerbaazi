import EventEmitter from 'events'
import { Logger } from '@services'
import { getEventExpiry } from '../../screens/poker-tables/poker-table-view/poker-table-view.config'

interface EventParams {
  fromInit?: boolean
  spinnerInfo?: {
    timerTime?: number
  }
  timestamp: number
}

export interface EventQueue {
  type: string
  params?: EventParams
}

export class EventQueueManager {
  private readonly eventQueue: EventQueue[] = []
  private readonly events = new EventEmitter.EventEmitter()
  private readonly roomId: string

  constructor(roomId: string) {
    this.roomId = roomId
  }

  emit = (type: string, event: string, params: EventParams): void => {
    this.events.emit(type, event, params)
  }

  eventExist = (eventName: string): EventQueue | boolean => {
    const event = this.eventQueue.find(eventItem => eventItem.type === eventName)
    if (event) {
      return event
    }
    return !!event
  }

  checkInitEvent = (): EventQueue | boolean => this.eventExist('table-init')

  addEventToQueue = (type: string, params?: EventParams): void => {
    // Remove previous spinner show and hide event because only latest spinner will be required
    if (type === 'table-spinner-timing-show' || type === 'table-spinner-timing-hide') {
      const index = this.eventQueue.findIndex(event => (event.type === 'table-spinner-timing-show' || event.type === 'table-spinner-timing-hide'))
      if (index >= 0) this.eventQueue.splice(index, 1)
    }
    this.eventQueue.push({ type, params })
  }

  clearEventQueue = (clearAll = true): void => {
    if (clearAll) {
      this.eventQueue.splice(0, this.eventQueue.length)
    } else {
      for (let i = this.eventQueue.length - 1; i >= 0; i--) {
        if (!this.eventQueue[i].params?.fromInit) { // Clear only those events which are not from init response
          this.eventQueue.splice(i, 1)
        }
      }
    }
  }

  executeEventQueue = (drainMode = false): void => {
    let count = 0
    if (drainMode) {
      while (true) {
        const index = this.eventQueue.findIndex(e => (e.params?.timestamp ?? 0 < (Date.now() - (getEventExpiry(e) || 0))))
        const event = index >= 0 ? this.eventQueue.splice(index, 1)[0] : null
        if (event) this.events.emit('model', event.type, { ...event.params, timestamp: null }); else break
        count++
      }
      if (count > 0) Logger.log(`Drained ${count} events, roomId: ${this.roomId}`)
    } else {
      while (this.eventQueue.length > 0) {
        const event = this.eventQueue.splice(0, 1)[0] // shift() - LIFO STACK
        this.events.emit('model', event.type, { ...event.params })
        count++
      }
      if (count > 0) Logger.log(`Executed ${count} events, roomId: ${this.roomId}`)
    }
  }

  executeInitEvent = (): void => {
    const index = this.eventQueue.findIndex(e => (e.type === 'table-init'))
    const event = index >= 0 ? this.eventQueue.splice(index, 1)[0] : null
    if (event) this.events.emit('model', event.type, { ...event.params, timestamp: null })
  }

  sortEvents = (): void => {
    const comparator = (event1: EventQueue, event2: EventQueue): number => (event1.params?.timestamp ?? 0) - (event2.params?.timestamp ?? 0)
    this.eventQueue.sort(comparator)
  }

  attachQueueHandler = (eventHandler: (event: string, params: EventQueue) => void): void => {
    if (!this.events.eventNames().length) {
      this.events.on('model', eventHandler)
    }
  }

  detachQueueHandler = (): void => {
    this.events.removeAllListeners('model')
  }

}
