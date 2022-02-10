import { RoomHandler } from '../../connector'
import { TABLE_RESET } from '../sfs-connector-methods'

async function processResetData(this:RoomHandler, params) {
  const result = { turnSeatId: null, handStrength: null, timestamp: 0 }
  const hideState = {
    gameHandId: this.parseInt(this.gameHandId),
    timestamp: null
  }

  result.turnSeatId = null
  result.timestamp = params.timestamp

  const handId = { timestamp: null, message: '' }
  this.fireAnimationEvent('table-zoom-update-hand-id', handId)

  this.setTableResetEvent(true)

  // Data event
  this.fireDataEvent('table-reset', result)
  // Removing folded users for zoom
  if (this.foldedUsers.length > 0) {
    const foldedUsers = {
      seatIds: this.foldedUsers.map((users) => users.seatId),
      userWasSeated: false,
      timestamp: Date.now(),
    }
    const gameState:any = {}
    this.foldedUsers.forEach(user => {
      gameState.seatId = this.parseInt(user.seatId)
      gameState.timestamp = params.timestamp

      this.fireDataEvent('table-free-seat', gameState)
    })

    this.fireAnimationEvent('table-zoom-players-hide', foldedUsers)
    const remainingUsers = this.userList.filter(
      ({ username: id1 }) => !this.foldedUsers.some(({ username: id2 }) => id2 === id1),
    )
    this.setUserList(remainingUsers)
    this.setFoldedUsers([])
  }
  this.setGameStarted(false)
  this.setPlayersChanged(false)
  // Animation events
  this.fireAnimationEvent('table-player-tab-cards-hide', hideState)
  this.fireAnimationEvent('table-player-tab-timer-hide', hideState)

  this.fireAnimationEvent('table-reset', result)
}

export default {
  responseHandlers: [{
    triggerAction: TABLE_RESET,
    processMethod: processResetData
  }]
}
