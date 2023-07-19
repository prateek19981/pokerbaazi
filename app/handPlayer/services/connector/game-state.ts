import { Logger } from '../../utils'

export class GameState {
  gameId = 2
  userInGame = false
  userSeated = false
  userSeats: any[] = []
  userSeatId = null
  gameSmallBlind = null
  gameBigBlind = null
  isFolded = false
  flopState = null
  currentBetAmount = 0
  gameTotalPotAmount = null
  gameNumberOfCards = null
  openCards = []
  gameRitAllowed = false
  gameHandId = null

  setGameState = this.setState

  public setState(params: any) {
    if (params) {
      Object.keys(params).forEach((key) => {
        this[key] = params[key]
      })
    }
  }

  public updateGameState(event: string, params: any) {
    this.setState(params)
    Logger.log(`Data events - ${event}`, JSON.stringify(params))
    if (event === 'table-bet-chips') {
      Logger.error('gameState 1', this.userSeatId, params.betChipsInfo)
      if (params.betChipsInfo) {
        const user = params.betChipsInfo.find((user: any) => user.seatId === this.userSeatId)
        Logger.error('gameState 2', user)

        if (user) {
          this.currentBetAmount = user.amount
        }

        params.betChipsInfo.forEach((user: any) => {
          const userIndex = this.userSeats.findIndex((userInfo: any) => userInfo.seatId === user.seatId)
          if (userIndex >= 0) {
            this.userSeats[userIndex].stake = user.balance
          }
        })
      }
    } else if (event === 'table-reset') {
      const userSeatIndex = this.userInGame ? this.userSeats?.findIndex((user) => user.seatId === this.userSeatId) : -1

      if (userSeatIndex >= 0) {
        this.userSeats[userSeatIndex].cards = []
      }
      this.gameTotalPotAmount = null
    }
  }
}
