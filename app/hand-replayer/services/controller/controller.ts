import { cloneDeep, findLastIndex } from 'lodash'
import { GameEvent, HandHistory, RoundStartIndex } from '../../typings'
import { delay, Logger } from '../../utils'
import { Connector } from '../connector'

const FLOPS = {
  PREFLOP: 'Pre-flop',
  FLOP: 'Flop',
  TURN: 'Turn',
  RIVER: 'River',
  SHOWDOWN: 'Showdown',
}

export class Controller {
  connector: Connector

  private isPlaying = false
  private handEvents: GameEvent[] = []
  private roundStartIndex?: RoundStartIndex
  private currentEventIndex = -1
  private currentFlopIndex = -1

  private timestamp = ''
  private holeCardEvent?: GameEvent
  private flopList: string[] = []

  private disableNextAction = true
  private disablePrevAction = true

  private dealCardsVisible = false

  constructor() {
    this.connector = new Connector()
  }

  get gameState() {
    return this.connector.gameState
  }

  private setPlaying = (value: boolean) => {
    this.isPlaying = value
    this.connector.fireControlEvent('play', value)
  }

  private setCurrentEventIndex = (value: number) => {
    this.currentEventIndex = value

    this.shouldUpdateCurrentFlopIndex()
    this.shouldUpdateNextActionDisable()
    this.shouldUpdatePrevActionDisable()
  }

  private updateFlopList() {
    const flops: any = []
    if (this.roundStartIndex) {
      flops.push(FLOPS.PREFLOP)

      if (this.roundStartIndex.FLOP !== -1) {
        flops.push(FLOPS.FLOP)

        if (this.roundStartIndex.TURN !== -1) {
          flops.push(FLOPS.TURN)

          if (this.roundStartIndex.RIVER !== -1) {
            flops.push(FLOPS.RIVER)
          }
        }
      }

      if (this.roundStartIndex.SHOWDOWN !== -1) {
        flops.push(FLOPS.SHOWDOWN)
      }
    }

    this.flopList = flops
    this.connector.fireControlEvent('flop-list', flops)
  }

  private shouldUpdateCurrentFlopIndex() {
    let index = 0

    if (this.roundStartIndex) {
      const { FLOP, TURN, RIVER, SHOWDOWN } = this.roundStartIndex

      if (SHOWDOWN !== -1 && this.currentEventIndex > SHOWDOWN) {
        index = this.flopList.length - 1
      } else if (RIVER !== -1 && this.currentEventIndex > RIVER) {
        index = 3
      } else if (TURN !== -1 && this.currentEventIndex > TURN) {
        index = 2
      } else if (FLOP !== -1 && this.currentEventIndex > FLOP) {
        index = 1
      }
    }

    if (index !== this.currentFlopIndex) {
      this.currentFlopIndex = index
      this.connector.fireControlEvent('flop-index', index)
    }
  }

  private shouldUpdateNextActionDisable() {
    const disable = this.currentEventIndex >= this.handEvents.length - 1

    if (disable !== this.disableNextAction) {
      this.disableNextAction = disable
      this.connector.fireControlEvent('disable-next-action', disable)
    }
  }

  private shouldUpdatePrevActionDisable() {
    const disable = this.currentEventIndex <= 3

    if (disable !== this.disablePrevAction) {
      this.disablePrevAction = disable
      this.connector.fireControlEvent('disable-prev-action', disable)
    }
  }

  private setUpTable = (handDetails: any) => {
    const { handId, events, roundStartIndex, roomProperty, userSeats, userSeatId, currentUser, holeCardEvent } =
      handDetails
    const { gameNumberOfCards, bigBlind, smallBlind, gameId, isRit, ante } = roomProperty

    this.handEvents = events
    this.roundStartIndex = roundStartIndex
    this.holeCardEvent = holeCardEvent
    this.dealCardsVisible = false

    this.setCurrentEventIndex(0)
    this.updateFlopList()

    const gameState: any = {}
    gameState.gameNumberOfCards = gameNumberOfCards
    gameState.userSeated = userSeatId !== -1
    gameState.userInGame = userSeatId !== -1
    gameState.userSeats = cloneDeep(userSeats)
    gameState.userSeatId = userSeatId
    gameState.gameBigBlind = bigBlind
    gameState.gameSmallBlind = smallBlind
    gameState.gameId = gameId
    gameState.gameRitAllowed = isRit
    gameState.ante = ante

    this.connector.init({ userList: userSeats, roomProperties: cloneDeep(roomProperty), handId, currentUser, gameState })
    this.connector.fireAnimationEvent('table-init', this.connector.gameState, false)
  }

