import { Logger } from '@baazi-games/rn-services-logger'

interface UserSeat {
  seatId: number
  stake?: number
  cards?: string[]
}

interface BetChips {
  seatId: number
  amount: number
  balance: number
}

export class GameState {
  gameId = 2

  gameTitle = null

  userInGame = false

  userSeated = false

  userSeats: UserSeat[] = []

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

  isSplashInProgress = false

  isSelfPowerUpInProgress = false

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

  gameTransferLimit = 0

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

  removeChips = false

  isTutorial = false

  handStrength = null

  userBestHand = []

  userBestHandDoubleBoard = []

  seatId = null

  coinType = null

  isOFC = false

  isSuperHoldem = false

  isSplashThePotEnabled = false

  get currentUser(): UserSeat | undefined {
    return this.userSeats.find((user) => this.userSeatId === user.seatId)
  }

  setGameState = this.setState

  public setState(params: Partial<GameState>): void {
    if (params) {
      Object.keys(params).forEach((key) => {
        if (key === 'gameHandId' || key === 'lastGameResetHandId') {
          Logger.log(`Key - ${key} value - ${params[key]}`)
        }
        this[key] = params[key]
      })
    }
  }

  public replaceZoomGameState(): void {
    const reInitialize = {
      flopState: null,
      currentBetAmount: 0,
      isHandFinished: false,
      gameTotalPotAmount: null,
      openCards: [],
      turnSeatId: null,
      chatMessages: [],
      userSeats: []
    }
    this.setState(reInitialize)
  }

  public updateGameState(event: string, params: Record<string, unknown>): void {
    this.setState(params)
    Logger.log(`Data events - ${event}`, JSON.stringify(params))
    if (event === 'table-bet-chips') {
      Logger.log('gameState 1', this.userSeatId, params.betChipsInfo)
      if (params.betChipsInfo) {
        const foundUser = (params.betChipsInfo as BetChips[]).find(
          (user) => user.seatId === this.userSeatId
        )
        Logger.log('gameState 2', foundUser)

        if (foundUser) {
          this.currentBetAmount = foundUser.amount
          this.isHandFinished = false
        }

        (params.betChipsInfo as BetChips[]).forEach((betUser) => {
          const userIndex = this.userSeats.findIndex((userInfo) => userInfo.seatId === betUser.seatId)
          if (userIndex >= 0) {
            this.userSeats[userIndex].stake = betUser.balance
          }
        })
      }
    } else if (event === 'table-join-seat') {
      this.userSeats.push(params.joinSeat as UserSeat)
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
    }
    // Updating in case of zoom games
    else if (event === 'table-update-auto-sitout-status') {
      this.isAutoSitout = params.isAutoSitout as boolean
    } else if (event === 'table-update-seat') {
      if (Array.isArray(params.seats)) {
        params.seats.forEach((user: { seatId: number; balance: number }) => {
          const userIndex = this.userSeats.findIndex((userInfo) => userInfo.seatId === user.seatId)
          if (userIndex >= 0) {
            this.userSeats[userIndex].stake = user.balance
          }
        })
      }
    }
  }
}
