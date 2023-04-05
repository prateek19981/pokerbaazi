import EventEmitter from 'events'
import { Logger } from '@baazi-games/rn-services-logger'
import { hash } from '@utils'

import * as CONSTANTS from './methods/dummy-connector-methods'
import leaveSeat from './methods/game-table/table-leave-seat'
import topUpLoad from './methods/game-table/table-top-up-load'
import topUp from './methods/game-table/table-top-up'
import sendEmoji from './methods/game-table/table-send-emoji'
import sitOut from './methods/game-table/table-sitout'
import autoPostBB from './methods/game-table/table-auto-post-bbr-state-request'
import playerNotes from './methods/game-table/table-player-notes'
import advancePlayerAction from './methods/game-table/table-advance-player-action-request'
import joinGameAfterSitOut from './methods/game-table/join-game-request-after-sitout'
import showHoleCards from './methods/game-table/table-show-hole-cards'
import leaveZoomGame from './methods/game-table/table-leave-zoom-game'
import gameInit from './methods/game-table/table-game-init'
import seatInfo from './methods/game-table/table-seat-info'
import seatAction from './methods/game-table/table-seat-action'
import gameReady from './methods/game-table/table-game-ready'
import potInfo from './methods/game-table/table-pot-info'
import gameStart from './methods/game-table/table-start-game-details'
import userTurn from './methods/game-table/table-user-turn'
import dealerCards from './methods/game-table/table-dealer-cards-details'
import holeCards from './methods/game-table/table-user-hole-cards-details'
import cumulativeWinnerInfo from './methods/game-table/table-game-cumulative-winner-info'
import playerInfo from './methods/game-table/table-player-info'
import tableQuit from './methods/game-table/table-quit'
import throwObject from './methods/game-table/table-throw-object'
import handStrength from './methods/game-table/table-hand-strength'
import resetTableData from './methods/game-table/table-reset'
import tableGetWinningPercentage from './methods/game-table/table-get-winning-percentage'
import tableDealerChat from './methods/game-table/table-dealer-chat'
import zoomLobbyPlayerStatus from './methods/game-table/table-zoom-lobby-player-status'
import { GameState } from '../../screens/poker-tables/poker-table-main/poker-table-main-state'
import { processGameRaiseAction } from './methods/game-table/table-game-raise'

export abstract class DummyBaseConnector extends EventEmitter.EventEmitter {

  protected _pendingResponses = {}
  protected _responseTimers: any = {}

  public parseInt(value, defaultValue = 0): number {
    return value === undefined || value === null || isNaN(+value) ? defaultValue : parseInt(value)
  }

  public parseFloat(value, defaultValue = 0.0): number {
    return value === undefined || value === null || isNaN(+value) ? defaultValue : parseFloat(value)
  }

  public parseString(value, defaultValue = ''): string {
    return value === undefined || value === null ? defaultValue : String(value)
  }

  public parseBool(value, defaultValue = false): boolean {
    return value === undefined || value === null ? defaultValue : !!value
  }

  public encodeBase64(value: string): string {
    return Buffer.from(value).toString('base64')
  }

  public decodeBase64(value: string): string {
    return Buffer.from(value, 'base64').toString()
  }

  public getId(prefix: string, value: string) {
    return `${prefix}-${hash(value)}`
  }

  public fireDataEvent(type, params) {
    return this.emit('sfsConnector', 'data', type, params)
  }

  public fireLobbyDataEvent(type, params) {
    return this.emit('zoomLobbyConnector', 'data', type, params)
  }

  public fireAnimationEvent(type, params) {
    return this.emit('sfsConnector', 'animation', type, params)
  }

  public fireRequestEvent(type, params) {
    return this.emit('sfsConnector', 'request', type, params)
  }

  public attachEventHandler(eventHandler: (type: string, event: string, params: any) => void, eventFilter?: string) {
    const listener = (type: string, event: string, params: any) => {
      if (eventFilter && eventFilter !== event) {
        return null
      }
      eventHandler(type, event, params)
    }
    this.on('sfsConnector', listener)
    return () => this.detachEventHandler(listener)
  }

  // Detaches socket event listener when game table screen unmounts
  public detachEventHandler(listener?: (...args: any[]) => void) {
    if (listener) {
      this.removeListener('sfsConnector', listener)
    } else {
      this.removeAllListeners('sfsConnector')
    }
  }

  public attachClickEventHandler(resolve) {
    const listener = () => {
      resolve()
    }
    this.on('userClicked', listener)
    return () => this.detachClickEventHandler(listener)
  }

  public attachNextEventHandler(resolve) {
    const listener = () => {
      resolve()
    }
    this.on('nextButtonClicked', listener)
    return () => this.detachClickEventHandler(listener)
  }

  public detachClickEventHandler(listener?: (...args: any[]) => void) {
    if (listener) {
      this.removeListener('userClicked', listener)
    } else {
      this.removeAllListeners('userClicked')
    }
  }

  public detachNextEventHandler(listener?: (...args: any[]) => void) {
    if (listener) {
      this.removeListener('nextButtonClicked', listener)
    } else {
      this.removeAllListeners('nextButtonClicked')
    }
  }

  protected getVariable(type, variableName:string) {
    return JSON.parse(type.getVariable(variableName)?.value ?? null)
  }
}

interface UserList {
  cards: any
  seatId: number
  stake: number
  username: string
  state: string
  userId: number
  avatarId: number
  level: string
  device: string
  location: string
}