  private triggerEvent = (event: any, animate = true) => {
    Logger.log(`HandPlayer -> Firing connector event - ${JSON.stringify(event)}`)
    if (event?.cmd === "game.hole_cards") {
      this.dealCardsVisible = true
    } else if (event?.cmd === "game.show_hole_cards") {
      this.dealCardsVisible = false
    }

    this.connector.handleExtensionResponse(event, animate)
  }

  private triggerResetEvent = (params?: any) => {
    const event = { cmd: 'game.reset_data', params: { timestamp: new Date(), ...(params || { resetAll: true }) } }
    this.triggerEvent(event, false)
  }

  private resetOpenCards = (key: number) => {
    const index = [0, 3, 4, 5, 5][key]
    const params = { openCards: { index } }
    this.triggerResetEvent(params)
  }

  private resetPlayerStatus = () => {
    this.triggerResetEvent({ status: true })
  }

  private resetDealCards = () => {
    this.dealCardsVisible = false
    this.triggerResetEvent({ dealCards: true })
  }

  private resetBankChips = () => {
    this.triggerResetEvent({ bankChips: true })
  }

  private resetUserChips = () => {
    this.triggerResetEvent({ userChips: true })
  }

  private resetRit = () => {
    this.triggerResetEvent({ rit: true })
  }

  private resetWinner = () => {
    this.triggerResetEvent({ winner: true })
  }

  private resetPlayer = () => {
    this.triggerResetEvent({ player: true })
  }

  private commonBlocksReset = (index = -1) => {
    this.resetPlayer()
    this.resetUserChips()
    this.resetWinner()
    this.resetRit()
    this.resetBankChips()

    if (!this.dealCardsVisible) {
      this.resetDealCards()
      this.triggerHoleCardEvents()
    }

    if (index === 0) {
      this.resetDealCards()
    }
  }

  private triggerEventsFrom = (index: number, count: number) => {

    if (index + count >= this.handEvents.length) {
      return
    }

    if (count < 1) {
      count = this.handEvents.length - index
    }
    let i = 0
    while (i < count) {
      this.triggerEvent(this.handEvents[index + i], false)
      i++
    }

    this.setCurrentEventIndex(index + i)
  }

  private triggerHoleCardEvents = () => {
    if (this.holeCardEvent?.cmd) {
      this.triggerEvent(this.holeCardEvent, false)
    }
  }

  private handleHandReplayEvents = async (timestamp: any) => {
    const gameplay: any[] = this.handEvents.slice(this.currentEventIndex)
    for (const event of gameplay) {

      this.triggerEvent(event)
      await delay(event.delay || 0)
      if (!this.isPlaying || timestamp !== this.timestamp) {
        break
      }
      this.setCurrentEventIndex(this.currentEventIndex + 1)
    }

    // after last event, stop playing
    if (this.currentEventIndex >= this.handEvents.length) {
      // wait to complete the winning animation, then pause player
      await delay(1000)
      if (timestamp === this.timestamp) {
        this.pauseHandReplay()
      }
    }
  }

  private playHandReplay = () => {
    if (this.currentEventIndex >= this.handEvents.length) {
      // Restart game play
      this.setCurrentEventIndex(0)
      this.triggerResetEvent()
      this.reset()
    }

    this.setPlaying(true)
    this.handleHandReplayEvents(this.timestamp)
  }

  private pauseHandReplay = () => {
    this.setPlaying(false)
  }

  private reset = () => {
    Logger.log('PokerTableViewReplayer : reset')
    this.triggerResetEvent()
    this.setPlaying(false)
    this.timestamp = ''
    this.connector.setUserList([])
  }

