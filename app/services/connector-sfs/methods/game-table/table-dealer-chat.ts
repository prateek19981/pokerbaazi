import { DEALER_CHAT } from '../sfs-connector-methods'
import { RoomHandler, SfsConnector } from '../../connector'
import { Logger } from '../../../logger'

function processDealerChat(this: RoomHandler, response) {
  if (response.dealerMessage && response.dealerMessage.includes('New Hand')) {
    const findingOpponents = { timestamp: null }
    const handId = { timestamp: null, message: '' }
    handId.message = response.dealerMessage.trim()
    this.fireAnimationEvent('table-zoom-update-hand-id', handId)

    console.log(`Start Game`)
    Logger.addLog(`${JSON.stringify(this.userList)}`)

    const result = { seats: [], timestamp: 0, userSeatId: null, currentUserData: null, previousUserSeatId: null }
    result.seats = this.userList
    result.timestamp = response.timestamp

    const _currentUser = this.userList.find((user) => user.username === SfsConnector.username)
    result.userSeatId = _currentUser?.seatId ?? -1

    this.fireAnimationEvent('table-hide-finding-opponents', findingOpponents)
    this.clearFindingOpponentTimeout()

    this.setGameStarted(true)
    console.log('game started')
    let seatShifted = false
    if (_currentUser?.seatId >= 0 && this.previousUserSeatId !== _currentUser?.seatId) {
      result.currentUserData = _currentUser
      result.timestamp = null
      result.previousUserSeatId = this.previousUserSeatId
      this.fireAnimationEvent('table-zoom-shift-seats', result)
      this.previousUserSeatId = _currentUser.seatId
      seatShifted = true
    }
    result.timestamp = response.timestamp
    if (seatShifted) {
      result.seats = result.seats.filter((user) => user.username !== SfsConnector.username)
    }

    this.fireAnimationEvent('table-zoom-players-show', result)
    this.setPlayersChanged(true)
  }
}

export default {
  responseHandlers: [
    {
      triggerAction: DEALER_CHAT,
      processMethod: processDealerChat,
    },
  ],
}
