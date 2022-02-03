import { DURATION_BLOCKS } from '../../../../screens/poker-tables/poker-table-view/poker-table-view.config'
import { RoomHandler } from '../../connector'
import { SEAT_INFO_REQUEST } from '../sfs-connector-methods'

function getUserCaption(this: RoomHandler, user) {
  if (user.caption === 'Inuse') {
    return 'none'
  } else if (user.caption === 'Sitout') {
    // Disabling sit out for now
    // return 'sitOut'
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
  const result = { avatarId: null, userId: null, level: null, device: null, location: null }
  if (userInRoom) {
    const userThemeSettings = userInRoom?.getVariable('userThemeSettings')?._value
      ? JSON.parse(userInRoom.getVariable('userThemeSettings')._value)
      : null
    const sfsUserSpecificData = userInRoom?.getVariable('sfsUserSpecificData')?._value
      ? JSON.parse(userInRoom.getVariable('sfsUserSpecificData')._value)
      : null
    if (userThemeSettings) {
      result.avatarId = userThemeSettings.avatarImage
      result.userId = userThemeSettings.userId
    }
    if (sfsUserSpecificData) {
      result.level = sfsUserSpecificData.level
      result.device = sfsUserSpecificData.device
      result.location = sfsUserSpecificData.location
    }
  }

  return result
}

// TODO - Refactor
async function processSeatInfo(this: RoomHandler, params) {
  const result = { seats: [], timestamp: 0, userSeatId: null, previousUserSeatId: null, currentUserData: null }
  const findingOpponents = { timestamp: null }
  let areSeatsChanged = false

  // TODO - Confirm leave seat use case

  const currentUser = params.seatResponseDataList.find((users) => users.userName === this.sfs.mySelf._name)

  if (currentUser && params.seatResponseDataList.length === 1) {
    this.setFindingOpponentTimeout(
      setTimeout(() => {
        this.fireAnimationEvent('table-show-finding-opponents', findingOpponents)
      }, DURATION_BLOCKS.OPEN_CARDS_RESET_END),
    )
  }

  if (params.seatResponseDataList.length > 1) {
    this.fireAnimationEvent('table-hide-finding-opponents', findingOpponents)
    this.clearFindingOpponentTimeout()
  }

  if (!currentUser) {
    const currentUserLeft = this.userList.find((users) => users.username === this.sfs.mySelf._name)
    if (currentUserLeft) {
      // If current user is leaving remove other players in case of zoom
      const otherUsers = this.userList.filter((users) => users.username !== this.sfs.mySelf._name)
      const gameState: any = {}
      const handStrength: any = {}
      const hideState: any = {}
      const userSeatedState: any = {}
      const freeSeat = { seatIds: null, gameHandId: null, userWasSeated: false, timestamp: 0, seatId: null }

      freeSeat.seatIds = otherUsers.map((users) => this.parseInt(users.seatId))
      freeSeat.timestamp = params.timestamp

      // gameState.seatId = this.parseInt(user.seatId)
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

      // freeSeat.seatId = currentUserLeft.seatId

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

      this.setUserList([{ ...currentUserLeft }])
    }
    this.setFoldedUsers([])
    return
  }

  if (
    this.userList.length > 0 &&
    this.userList.length > params.seatResponseDataList.length
  ) {
    const leftUsers = this.userList.filter(
      ({ username: id1 }) => !params.seatResponseDataList.some(({ userName: id2 }) => id2 === id1),
    )

    if (this.tableResetEvent) {
      const sitOutUsers = this.userList.filter(
        ({ username: id1 }) => params.seatResponseDataList.some(({ userName: id2, caption }) => id2 === id1 && caption === 'Sitout'),
      )
      // Removing reference for sit out players
      const removeUsers = [...leftUsers, ...sitOutUsers]
      const foldedUsers = {
        seatIds: removeUsers.map((users) => users.seatId),
        userWasSeated: false,
        timestamp: Date.now(),
      }
      const gameState:any = {}
      removeUsers.forEach(user => {
        gameState.seatId = this.parseInt(user.seatId)
        gameState.timestamp = params.timestamp

        this.fireDataEvent('table-free-seat', gameState)
      })

      this.fireAnimationEvent('table-zoom-players-hide', foldedUsers)
      this.setTableResetEvent(false)

    } else {
      leftUsers
        .filter((user) => user.state !== 'fold')
        .forEach((user) => {
          user.state = 'fold'
          this.foldedUsers.push(user)
          const foldDetails = { seatId: null, timestamp: 0 }

          foldDetails.seatId = user.seatId
          foldDetails.timestamp = params.timestamp

          this.fireAnimationEvent('table-deal-cards-remove-cards', foldDetails)
        })
    }

  }

  // When seats are changed after game.all_data event
  let previousUserSeatId = null
  if (this.userList.length > 0) {
    for (let i = 0; i < this.userList.length; i++) {
      const user = params.seatResponseDataList.find((user) => user.userName === this.userList[i].username)
      if (user && user.seatId - 1 !== this.userList[i].seatId) {
        areSeatsChanged = true
        break
      }
    }

    if (areSeatsChanged) {
      const currentUser = this.userList.find((user) => user.username === this.sfs.mySelf._name)
      if (currentUser) {
        previousUserSeatId = currentUser.seatId
      }
    }
  }

  // Not showing sit out players
  params.seatResponseDataList.filter(user => user.caption !== 'Sitout').forEach((user) => {
    const state = getUserCaption.call(this, user)
    const userData = getUserData.call(this, user.userName)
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

  result.seats = [...result.seats, ...this.foldedUsers]

  result.timestamp = params.timestamp

  this.setUserList(result.seats)

  const _currentUser = this.userList.find((user) => user.username === this.sfs.mySelf._name)
  result.userSeatId = _currentUser?.seatId ?? -1

  if (areSeatsChanged && this.playersChanged) {
    // If seats are changed clear previous player block and place them on latest seats
    // console.log('table-player-init-clear')
    this.fireAnimationEvent('table-player-init-clear', result)
  } else {
    if (this.userList.length === 1 && areSeatsChanged) {
      // Shift user seat if it was changed
      // console.log('table-zoom-shift-seat')
      if (previousUserSeatId !== null) {
        result.currentUserData = _currentUser
        result.timestamp = null
        result.previousUserSeatId = previousUserSeatId
        this.fireAnimationEvent('table-zoom-shift-seats', result)
      }
    } else if (this.playersChanged) {
      // after scale out animation use table-player-init
      // console.log('table-player-init')
      this.fireAnimationEvent('table-player-init', result)
    } else if (this.userList.length > 1) {
      // console.log('table-zoom-players-show')
      if (previousUserSeatId !== null) {
        result.currentUserData = _currentUser
        result.timestamp = null
        result.previousUserSeatId = previousUserSeatId
        this.fireAnimationEvent('table-zoom-shift-seats', result)
      }
      result.timestamp = params.timestamp
      result.seats = result.seats.filter((user) => user.username !== this.sfs.mySelf._name)
      this.fireAnimationEvent('table-zoom-players-show', result)
      this.setPlayersChanged(true)
    }
  }

  // Disabling sit out

  // if (currentUser && currentUser.caption === 'Sitout' && !this.bustOutShown) {
  //   const reJoin = { isAutoSitout: false }
  //   if (this.parseFloat(currentUser.userChips) === 0) {
  //     reJoin.isAutoSitout = true
  //     this.fireDataEvent('table-update-auto-sitout-status', reJoin)
  //     const gameState: any = {}
  //     gameState.gameTableMessagesDetails = {
  //       id: 299,
  //       message: 'You need to add more chips to the table in order to continue.',
  //       timestamp: null,
  //     }
  //     gameState.gameHandId = this.parseInt(this.gameHandId)
  //
  //     // Show no balance message
  //     this.fireAnimationEvent('table-common-message-show', gameState)
  //     this.setBustOutShown(true)
  //   }
  //   this.fireAnimationEvent('table-rejoin-show', reJoin)
  // }
}

export default {
  responseHandlers: [
    {
      triggerAction: SEAT_INFO_REQUEST,
      processMethod: processSeatInfo,
    },
  ],
}
