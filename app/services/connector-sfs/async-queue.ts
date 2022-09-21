import { Logger } from '@baazi-games/rn-services-logger'

class Queue {
  protected items: any[]
  constructor() {
    this.items = []
  }

  _enqueue(item) {
    this.items.push(item)
  }

  _dequeue() {
    return this.items.shift()
  }

  get size() {
    return this.items.length
  }
}

export default class AsyncRoomQueue extends Queue {
  private pendingPromise: boolean
  private timer: NodeJS.Timeout
  private pendingRequestRoomName: null | string
  constructor() {
    super()
    this.pendingPromise = false
    this.timer = null
    this.pendingRequestRoomName = null
  }

  enqueue(action, roomId) {
    Logger.log(`Adding join room request for ${roomId} to queue`)
    return new Promise((resolve, reject) => {
      this._enqueue({ action, resolve, reject, roomId })
      this.dequeue()
    })
  }

  roomJoinAcknowledgement(roomName:string) {
    Logger.log(this.pendingRequestRoomName, `RoomJoinAcknowledgement`, roomName)
    this.pendingPromise = false
    this.pendingRequestRoomName = null
    clearTimeout(this.timer)
    Logger.log(`roomJoinAcknowledgement done pendingPromise value - ${this.pendingPromise}, Room Joined - ${roomName}`)
    this.dequeue()
  }

  roomJoinAckFailed() {
    Logger.log(`RoomJoinAckFailed called`)
    this.pendingPromise = false
    this.pendingRequestRoomName = null
    clearTimeout(this.timer)
    this.dequeue()
  }

  async dequeue() {
    Logger.log(`Value of pending promise dequeue start - ${this.pendingPromise}`)
    Logger.log(`RoomId - ${this.items
      .map((id) => id?.roomId)
      .join(', ')}\``)
    if (this.pendingPromise) return false

    const item = this._dequeue()
    this.pendingRequestRoomName = item?.roomId
    Logger.log(`Dequeued item -${item?.roomId}`)

    if (!item) return false

    try {
      this.timer = setTimeout(() => {
        this.roomJoinAckFailed()
        item.reject(new Error('Timeout'))
      }, 5000)
      this.pendingPromise = true
      item.action()
    } catch (e) {
      this.roomJoinAckFailed()
      item.reject(e)
    }

    return true
  }
}

export const joinRoomQueue = new AsyncRoomQueue()
