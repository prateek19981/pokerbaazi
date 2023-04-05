import { DummyRoomHandler } from '../../connector'
import { SEAT_INFO_REQUEST } from '../dummy-connector-methods'

function getUserCaption(this: DummyRoomHandler, user) {
  if (user.caption === 'Sitout') {
    return 'sitOut'
  } else if (user.lastAction === 'Fold') {
    return 'fold'
  } else if (user.caption === 'Inuse') {
    return 'none'
  } else {
    return user.caption.toLowerCase()
  }
}

function getUserCards(this: DummyRoomHandler, username) {
  const cards = []
  const user = this.userList.find((_user) => _user.username === username)
  if (user?.cards.length > 0) {
    cards.push(...user.cards)
  }
  return cards
}

function getUserData(this: DummyRoomHandler, username) {
  const userData = this.userList.find((user) => user.username === username)

  const result = { avatarId: null, userId: null, level: null, device: null, location: null }
  result.avatarId = userData.avatarId
  result.userId = userData.userId
  result.level = userData.level
  result.device = userData.device
  result.location = userData.location
  return result
}

async function processZoomSeatsInfo(this: DummyRoomHandler, params) {
  const result = { seats: [], timestamp: 0, userSeatId: null, previousUserSeatId: null }
  const findingOpponents = { timestamp: null }

  // TODO - Handling case when table is not changing and user leaves after reset event
  // isGameStarted is false in above case
  if (!params.isGameStarted || params.seatResponseDataList.length === 0) {
    this.setSeatAnimShown(false)
    return
  } else {
    this.fireAnimationEvent('table-hide-finding-opponents', findingOpponents)
    this.clearFindingOpponentTimeout()
  }
  const gameState = { userSeatId: null, userSeats: [] }

  const currentUser = params.seatResponseDataList.find((users) => users.userName === this.currentUser)
  if (!currentUser) {
    const currentUserLeft = this.userList.find((users) => users.username === this.currentUser)
    if (currentUserLeft) {
      // If current user is leaving remove other players in case of zoom
      const otherUsers = this.userList.filter((users) => users.username !== this.currentUser)
      const gameState: any = {}
      const handStrength: any = {}
      const hideState: any = {}
      const userSeatedState: any = {}
      const freeSeat = { seatIds: null, gameHandId: null, userWasSeated: false, timestamp: 0, seatId: null }

      freeSeat.seatIds = otherUsers.map((users) => this.parseInt(users.seatId))
      freeSeat.timestamp = params.timestamp

      gameState.timestamp = params.timestamp

      handStrength.timestamp = params.timestamp

      hideState.timestamp = null

      otherUsers.forEach((user) => {
        gameState.seatId = this.parseInt(user.seatId)
        freeSeat.seatId = this.parseInt(user.seatId)

        if (currentUserLeft.username === user.username) {
          gameState.userInGame = false
          gameState.userSeated = false
          gameState.isSitOut = false
          gameState.isFolded = false
          gameState.userSeatId = null

          freeSeat.userWasSeated = true
          freeSeat.gameHandId = this.parseInt(this.gameHandId)

          userSeatedState.userSeated = false
          userSeatedState.timestamp = null

          this.fireAnimationEvent('table-user-seated', userSeatedState)
        }
        // Data event
        this.gameState.updateGameState('table-free-seat', gameState)

        // Animation events
        this.fireAnimationEvent('table-deal-cards-remove-cards', freeSeat)
        this.fireAnimationEvent('table-spinner-timing-stop', freeSeat)
      })

      this.fireAnimationEvent('table-zoom-players-hide', freeSeat)

      // User was seated
      this.fireAnimationEvent('table-player-hand-strength-meter-hide', handStrength)
      this.fireAnimationEvent('table-post-blinds-hide', hideState)
      this.fireAnimationEvent('table-player-advance-action-hide', hideState)
      this.fireAnimationEvent('table-player-action-hide', hideState)
      this.fireAnimationEvent('table-player-tab-cards-hide', hideState)
      this.fireAnimationEvent('table-player-tab-timer-hide', hideState)

      this.setUserList([{ ...currentUserLeft }])
    }

    return
  }

  if (this.userList.length > 0 && this.userList.length > params.seatResponseDataList.length) {
    const leftUsers = this.userList.filter(
      ({ username: id1 }) => !params.seatResponseDataList.some(({ userName: id2 }) => id2 === id1),
    )

    // Removing reference for sit out players
    const removeUsers = [...leftUsers]
    const foldedUsers = {
      seatIds: removeUsers.map((users) => users.seatId),
      userWasSeated: false,
      timestamp: Date.now(),
    }
    const gameState: any = {}
    removeUsers.forEach((user) => {
      gameState.seatId = this.parseInt(user.seatId)
      gameState.timestamp = params.timestamp

      this.gameState.updateGameState('table-free-seat', gameState)
    })

    this.fireAnimationEvent('table-zoom-players-hide', foldedUsers)
  }

  // Not showing sit out players
  params.seatResponseDataList.forEach((user) => {
    const state = getUserCaption.call(this, user)
    const userData = getUserData.call(this, user.userName)
    result.seats.push({
      seatId: user.seatId - 1,
      userId: this.parseInt(userData.userId),
      avatarId: this.parseInt(userData.avatarId),
      username: this.parseString(user.userName)?.trim() || 'Anon',
      stake: this.parseFloat(user.userChips),
      level: this.parseString(userData.level),
      device: this.parseString('Mobile'),
      location: this.parseString(userData.location),
      state,
      cards: getUserCards.call(this, user.userName),
    })
  })

  result.seats = [...result.seats]

  result.timestamp = params.timestamp

  gameState.userSeatId = currentUser.seatId - 1
  gameState.userSeats = result.seats

  this.gameState.setState(gameState)

  this.setUserList(result.seats)

  const _currentUser = this.userList.find((user) => user.username === this.currentUser)
  result.userSeatId = _currentUser?.seatId ?? -1
  if (this.seatAnimShown) {
    // after scale out animation use table-player-update
    this.fireAnimationEvent('table-player-update', result)
  } else {
    if (_currentUser?.seatId >= 0 && this.previousUserSeatId !== _currentUser?.seatId) {
      result.timestamp = null
      // when user has not been placed in table_init
      result.previousUserSeatId = this.previousUserSeatId ?? _currentUser.seatId
      this.previousUserSeatId = _currentUser.seatId
    }
    result.timestamp = params.timestamp

    this.fireAnimationEvent('table-zoom-players-show', result)
    this.setSeatAnimShown(true)
  }
}

async function processSeatInfo(this: DummyRoomHandler, params) {
  processZoomSeatsInfo.call(this, params)
}

export default {
  responseHandlers: [
    {
      triggerAction: SEAT_INFO_REQUEST,
      processMethod: processSeatInfo,
    },
  ],
}
