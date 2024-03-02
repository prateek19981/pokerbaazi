import { DURATION_BLOCKS } from '../../../../screens/poker-tables/poker-table-view/poker-table-view.config'
import { RoomHandler } from '../../connector'
import { TABLE_EVENT } from '../sfs-connector-methods'
import { sfsLoginDetails } from '../../sfs-login-details'
import { GAME_TYPE, LOBBY_ID } from '@constants'

function getUserCaption(this: RoomHandler, user) {
  if (user.caption === 'Sitout') {
    return 'sitOut'
  } else if (user.lastAction === 'Fold') {
    return 'fold'
  } else if (user.caption === 'Disconnected' && !user.isPlaying) {
    return 'disconnectedNotPlaying'
  } else if (user.caption === 'Inuse') {
    return this.roomProperties?.gameType === GAME_TYPE.ZOOM_GAME ? 'none' : user.isPlaying ? 'none' : 'waitingForBlinds'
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

function getUserData(this: RoomHandler, username) {
  const userInRoom = this?.sfs?.userManager?.getUserByName(username)
  const result = { avatarId: null, level: null, device: null, location: null, isKycComplete: 0 }
  if (userInRoom) {
    const userThemeSettings = this.getSFSVariable(userInRoom, 'userThemeSettings')
    const sfsUserSpecificData = this.getSFSVariable(userInRoom, 'sfsUserSpecificData')
    if (userThemeSettings) {
      result.avatarId = userThemeSettings.avatarImage
    }
    if (sfsUserSpecificData) {
      result.level = sfsUserSpecificData.level
      result.device = sfsUserSpecificData.device
      result.location = sfsUserSpecificData.location
      result.isKycComplete = this.parseInt(sfsUserSpecificData.isKycComplete || 0)
    }
  } else {
    // Avatar ID handling for disconnected user
    const disconnectedUser = this.userList.find(user => user.username === username)
    result.avatarId = disconnectedUser?.avatarId || 1
  }

  return result
}

function getJoinSeatInfo(this: RoomHandler, user) {
  const result = { joinSeat: { }, timestamp: null }

  const state = getUserCaption.call(this, user)
  const userData = getUserData.call(this, user.userName)
  result.joinSeat = {
    seatId: user.seatId - 1,
    userId: this.parseInt(user.userId),
    avatarId: this.parseInt(userData.avatarId),
    username: this.parseString(user.userName)?.trim() || 'Anon',
    stake: this.parseFloat(user.userChips),
    level: this.parseString(userData.level),
    device: this.parseString(userData.device || 'Mobile'),
    location: this.parseString(userData.location),
    isKycComplete: this.parseInt(userData.isKycComplete || 0),
    state,
    cards: getUserCards.call(this, user.userName),
    userNotes: []
  }
  return result
}

function showSeatStatus(this:RoomHandler, list, params) {
  list.forEach(user => {
    if (user.caption === 'Reserved') {
      const result = { seatId: null, status: null, timestamp: 0 }

      result.seatId = this.parseInt(user.seatId) - 1
      result.status = 'reserved'
      result.timestamp = params.timestamp

      this.fireAnimationEvent('table-player-status', result)
    } else {
      const shiftSeats = { userSeatId: null, timestamp: 0 }
      const handStrengthMeterState: any = {}

      const joinSeatDetails = getJoinSeatInfo.call(this, user)
      if (this.parseString(user.userName) === sfsLoginDetails.username) {
        joinSeatDetails.userSeated = true
      }
      joinSeatDetails.joinSeat.state = 'waitingForBlinds'
      // const userNotes = getUserNotes.call(this, response)

      shiftSeats.userSeatId = joinSeatDetails.joinSeat.seatId
      shiftSeats.timestamp = params.timestamp

      joinSeatDetails.timestamp = null

      handStrengthMeterState.gameHandId = this.parseInt(params.gameHandId)
      handStrengthMeterState.timestamp = params.timestamp

      // Data event
      this.gameState.updateGameState('table-join-seat', joinSeatDetails)

      // Animation events
      this.fireAnimationEvent('table-player-show', joinSeatDetails)
      if (joinSeatDetails.joinSeat) {
        this.fireAnimationEvent('table-get-latest-vpip', { seats: [joinSeatDetails.joinSeat] })
      }

      if (this.parseString(user.userName) === sfsLoginDetails.username) {
        const userSeatedState: any = {}
        const gameState: any = {}
        gameState.removeChips = true

        userSeatedState.userSeated = true
        userSeatedState.timestamp = null

        this.gameState.setState(gameState)

        this.fireAnimationEvent('table-waiting-list-hide', {})
        this.fireAnimationEvent('table-user-seated', userSeatedState)
        this.fireAnimationEvent('table-shift-seats', shiftSeats)
        this.fireAnimationEvent('table-player-hand-strength-meter-show', handStrengthMeterState)
      }
    }
  })

}

function removeLeftUser(this:RoomHandler, params) {
  const user = params.user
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

  if (this.parseString(user.username) === sfsLoginDetails.username) {
    gameState.userInGame = false
    gameState.userSeated = false
    gameState.isSitOut = false
    gameState.isFolded = false
    gameState.userSeatId = null
    gameState.removeChips = false

    freeSeat.userWasSeated = true
    freeSeat.gameHandId = this.parseInt(params.gameHandId)

    userSeatedState.userSeated = false
    userSeatedState.timestamp = null

    this.fireAnimationEvent('table-user-seated', userSeatedState)
    this.fireAnimationEvent('table-common-message-modal-hide', hideState)
    if (this.bustOutModalShown) {
      this.bustOutModalShown = false
    }
  }

  this.gameState.updateGameState('table-free-seat', gameState)

  this.fireAnimationEvent('table-deal-cards-remove-cards', freeSeat)
  this.fireAnimationEvent('table-player-hide', freeSeat)
  this.fireAnimationEvent('table-spinner-timing-stop', freeSeat)

  if (freeSeat.userWasSeated) {
    this.fireAnimationEvent('table-post-blinds-hide', hideState)
    this.fireAnimationEvent('table-player-advance-action-hide', hideState)
    this.fireAnimationEvent('table-player-action-hide', hideState)
    this.fireAnimationEvent('table-rejoin-hide', hideState)
    this.fireAnimationEvent('table-player-tab-cards-hide', hideState)
    this.fireAnimationEvent('table-player-tab-timer-hide', hideState)
    this.fireAnimationEvent('table-player-extra-timer-hide', hideState)
    this.fireAnimationEvent('table-player-hand-strength-meter-hide', hideState)
  }
}

function removeFlashLeftUsers(this:RoomHandler, params) {
  if (this.userList.length > 0 && this.userList.length > params.seatResponseDataList.length) {
    const leftUsers = this.userList.filter(user => user.username !== sfsLoginDetails.username)
      .filter(({ username: id1 }) => !params.seatResponseDataList.some(({ userName: id2 }) => id2 === id1))

    const foldedUsers = {
      seatIds: leftUsers.map((users) => users.seatId),
      userWasSeated: false,
      timestamp: Date.now(),
    }
    const gameState: any = {}
    leftUsers.forEach((user) => {
      gameState.seatId = this.parseInt(user.seatId)
      gameState.timestamp = params.timestamp

      this.gameState.updateGameState('table-free-seat', gameState)
    })

    this.fireAnimationEvent('table-zoom-players-hide', foldedUsers)

  }
}

async function processZoomSeatsInfo(this:RoomHandler, params) {
  const result = { seats: [], timestamp: 0, userSeatId: null, previousUserSeatId: null }
  const findingOpponents = { timestamp: null }

  // TODO - Handling case when table is not changing and user leaves after reset event
  // isGameStarted is false in above case
  if (!params.isGameStarted || params.seatResponseDataList.length === 0) {
    this.setSeatAnimShown(false)
    removeFlashLeftUsers.call(this, params)
    return
  } else {
    this.fireAnimationEvent('table-hide-finding-opponents', findingOpponents)
    this.clearFindingOpponentTimeout()
  }
  const gameState = { userSeatId: null, userSeats: [] }

  const currentUser = params.seatResponseDataList.find((users) => users.userName === sfsLoginDetails.username)

  if (currentUser && params.seatResponseDataList.length === 1) {
    this.setFindingOpponentTimeout(
      setTimeout(() => {
        this.fireAnimationEvent('table-show-finding-opponents', findingOpponents)
      }, DURATION_BLOCKS.OPEN_CARDS_RESET_END),
    )
  }

  if (!currentUser) {
    const currentUserLeft = this.userList.find((users) => users.username === sfsLoginDetails.username)
    if (currentUserLeft) {
      // If current user is leaving remove other players in case of zoom
      const otherUsers = this.userList.filter((users) => users.username !== sfsLoginDetails.username)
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
          gameState.removeChips = false

          freeSeat.userWasSeated = true
          freeSeat.gameHandId = this.parseInt(params.gameHandId)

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

  removeFlashLeftUsers.call(this, params)

  // Not showing sit out players
  params.seatResponseDataList.forEach((user) => {
    const state = getUserCaption.call(this, user)
    const userData = getUserData.call(this, user.userName)
    result.seats.push({
      seatId: user.seatId - 1,
      userId: this.parseInt(user.userId),
      avatarId: this.parseInt(userData.avatarId),
      username: this.parseString(user.userName)?.trim() || 'Anon',
      stake: this.parseFloat(user.userChips),
      level: this.parseString(userData.level),
      device: this.parseString(userData.device || 'Mobile'),
      location: this.parseString(userData.location),
      isKycComplete: this.parseInt(userData.isKycComplete || 0),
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

  const _currentUser = this.userList.find((user) => user.username === sfsLoginDetails.username)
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

async function processGameSeatInfo(this:RoomHandler, params) {
  const result = { seats: [], timestamp: 0, userSeatId: null, previousUserSeatId: null }

  const gameState = { userSeatId: null, userSeats: [] }

  const seatDataList = params.seatResponseDataList

  const currentUser = seatDataList.find((users) => users.userName === sfsLoginDetails.username)

  const hideState: any = {}

  const reJoinState = {
    isAutoSitout: false,
    timestamp: null
  }

  if (currentUser?.caption === 'Sitout') {
    reJoinState.isAutoSitout = currentUser.userChips === 0
    this.fireAnimationEvent('table-player-extra-timer-hide', hideState)
    if ((currentUser.userChips === 0 || (this.roomProperties?.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD && currentUser.userChips < this.roomProperties?.minbuyin)) && !this.bustOutModalShown) {
      const gameState: any = { }
      gameState.gameTableMessagesDetails = {
        id: 299,
        message: 'You need to add more chips to the table in order to continue.',
        timestamp: null,
        isAllInFold: this.roomProperties?.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD
      }
      gameState.gameHandId = params.gameHandId
      this.fireAnimationEvent('table-common-message-show', gameState)
      this.bustOutModalShown = true
    }
    this.fireAnimationEvent('table-rejoin-show', reJoinState)
  } else {
    if (this.bustOutModalShown) {
      this.bustOutModalShown = false
    }
    this.fireAnimationEvent('table-rejoin-hide', hideState)
  }

  if (this.userList.length < seatDataList.length) {
    const newUsers = seatDataList.filter(
      ({ userName: id1 }) => !this.userList.some(({ username: id2 }) => id2 === id1))
    showSeatStatus.call(this, newUsers, params)
  } else if (this.userList.length > seatDataList.length) {
    const leftUsers = this.userList.filter(
      ({ username: id1 }) => !seatDataList.some(({ userName: id2 }) => id2 === id1),
    )

    leftUsers.forEach((user) => {
      if (user.state === 'reserved') {
        const result = { seatId: null, status: null, timestamp: 0 }

        result.seatId = this.parseInt(user.seatId)
        result.status = (currentUser?.isPlaying || (!currentUser?.isPlaying && ['Inuse', 'Sitout'].includes(currentUser?.caption))) ? 'empty' : 'none'
        result.timestamp = params.timestamp

        this.fireAnimationEvent('table-player-status', result)
      } else {
        removeLeftUser.call(this, { ...params, user })
      }
    })
  } else {
    // When user reserves seat, user's original name is coming in game.seat_info
    // once take seat is successful, user's name is coming as "Anon"
    const leftUsers = this.userList.filter(
      (user) => !seatDataList.find((_user) => _user.userName === user.username || (_user.userName.includes('Anon') && (_user.seatId - 1) === user.seatId)),
    )
    if (leftUsers.length) {
      leftUsers.forEach(user => {
        removeLeftUser.call(this, { ...params, user })
      })

    }
    const getReservedPlayers = this.userList.filter(user => user.state === 'reserved')
    if (getReservedPlayers.length) {
      const updatedUsers = []
      getReservedPlayers.forEach(user => {
        const updatedUser = seatDataList.find(_user => (_user.userName === user.username || (_user.userName.includes('Anon') && (_user.seatId - 1) === user.seatId)) && _user.caption !== 'Reserved')
        if (updatedUser) updatedUsers.push(updatedUser)
      })
      if (updatedUsers.length) showSeatStatus.call(this, updatedUsers, params)
    }
  }

  let refreshNotes = false

  seatDataList.forEach((user: any) => {
    refreshNotes = refreshNotes || !!this.userList.find(existingUser => existingUser.username === user.username && existingUser.state !== user.caption && user.caption === 'Inuse')

    const state = getUserCaption.call(this, user)
    const userData = getUserData.call(this, user.userName)
    result.seats.push({
      seatId: user.seatId - 1,
      userId: this.parseInt(user.userId),
      avatarId: this.parseInt(userData.avatarId),
      username: this.parseString(user.userName)?.trim() || 'Anon',
      stake: this.parseFloat(user.userChips),
      level: this.parseString(userData.level),
      device: this.parseString(userData.device || 'Mobile'),
      location: this.parseString(userData.location),
      isKycComplete: this.parseInt(userData.isKycComplete || 0),
      cards: getUserCards.call(this, user.userName),
      caption: user.caption,
      state,
    })
  })
  if (refreshNotes) {
    this.getPlayerNotes()
  }
  result.seats = [...result.seats]

  result.timestamp = params.timestamp
  result.userSeatId = currentUser ? currentUser.seatId - 1 : null

  gameState.userSeatId = currentUser ? currentUser.seatId - 1 : null
  gameState.userSeats = result.seats

  this.gameState.setState(gameState)

  this.setUserList(result.seats)

  this.fireAnimationEvent('table-player-update', result)

}

async function processSeatInfo(this: RoomHandler, params) {
  if (this.roomProperties.gameType === GAME_TYPE.ZOOM_GAME) {
    processZoomSeatsInfo.call(this, params)
  } else {
    processGameSeatInfo.call(this, params)
  }
}

export default {
  responseHandlers: [
    {
      triggerAction: TABLE_EVENT.SEAT_INFO,
      processMethod: processSeatInfo,
    },
  ],
}
