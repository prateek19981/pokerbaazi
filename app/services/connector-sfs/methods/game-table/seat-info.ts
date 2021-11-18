import { RoomHandler } from '../../connector'
import { SEAT_INFO_REQUEST } from '../sfs-connector-methods'

function getUserCaption(this:RoomHandler, user) {
  if (user.caption === 'Inuse') {
    return 'none'
  } else {
    return user.caption.toLowerCase()
  }
}

function getUserCards(this:RoomHandler, username) {
  const cards = []
  const user = this.userList.find(_user => _user.username === username)
  if (user?.cards.length > 0) {
    cards.push(...user.cards)
  }
  return cards
}

async function processSeatInfo(this:RoomHandler, params) {
  const result = { seats: [], timestamp: 0 }

  params.seatResponseDataList.forEach(user => {
    const state = getUserCaption.call(this, user)
    result.seats.push({
      seatId: user.seatId - 1,
      userId: this.parseInt(user.userId),
      avatarId: this.parseInt(user.avatarId),
      username: this.parseString(user.userName)?.trim() || 'Anon',
      stake: this.parseFloat(user.userChips),
      level: this.parseString(user.tierLevelName),
      device: this.parseString(user.deviceType),
      // isOnFire: this.parseBool(user.isOnFire),
      location: this.parseString(user.location),
      state,
      cards: getUserCards.call(this, user.userName)
    })
  })
  this.setUserList(result.seats)
  this.fireAnimationEvent('table-player-init', result)
}

export default {
  responseHandlers: [{
    triggerAction: SEAT_INFO_REQUEST,
    processMethod: processSeatInfo
  }]
}
