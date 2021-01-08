import EventEmitter from 'events'
import { getEventExpiry } from '../../screens/poker-table-view/poker-table-view.config'

export class EventQueueManager {

  private readonly eventQueue = []
  private readonly events = new EventEmitter.EventEmitter()

  private readonly roomId: string

  constructor(roomId: string) {
    this.roomId = roomId
  }

  emit = (type, event, params) => {
    this.events.emit(type, event, params)
  }

  addEventToQueue = (type: string, params?: any) => {
    // console.log(`Event added to queue --------> [${this.roomId}]-------->[${type}]`)
    // Remove previous spinner show and hide event because only latest spinner will be required
    if (type === 'table-spinner-timing-show' || type === 'table-spinner-timing-hide') {
      const showIndex = this.eventQueue.findIndex(event => event.type === 'table-spinner-timing-show')
      const hideIndex = this.eventQueue.findIndex(event => event.type === 'table-spinner-timing-hide')

      if (showIndex >= 0) this.eventQueue.splice(showIndex, 1)
      if (hideIndex >= 0) this.eventQueue.splice(hideIndex, 1)

    }
    this.eventQueue.push({ type, params })
  }

  clearEventQueue = () => {
    this.eventQueue.splice(0, this.eventQueue.length)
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