export class DummyRoomHandler extends DummyBaseConnector {
  protected room: any
  protected userList: Array<UserList> = []
  private _roomProperties: any
  protected gameHandId: number
  protected seatAnimShown = false
  protected findingOpponentTimeout = null
  protected tableInitialized = false
  protected previousUserSeatId = null
  protected currentUser = null
  protected gameState = new GameState()

  handleRaiseAmount = processGameRaiseAction

  get roomProperties(): any {
    return this._roomProperties
  }

  processExtensionResponse() {
    return {
      [CONSTANTS.GAME_INIT_REQUEST]: gameInit,
      [CONSTANTS.SEAT_INFO_REQUEST]: seatInfo,
      [CONSTANTS.SEAT_REQUEST]: seatAction,
      [CONSTANTS.GAME_READY_REQUEST]: gameReady,
      [CONSTANTS.POT_INFO_REQUEST]: potInfo,
      [CONSTANTS.AUTO_POST_BB_REQUEST]: autoPostBB,
      [CONSTANTS.GAME_START_REQUEST]: gameStart,
      [CONSTANTS.USER_TURN_REQUEST]: userTurn,
      [CONSTANTS.HAND_STRENGTH_REQUEST]: handStrength,
      [CONSTANTS.DEALER_CARDS_REQUEST]: dealerCards,
      [CONSTANTS.HOLE_CARDS_REQUEST]: holeCards,
      [CONSTANTS.LEAVE_SEAT_REQUEST]: leaveSeat,
      [CONSTANTS.SHOW_HOLE_CARDS_REQUEST]: showHoleCards,
      [CONSTANTS.CUMULATIVE_WINNER_INFO]: cumulativeWinnerInfo,
      [CONSTANTS.ZOOM_TOPUP_LOAD_REQUEST]: topUpLoad,
      [CONSTANTS.TOPUP_REQUEST]: topUp,
      [CONSTANTS.PLAYER_NOTES_REQUEST]: playerNotes,
      [CONSTANTS.SMILY_REQUEST]: sendEmoji,
      [CONSTANTS.ADVANCE_PLAYER_ACTION_REQUEST]: advancePlayerAction,
      [CONSTANTS.JOIN_GAME_REQUEST]: joinGameAfterSitOut,
      [CONSTANTS.PLAYER_INFO_REQUEST]: playerInfo,
      [CONSTANTS.SITOUT_REQUEST]: sitOut,
      [CONSTANTS.ZOOM_LEAVE_GAME_REQUEST]: leaveZoomGame,
      [CONSTANTS.TABLE_RESET]: resetTableData,
      [CONSTANTS.TABLE_QUIT_REQUEST]: tableQuit,
      [CONSTANTS.THROW_OBJECT]: throwObject,
      [CONSTANTS.POKER_ODDS]: tableGetWinningPercentage,
      [CONSTANTS.DEALER_CHAT]: tableDealerChat,
      [CONSTANTS.ZOOM_LOBBY_PLAYER_STATUS]: zoomLobbyPlayerStatus,
    }
  }

  setUserList(userList) {
    this.userList = userList
  }

  setRoomData(roomData, roomProperties) {
    this.room = roomData
    this._roomProperties = roomProperties
  }

  setGameHandId(gameHandId) {
    this.gameHandId = gameHandId
  }

  setCurrentUser(currentUser) {
    this.currentUser = currentUser
  }

  setSeatAnimShown(seatAnimShown: boolean) {
    this.seatAnimShown = seatAnimShown
  }

  setFindingOpponentTimeout(timeout: any) {
    this.findingOpponentTimeout = timeout
  }

  clearFindingOpponentTimeout() {
    if (this.findingOpponentTimeout) {
      clearTimeout(this.findingOpponentTimeout)
      this.setFindingOpponentTimeout(null)
    }
  }

  gameCallAction() {
    this.emit('userClicked')
  }

  gameCheckAction() {
    this.emit('userClicked')
  }

  gameRaiseAction(raisedAmount) {
    this.handleRaiseAmount(raisedAmount)
    this.emit('userClicked')
  }

  gameFoldAction() {
    this.emit('userClicked')
  }

  onPressNextButton() {
    this.emit('nextButtonClicked')
  }

  onPressFirstHandModalButtonClick() {
    this.emit('userClicked')
  }

  onPressPlay() {
    this.emit('userClicked')
  }

  public handleExtensionResponse = (evtParams: any) => {
    try {
      const parsedResult = evtParams.params

      if (evtParams.cmd === CONSTANTS.TABLE_QUIT_REQUEST) {
        this.tableInitialized = false
      }
      const eventName = evtParams.cmd
      const autoResponseModules = this.processExtensionResponse()
      const handlerMethod = autoResponseModules[eventName]
      if (parsedResult) {
        parsedResult.timestamp = Date.now()
      }
      if (this._pendingResponses[eventName]) {
        this.emit(eventName, parsedResult)
      } else {
        if (handlerMethod && handlerMethod.responseHandlers) {
          for (const handler of handlerMethod.responseHandlers) {
            if (eventName === handler.triggerAction) {
              handler.processMethod && handler.processMethod.call(this, parsedResult)
            }
          }
        }
      }
    } catch (err) {
      Logger.error('Error in parseResponse method: ', err)
    }
  }

  protected setRoomProperties(key, value) {
    this._roomProperties[key] = value
  }
}
