import { DummyRoomHandler } from './connector'

class JoinedRoom {
  uniquePlayerId: string
  roomId: string
  roomHandler: DummyRoomHandler

  constructor(uniquePlayerId, roomId, roomHandler) {
    this.uniquePlayerId = uniquePlayerId
    this.roomId = roomId
    this.roomHandler = roomHandler
  }
}

interface JoinedRooms {
  [name: string]: JoinedRoom
}

export class RoomManager {
  private joinedRooms: JoinedRooms = {}
  private static roomManager: RoomManager

  static getInstance() {
    if (!this.roomManager) {
      this.roomManager = new RoomManager()
    }
    return this.roomManager
  }

  createRoom(uniquePlayerId, roomId, roomHandler) {
    if (!this.joinedRooms[uniquePlayerId]) {
      this.joinedRooms[uniquePlayerId] = new JoinedRoom(uniquePlayerId, roomId, roomHandler)
    }
    return this.joinedRooms[uniquePlayerId]
  }

  deleteRoom(uniquePlayerId) {
    this.joinedRooms[uniquePlayerId] = undefined
    delete this.joinedRooms[uniquePlayerId]
  }

}

export const roomManager = RoomManager.getInstance()
