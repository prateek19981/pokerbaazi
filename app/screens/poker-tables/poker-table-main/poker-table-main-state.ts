import { Logger } from '@baazi-games/rn-services-logger'

interface Notes {
  _userNotes?,
  _playerUserNotes
}

export class GameState {

  playerUserNotes = {}

  gameId = 2

  gameTitle = null

  userInGame = false

  userSeated = false

  userSeats = []

  userSeatId = null

  gameSmallBlind = null

  gameName = ''

  anteAmount = 0

  gameBigBlind = null

  userStake = null

  isSitOut = false

  isFolded = false

  flopState = null

  currentBetAmount = 0

  isHandFinished = false

  userNotes = []

  gameTotalPotAmount = null

  gameNumberOfSeats = 0

  isTourney = false

  isAutoSitout = false

  gameNumberOfCards = null

  gameAntiBankingTime = null

  openCards = []

  turnSeatId = null

  sitOutNextHand = null

  gameReBuyAllowed = false

  gameAutoReBuyAllowed = false

  gameAutoDoubleReBuyAllowed = false

  gameAutoAddOnAllowed = false

  gameOptionAutoDoubleReBuyChecked = false

  gameOptionAutoReBuyChecked = false

  gameOptionAutoAddOnChecked = false

  gameOptionStraddleChecked = false

  gameOptionRitChecked = false

  gameRitAllowed = false

  gameStraddleAllowed = false

  gameAnonymous = false

  reserveSeatTimer = null

  reservedSeatId = null

  reserveSeatMessage = null

  isTopUpAllowed = false

  topUpAvailabilityMessage = null

  topUpMessageStatus = null

  tourneyId = null

  gameType = null

  gameMinBuyIn = null

  gameMaxBuyIn = null

  gameTourneyStakeDetails = []

  isProgressiveBounty = false

  isPrivateTable = false

  chatMessages = []

  isFinalGame = false

  isBuyInOpen = false

  isPracticeGame = false

  gameHandId = null
  /**
   * Indicates the gameHandId of last hand stored on client.
   * Only gets updated when client receives `game.reset` event.
   * Used for handling edge cases -> resetting stale table ui
   * WARNING: Do not update this in any other event. */
  lastGameResetHandId = null

  tableThemeId = 0

  finalTableThemeId = 0

  isDealMaking = false

  isSng = false

  isFreeRollTourney = false

  isChatBlocked = false

  isCashGame = false

  isZoomGame = false

  isJoinSimilarTableAllowed = false

  maxTablesPerUser = 0

  isAllInFold = false

  removeChips = true

  isTutorial = false

  handStrength = null

  userBestHand = []

  seatId = null

  get currentUser(): any {
    return this.userSeats.find(user => this.userSeatId === user.seatId)
  }

  setGameState = this.setState
  // TODO - Handle notes using only one variable either userNotes or playerUserNotes
  updatePlayerUserNotes({ _userNotes, _playerUserNotes } : Notes) {
    // Handling for NGE
    if (_userNotes?.length) {
      const existingNoteIndex = this.userNotes.findIndex(note => note.userName === _userNotes[0].userName)
      if (existingNoteIndex > -1) {
        this.userNotes.splice(existingNoteIndex, 1, _userNotes[0])
      } else {
        this.userNotes = [...this.userNotes, ..._userNotes]
      }
    }
    Object.keys(_playerUserNotes).forEach((key) => {
      this.playerUserNotes[key] = _playerUserNotes[key]
    })
  }

  public setState(params: any) {
    if (params) {
      Object.keys(params).forEach((key) => {
        if (key === "gameHandId" || key === "lastGameResetHandId") {
          Logger.log(`Key - ${key} value - ${params[key]}`)
        }
        this[key] = params[key]
      })
    }
  }

  public replaceZoomGameState() {
    const reInitialize = {
      flopState: null,
      currentBetAmount: 0,
      isHandFinished: false,
      userNotes: [],
      gameTotalPotAmount: null,
      openCards: [],
      turnSeatId: null,
      chatMessages: [],
      userSeats: []
    }
    this.setState(reInitialize)
  }

  public updateGameState(event: string, params: any) {
    this.setState(params)
    Logger.log(`Data events - ${event}`, JSON.stringify(params))
    if (event === 'table-bet-chips') {
      Logger.error('gameState 1', this.userSeatId, params.betChipsInfo)
      if (params.betChipsInfo) {
        const user = params.betChipsInfo.find((user) => user.seatId === this.userSeatId)
        Logger.error('gameState 2', user)

        if (user) {
          this.currentBetAmount = user.amount
          this.isHandFinished = false
        }

        params.betChipsInfo.forEach((user) => {
          const userIndex = this.userSeats.findIndex((userInfo) => userInfo.seatId === user.seatId)
          if (userIndex >= 0) {
            this.userSeats[userIndex].stake = user.balance
          }
        })
      }
    } else if (event === 'table-join-seat') {
      this.userSeats.push(params.joinSeat)
      this.userNotes = [...this.userNotes, ...params.joinSeat.userNotes]
    } else if (event === 'table-free-seat') {
      const userPosition = this.userSeats.findIndex((user) => user.seatId === params.seatId)
      userPosition >= 0 && this.userSeats.splice(userPosition, 1)
    } else if (event === 'table-reset') {
      const userSeatIndex = this.userInGame ? this.userSeats?.findIndex((user) => user.seatId === this.userSeatId) : -1

      if (userSeatIndex >= 0) {
        this.userSeats[userSeatIndex].cards = []
      }

      this.gameTotalPotAmount = null
    }

    // else if (event === 'table-update-tourney-blinds') {
    //   gameState.gameSmallBlind = params.gameSmallBlind
    //   gameState.gameBigBlind = params.gameBigBlind
    // }
    else if (event === 'table-user-sit-out') {
      if (params.status === 'sitOut') {
        const userIndex = this.userSeats.findIndex((seat) => seat.seatId === params.seatId)
        if (userIndex >= 0) {
          this.userSeats[userIndex].cards = []
        }
      }
    } else if (event === 'table-final-table') {
      this.isFinalGame = true
    } else if (event === 'table-update-user-notes') {
      this.updatePlayerUserNotes(params)
    }
    // Updating in case of zoom games
    else if (event === 'table-update-auto-sitout-status') {
      this.isAutoSitout = params.isAutoSitout
    } else if (event === 'table-update-seat') {
      if (params.seats) {
        params.seats.forEach((user) => {
          const userIndex = this.userSeats.findIndex((userInfo) => userInfo.seatId === user.seatId)
          if (userIndex >= 0) {
            this.userSeats[userIndex].stake = user.balance
          }
        })
      }
    }
  }
}
