import { Logger } from '@baazi-games/rn-services-logger'

export class GameState {
  isOFC = true

  userStake = null

  gameType = null

  gameMinBuyIn = null

  gameMaxBuyIn = null

  reserveSeatTimer = null

  reservedSeatId = null

  gameId: number | null = null

  gameTitle = null

  userInGame = false

  userSeated = false

  userSeatId = null

  sitOutNextHand = false

  exitNextHand = false

  autoReady = false

  fantasy = {}

  isTableActive = false

  chatMessages = []

  pointValue = 0

  userSeats = []

  isBuyInOpen = false

  coinType = COIN_TYPE.CASH

  public setState(params: Partial<GameState>): this {
    if (params) {
      Object.keys(params).forEach((key) => {
        this[key] = params[key]
      })
    }

    return this
  }

  public updateGameState(event: string, params: any): void {
    this.setState(params)
    Logger.log(`Data events - ${event}`, JSON.stringify(params))
    if (event === 'table-join-seat') {
      this.userSeats.push(params.joinSeat)
      if (params.joinSeat.userId === params.selfPlayerId) {
        this.userInGame = true
        this.userSeated = true
        this.userSeatId = params.joinSeat.seatId
        this.userStake = params.joinSeat.stake
        this.sitOutNextHand = params.joinSeat.sitOutNextHand
        this.exitNextHand = params.joinSeat.exitNextHand
        this.autoReady = params.joinSeat.autoReady
      }
      // TODO: Uncomment for notes functionality
      // this.userNotes = [...this.userNotes, ...params.joinSeat.userNotes]
    } else if (event === 'table-free-seat') {
      const userPosition = this.userSeats.findIndex((user) => user.seatId === params.seatId)
      userPosition >= 0 && this.userSeats.splice(userPosition, 1)
      if (params.isSelfUserQuit) {
        this.userInGame = false
        this.userSeated = false
        this.userSeatId = null
        this.userStake = null
        this.sitOutNextHand = false
        this.exitNextHand = false
        this.autoReady = false
      }
    } else if (event === 'table-reset') {
      if (params.seats) {
        params.seats.forEach((user) => {
          const userIndex = this.userSeats.findIndex((userInfo) => userInfo.seatId === user.seatId)
          if (userIndex >= 0) {
            this.userSeats[userIndex].stake = user.currentBalance
            this.userSeats[userIndex].userId = user.playerId
            this.userSeats[userIndex].username = user.name
            this.userSeats[userIndex].avatarId = user.avatar
          }
        })
      }
    } else if (event === 'table-update-user-notes') {
      // TODO: Uncomment for notes functionality
      // this.updatePlayerUserNotes(params)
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

  public resetGameState(): void {
    const reset = {
      isOFC: true,
      userStake: null,
      gameType: null,
      gameMinBuyIn: null,
      gameMaxBuyIn: null,
      reserveSeatTimer: null,
      reservedSeatId: null,
      gameId: 2,
      gameTitle: null,
      userInGame: false,
      userSeated: false,
      userSeatId: null,
      sitOutNextHand: false,
      exitNextHand: false,
      autoReady: false,
      fantasy: {},
      isTableActive: false,
      chatMessages: [],
      pointValue: 0,
      userSeats: []
    }
    this.setState(reset)
  }
}
