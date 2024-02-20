import EventEmitter from 'events'
import { Logger } from '../../utils'
import { GameState } from './game-state'
import * as CONSTANTS from './methods/connector-methods'
import dealerCards from './methods/game-table/table-dealer-cards-details'
import winnerInfo from './methods/game-table/table-game-winner-info'
import potInfo from './methods/game-table/table-pot-info'
import resetTableData from './methods/game-table/table-reset'
import seatAction from './methods/game-table/table-seat-action'
import seatInfo from './methods/game-table/table-seat-info'
import showHoleCards from './methods/game-table/table-show-hole-cards'
import gameStart from './methods/game-table/table-start-game-details'
import holeCards from './methods/game-table/table-user-hole-cards-details'
import playerTurn from './methods/game-table/table-player-turn'
import { ACTIVE_AVATAR } from '@constants'

abstract class BaseConnector extends EventEmitter.EventEmitter {
  public parseInt(value: any, defaultValue = 0): number {
    return value === undefined || value === null || isNaN(+value) ? defaultValue : parseInt(value)
  }

  public parseFloat(value: any, defaultValue = 0.0): number {
    return value === undefined || value === null || isNaN(+value) ? defaultValue : parseFloat(value)
  }

  public parseString(value: any, defaultValue = ''): string {
    return value === undefined || value === null ? defaultValue : String(value)
  }

  public parseBool(value: any, defaultValue = false): boolean {
    return value === undefined || value === null ? defaultValue : !!value
  }

  public fireAnimationEvent(type: string, params: any, animate: boolean) {
    return this.emit('connector', 'animation', type, params, animate)
  }

  public fireControlEvent(type: string, params: any) {
    return this.emit('connector', 'control', type, params)
  }

  public attachEventHandler(eventHandler: (type: string, event: string, params: any, animate: boolean) => void, eventFilter?: string) {
    const listener = (type: string, event: string, params: any, animate: boolean) => {
      if (eventFilter && eventFilter !== event) {
        return null
      }
      eventHandler(type, event, params, animate)
    }
    this.on('connector', listener)
    return () => this.detachEventHandler(listener)
  }

  // Detaches socket event listener when game table screen unmounts
  public detachEventHandler(listener?: (...args: any[]) => void) {
    if (listener) {
      this.removeListener('connector', listener)
    } else {
      this.removeAllListeners('connector')
    }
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
  activeAvatar: ACTIVE_AVATAR
  avatarExternalImage: string
}

export class Connector extends BaseConnector {
  protected userList: Array<UserList> = []
  private _roomProperties: any
  protected gameHandId = 0
  protected currentUser = null
  gameState = new GameState()

  get roomProperties(): any {
    return this._roomProperties
  }

  processExtensionResponse() {
    return {
      [CONSTANTS.SEAT_INFO_REQUEST]: seatInfo,
      [CONSTANTS.PLAYER_TURN]: playerTurn,
      [CONSTANTS.SEAT_REQUEST]: seatAction,
      [CONSTANTS.POT_INFO_REQUEST]: potInfo,
      [CONSTANTS.GAME_START_REQUEST]: gameStart,
      [CONSTANTS.DEALER_CARDS_REQUEST]: dealerCards,
      [CONSTANTS.HOLE_CARDS_REQUEST]: holeCards,
      [CONSTANTS.SHOW_HOLE_CARDS_REQUEST]: showHoleCards,
      [CONSTANTS.WINNER_INFO_REQUEST]: winnerInfo,
      [CONSTANTS.TABLE_RESET]: resetTableData,
    }
  }

  setUserList(userList: any) {
    this.userList = userList
  }

  setRoomData(roomProperties: any) {
    this._roomProperties = roomProperties
  }

  setGameHandId(gameHandId: any) {
    this.gameHandId = gameHandId
  }

  setCurrentUser(currentUser: any) {
    this.currentUser = currentUser
  }

  init = ({ userList, roomProperties, handId, currentUser, gameState }: any) => {
    this.setRoomData(roomProperties)
    this.setUserList(userList)
    this.setGameHandId(handId)
    this.setCurrentUser(currentUser)
    this.gameState.setState(gameState)
  }

  public handleExtensionResponse = (evtParams: any, animate = true) => {
    try {
      const parsedResult = evtParams.params

      const eventName = evtParams.cmd
      const autoResponseModules: any = this.processExtensionResponse()
      const handlerMethod = autoResponseModules[eventName]
      if (parsedResult) {
        parsedResult.timestamp = Date.now()
      }
      if (handlerMethod && handlerMethod.responseHandlers) {
        for (const handler of handlerMethod.responseHandlers) {
          if (eventName === handler.triggerAction) {
            handler.processMethod && handler.processMethod.call(this, parsedResult, animate)
          }
        }
      }
    } catch (err) {
      Logger.error('Error in parseResponse method: ', err)
    }
  }
}