  public initNewHand = (handDetails: HandHistory) => {
    this.reset()
    Logger.log('PokerTableViewReplayer : play Hand history', JSON.stringify(handDetails))
    this.setUpTable(handDetails)
    this.timestamp = Date().toString()
    this.playHandReplay()
  }

  public playFlop = (index: number) => {
    if (index === this.currentFlopIndex || !this.roundStartIndex) {
      return
    }

    this.timestamp = Date().toString()
    const flop = this.flopList[index]
    let newIndex = this.roundStartIndex.PREFLOP

    if (index < this.currentFlopIndex) {
      this.resetOpenCards(index)
    }

    this.commonBlocksReset(index)

    if (this.roundStartIndex[flop.toUpperCase()]) {
      newIndex = this.roundStartIndex[flop.toUpperCase()]
    }

    const isShowDown = newIndex === this.roundStartIndex.SHOWDOWN
    this.triggerEventsFrom(newIndex, isShowDown ? -1 : 3) // in case of showdown trigger remaining all events

    if (this.isPlaying && !isShowDown) {
      this.playHandReplay()
    } else {
      this.pauseHandReplay()
    }
  }

  public playNextAction = async () => {
    if (this.disableNextAction) {
      return
    }

    this.timestamp = Date().toString()
    this.setPlaying(false)

    const events: any = []
    let i = this.currentEventIndex

    while (i < this.handEvents.length) {
      const event: any = this.handEvents[i]
      events.push(event)
      if (event.cmd === 'game.player_turn') {
        events.push(this.handEvents[i + 1]) // push game.seat event
        events.push(this.handEvents[i + 2]) // push game.potInfo event
        events.push(this.handEvents[i + 3]) // push game.seatInfo event
        break
      }
      i++
    }

    if (events.length > 0) {
      for (const e of events) {
        this.triggerEvent(e, false)
      }
      this.setCurrentEventIndex(this.currentEventIndex + events.length)
    }
  }

  public playPrevAction = () => {
    // first user event index is 3
    if (this.disablePrevAction || !this.roundStartIndex) {
      return
    }

    this.timestamp = Date().toString()
    this.setPlaying(false)

    const { roundStartIndex, handEvents, currentEventIndex } = this
    let prevSeatEventIndex = currentEventIndex
    let count = 0
    let seatEvent: any

    // find 2nd last game.seat event
    while (prevSeatEventIndex !== 0 && count < 2) {
      prevSeatEventIndex--
      if (handEvents[prevSeatEventIndex].cmd === 'game.seat') {
        if (!seatEvent) {
          seatEvent = handEvents[prevSeatEventIndex]
        }
        count++
      }
    }

    if (prevSeatEventIndex === 0) {
      // play from begining
      this.triggerResetEvent()
      this.setCurrentEventIndex(0)
    } else {

      // check if previous action is not in same round
      const index = Object.values(roundStartIndex).findIndex(
        (roundIndex) => roundIndex <= currentEventIndex && roundIndex > prevSeatEventIndex,
      )

      if (index > 0) {
        this.resetOpenCards(index - 1)
        this.commonBlocksReset()
      }

      // revert the last user action
      if (seatEvent) {
        const { params, cmd } = seatEvent
        const betAmout = params.betAmout - params.currentActionChips
        const caption = params.lastAction ?? 'Reset'
        this.triggerEvent({
          cmd,
          params: { ...params, betAmout, caption },
        })
      }
    }

    this.triggerEvent(this.handEvents[prevSeatEventIndex - 1]) // game.player_turn event
    this.triggerEventsFrom(prevSeatEventIndex, 3)
  }

  public togglePlay = () => {
    if (this.isPlaying) {
      this.pauseHandReplay()
    } else {
      this.playHandReplay()
    }
  }

  public onMount = (handler: any) => {
    Logger.log('PokerTableViewReplayer : mount')
    this.connector.attachEventHandler(handler)
  }

  public onUmount = () => {
    Logger.log('PokerTableViewReplayer : unmount')
    this.reset()
    this.connector.detachEventHandler()
  }
}
