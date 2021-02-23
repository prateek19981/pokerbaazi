import EventEmitter from 'events'
import { config } from '@config'

interface EventQueue {
  type: string
  params: any
}

const getEventExpiry = (event) => {

  if (event.type === 'table-spinner-timing-show') {
    return (event.params.spinnerInfo.timerTime + 1) * 1000
  } else {
    return config.EVENTS_EXPIRY[event.type]
  }

}

export class EventQueueManager {

  private readonly eventQueue: EventQueue[] = []
  private readonly events = new EventEmitter.EventEmitter()

  private readonly roomId: string

  constructor(roomId: string) {
    this.roomId = roomId
  }

  emit = (type: string, event: string, params: any) => {
    this.events.emit(type, event, params)
  }

  addEventToQueue = (type: string, params?: any) => {
    // console.log(`Event added to queue --------> [${this.roomId}]-------->[${type}]`)
    // Remove previous spinner show and hide event because only latest spinner will be required
    if (type === 'table-spinner-timing-show' || type === 'table-spinner-timing-hide') {
      const index = this.eventQueue.findIndex(event => (event.type === 'table-spinner-timing-show' || event.type === 'table-spinner-timing-hide'))
      if (index >= 0) this.eventQueue.splice(index, 1)
    }

    this.eventQueue.push({ type, params })
  }

  clearEventQueue = (clearAll = true) => {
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

  executeEventQueue = (drainMode = false) => {
    // console.log(`Event queue executed --------> [${this.roomId}]-------->[${drainMode}]`)
    let count = 0
    if (drainMode) {
      while (true) {

        const index = this.eventQueue.findIndex(e => (e.params.timestamp < (Date.now() - (getEventExpiry(e) || 0))))
        const event = index >= 0 ? this.eventQueue.splice(index, 1)[0] : null

        if (event) this.events.emit('model', event.type, { ...event.params, timestamp: null }); else break
        count++

      }

      if (count > 0) console.log(`Drained ${count} events, roomId: ${this.roomId}`)

    } else {
      while (this.eventQueue.length > 0) {
        const event = this.eventQueue.splice(0, 1)[0] // shift() - LIFO STACK
        this.events.emit('model', event.type, { ...event.params })
        count++
      }
      if (count > 0) console.log(`Executed ${count} events, roomId: ${this.roomId}`)
    }
  }

  executeInitEvent = () => {
    const index = this.eventQueue.findIndex(e => (e.type === 'table-init'))
    const event = index >= 0 ? this.eventQueue.splice(index, 1)[0] : null
    if (event) this.events.emit('model', event.type, { ...event.params, timestamp: null })
  }

  attachQueueHandler = (eventHandler: (event: string, params: any) => void) => {
    if (!this.events.eventNames().length) {
      this.events.on('model', eventHandler)
    }
  }

  detachQueueHandler = () => {
    this.events.removeAllListeners('model')
  }

}
