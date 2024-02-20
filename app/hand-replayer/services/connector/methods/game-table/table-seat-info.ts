import { ACTIVE_AVATAR } from '@constants'
import { Connector } from '../../connector'
import { SEAT_INFO_REQUEST } from '../connector-methods'

function getUserCaption(this: Connector, user: any) {
  if (user.caption === 'Sitout') {
    return 'sitOut'
  } else if (user.lastAction === 'Fold') {
    return 'fold'
  } else if (user.lastAction === 'AllIn') {
    return 'allin'
  } else if (user.caption === 'Inuse') {
    return 'none'
  } else {
    return user.caption.toLowerCase()
  }
}

function getUserCards(this: Connector, username: any) {
  const cards: any[] = []
  const user = this.userList.find((_user) => _user.username === username)
  if (user && user.cards.length > 0) {
    cards.push(...user.cards)
  }
  return cards
}

function getUserData(this: Connector, username: any) {
  const userData = this.userList.find((user) => user.username === username)

  const result: any = { avatarId: null, userId: null, activeAvatar: ACTIVE_AVATAR.INTERNAL, avatarExternalImage: '' }
  result.avatarId = userData?.avatarId
  result.activeAvatar = userData?.activeAvatar
  result.avatarExternalImage = userData?.avatarExternalImage
  result.userId = userData?.userId
  return result
}

async function processSeatInfo(this: Connector, params: any, animate: boolean) {
  const result: any = { seats: [], timestamp: 0, userSeatId: null }

  const gameState = { userSeatId: null, userSeats: [] }

  const currentUser = params.seatResponseDataList.find((users: any) => users.userName === this.currentUser)

  params.seatResponseDataList.forEach((user: any) => {
    const state = getUserCaption.call(this, user)
    const userData = getUserData.call(this, user.userName)
    result.seats.push({
      seatId: user.seatId,
      userId: this.parseInt(userData.userId),
      avatarId: this.parseInt(userData.avatarId),
      activeAvatar: this.parseString(userData?.activeAvatar),
      avatarExternalImage: this.parseString(userData?.avatarExternalImage),
      username: this.parseString(user.userName)?.trim() || 'Anon',
      stake: this.parseFloat(user.userChips),
      state,
      cards: getUserCards.call(this, user.userName),
      // opted For EV Chop
    })
  })

  result.seats = [...result.seats]

  result.timestamp = params.timestamp

  gameState.userSeatId = currentUser?.seatId || 0 - 1
  gameState.userSeats = result.seats

  this.gameState.setState(gameState)

  this.setUserList(result.seats)

  const _currentUser = this.userList.find((user) => user.username === this.currentUser)
  result.userSeatId = _currentUser?.seatId ?? -1
  this.fireAnimationEvent('table-player-update', result, animate)
}

const seatInfo = {
  responseHandlers: [
    {
      triggerAction: SEAT_INFO_REQUEST,
      processMethod: processSeatInfo,
    },
  ],
}

export default seatInfo
