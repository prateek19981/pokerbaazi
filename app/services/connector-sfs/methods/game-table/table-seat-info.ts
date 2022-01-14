import { RoomHandler } from '../../connector'
import { SEAT_INFO_REQUEST } from '../sfs-connector-methods'

function getUserCaption(this: RoomHandler, user) {
  if (user.caption === 'Inuse') {
    return 'none'
  } else if (user.caption === 'Sitout') {
    return 'sitOut'
  } else {
    return user.caption.toLowerCase()
  }
}

function getUserCards(this: RoomHandler, username) {
  const cards = []
  const user = this.userList.find((_user) => _user.username === username)
  if (user?.cards.length > 0) {
    cards.push(...user.cards)
  }
  return cards
}

// TODO - Refactor
async function processSeatInfo(this: RoomHandler, params) {
  const result = { seats: [], timestamp: 0, userSeatId: null }
  let areSeatsChanged = false

  // TODO - Confirm leave seat use case

  const currentUser = params.seatResponseDataList.find((users) => users.userName === this.sfs.mySelf._name)
  if (!currentUser) {
    const currentUserLeft = this.userList.find((users) => users.username === this.sfs.mySelf._name)
    if (currentUserLeft) {
      // If current user is leaving remove other players also in case of zoom
      const gameState: any = {}
      const handStrength: any = {}
      const hideState: any = {}
      const userSeatedState: any = {}
      const freeSeat = { seatIds: null, gameHandId: null, userWasSeated: false, timestamp: 0, seatId: null }

      freeSeat.seatIds = this.userList.map((users) => this.parseInt(users.seatId))
      freeSeat.timestamp = params.timestamp

      // gameState.seatId = this.parseInt(user.seatId)
      gameState.timestamp = params.timestamp

      handStrength.timestamp = params.timestamp

      hideState.timestamp = null

      this.userList.forEach((user) => {
        gameState.seatId = this.parseInt(user.seatId)
        freeSeat.seatId = this.parseInt(user.seatId)

        if (currentUserLeft.username === user.username) {
          gameState.userInGame = false
          gameState.userSeated = false
          gameState.isSitOut = false
          gameState.isFolded = false
          gameState.userSeatId = null
          // gameState.gamePostBlind = false
          // gameState.showPostBlindCheckbox = false

          freeSeat.userWasSeated = true
          freeSeat.gameHandId = this.parseInt(this.gameHandId)

          userSeatedState.userSeated = false
          userSeatedState.timestamp = null

          this.fireAnimationEvent('table-user-seated', userSeatedState)
        }
        // Data event
        this.fireDataEvent('table-free-seat', gameState)

        // Animation events
        this.fireAnimationEvent('table-deal-cards-remove-cards', freeSeat)
        this.fireAnimationEvent('table-spinner-timing-stop', freeSeat)
      })

      freeSeat.seatId = currentUserLeft.seatId

      this.fireAnimationEvent('table-zoom-players-hide', freeSeat)

      // User was seated
      this.fireAnimationEvent('table-player-hand-strength-hide', handStrength)
      this.fireAnimationEvent('table-post-blinds-hide', hideState)
      this.fireAnimationEvent('table-player-advance-action-hide', hideState)
      this.fireAnimationEvent('table-player-action-hide', hideState)
      this.fireAnimationEvent('table-rejoin-hide', hideState)
      this.fireAnimationEvent('table-player-tab-cards-hide', hideState)
      this.fireAnimationEvent('table-player-tab-timer-hide', hideState)
      this.fireAnimationEvent('table-player-extra-timer-hide', hideState)
      this.fireAnimationEvent('table-player-hand-strength-meter-hide', hideState)
    }
    this.setUserList([])
    return
  }

  if (this.userList.length > 0 && this.userList.length > params.seatResponseDataList.length) {
    const leftUsers = this.userList.filter(
      ({ username: id1 }) => !params.seatResponseDataList.some(({ userName: id2 }) => id2 === id1),
    )

    leftUsers.forEach((user) => {
      const gameState: any = {}
      const handStrength: any = {}
      const hideState: any = {}
      const userSeatedState: any = {}
      const freeSeat = { seatId: null, gameHandId: null, userWasSeated: false, timestamp: 0 }

      freeSeat.seatId = this.parseInt(user.seatId)
      freeSeat.timestamp = params.timestamp

      gameState.seatId = this.parseInt(user.seatId)
      gameState.timestamp = params.timestamp

      handStrength.timestamp = params.timestamp

      hideState.timestamp = null

      if (user.username === this.sfs.mySelf._name) {
        gameState.userInGame = false
        gameState.userSeated = false
        gameState.isSitOut = false
        gameState.isFolded = false
        gameState.userSeatId = null
        // gameState.gamePostBlind = false
        // gameState.showPostBlindCheckbox = false

        freeSeat.userWasSeated = true
        freeSeat.gameHandId = this.parseInt(this.gameHandId)

        userSeatedState.userSeated = false
        userSeatedState.timestamp = null

        this.fireAnimationEvent('table-user-seated', userSeatedState)
      }

      // Data event
      this.fireDataEvent('table-free-seat', gameState)

      // Animation events
      this.fireAnimationEvent('table-deal-cards-remove-cards', freeSeat)
      this.fireAnimationEvent('table-player-hide', freeSeat)
      this.fireAnimationEvent('table-spinner-timing-stop', freeSeat)

      if (freeSeat.userWasSeated) {
        this.fireAnimationEvent('table-player-hand-strength-hide', handStrength)
        this.fireAnimationEvent('table-post-blinds-hide', hideState)
        this.fireAnimationEvent('table-player-advance-action-hide', hideState)
        this.fireAnimationEvent('table-player-action-hide', hideState)
        this.fireAnimationEvent('table-rejoin-hide', hideState)
        this.fireAnimationEvent('table-player-tab-cards-hide', hideState)
        this.fireAnimationEvent('table-player-tab-timer-hide', hideState)
        this.fireAnimationEvent('table-player-extra-timer-hide', hideState)
        this.fireAnimationEvent('table-player-hand-strength-meter-hide', hideState)
      }
    })
  }

  // TODO - confirm with backend if a param can be send to check if user seats are changed
  // When seats are changed after game.all_data event
  if (this.userList.length > 0) {
    for (let i = 0; i < this.userList.length; i++) {
      const user = params.seatResponseDataList.find((user) => user.userName === this.userList[i].username)
      if (user && user.seatId - 1 !== this.userList[i].seatId) {
        areSeatsChanged = true
        break
      }
    }
  }

  params.seatResponseDataList.forEach((user) => {
    const state = getUserCaption.call(this, user)
    const userInRoom = this?.sfs?.userManager?.getUserByName(user.userName)
    const userData = { avatarId: null, userId: null, level: null, device: null, location: null }
    if (userInRoom) {
      const userThemeSettings = userInRoom?.getVariable('userThemeSettings')?._value
        ? JSON.parse(userInRoom.getVariable('userThemeSettings')._value)
        : null
      const sfsUserSpecificData = userInRoom?.getVariable('sfsUserSpecificData')?._value
        ? JSON.parse(userInRoom.getVariable('sfsUserSpecificData')._value)
        : null
      if (userThemeSettings) {
        userData.avatarId = userThemeSettings.avatarImage
        userData.userId = userThemeSettings.userId
      }
      if (sfsUserSpecificData) {
        userData.level = sfsUserSpecificData.level
        userData.device = sfsUserSpecificData.device
        userData.location = sfsUserSpecificData.location
      }
    }
    result.seats.push({
      seatId: user.seatId - 1,
      userId: this.parseInt(userData.userId),
      avatarId: this.parseInt(userData.avatarId),
      username: this.parseString(user.userName)?.trim() || 'Anon',
      stake: this.parseFloat(user.userChips),
      level: this.parseString(userData.level),
      device: this.parseString(userData.device),
      location: this.parseString(userData.location),
      state,
      cards: getUserCards.call(this, user.userName),
    })
  })

  let moreUsersJoined = false

  if (!this.playersChanged && this.userList.length === 1 && result.seats.length > 1) {
    moreUsersJoined = true
  }

  result.timestamp = params.timestamp

  this.setUserList(result.seats)

  if (areSeatsChanged) {
    const currentUser = this.userList.find((user) => user.username === this.sfs.mySelf._name)
    result.userSeatId = currentUser?.seatId || -1
    this.fireAnimationEvent('table-player-init-clear', result)
    if (currentUser?.seatId) {
      this.fireAnimationEvent('table-shift-seats', result)
    }
  } else {
    if (this.playersChanged) {
      this.fireAnimationEvent('table-player-init', result)
    } else {
      if (moreUsersJoined) {
        result.seats = result.seats.filter((user) => user.username !== this.sfs.mySelf._name)
      }
      this.fireAnimationEvent('table-zoom-players-show', result)
      if (this.userList.length > 1) {
        this.setPlayersChanged(true)
      }
    }
  }
}

export default {
  responseHandlers: [
    {
      triggerAction: SEAT_INFO_REQUEST,
      processMethod: processSeatInfo,
    },
  ],
}
