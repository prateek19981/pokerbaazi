import { v4 as uuid } from 'uuid'
import { LOBBY_EVENT } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'
import { Logger } from '@baazi-games/rn-services-logger'
import { GAME_TYPE } from '@constants'

let joinGameResult = {
  errorCode: null,
  message: null,
  isSuccess: false,
}
async function processJoinTable(this: SfsConnector, response, buyInAmount) {
  if (response.tablesToJoin.length) {
    let _table = {}

    response.tablesToJoin.forEach(table => {
      const result = {
        table: null,
        error: null,
      }
      const uniquePlayerId = Date.now()

      result.table = {
        uniquePlayerId: table.uniquePlayerId || uniquePlayerId,
        isSuccess: true,
        lobbyId: table.roomProperties.lobbyId,
        isZoom: false,
        id: String(uniquePlayerId) + uuid(),
        roomId: table.tableName,
        serverAddress: table.serverAddress || '',
        newGameEngine: true,
        gameId: table.roomProperties.miniGameTypeId || 1,
        numberOfSeats: table.roomProperties.tableSize,
        coinTypeId: table.roomProperties.coinTypeId,
        bigBlind: table.roomProperties.bigBlind,
        buyInAmount: buyInAmount || table.roomProperties.minbuyin || 0
        // min buyin in case of Join similar
      }
      this.fireLobbyDataEvent('go-to-table', result)
      _table = result.table
    })

    return { ..._table, ...joinGameResult }
  }
  return {}

}

async function processJoinGame(this: SfsConnector, response) {
  const result = {
    errorCode: null,
    message: null,
    isSuccess: false
  }
  result.isSuccess = response.isSuccess
  if (!response.isSuccess) {
    result.errorCode = response.errorCode
    result.message = response.message
    this.fireLobbyDataEvent('go-to-dummy-table', result)
  }

  joinGameResult = { ...result }

  return result
}
interface JoinGameRequestParams {
  buyInAmount: number
  configId: number
  gameType: GAME_TYPE
  roomName: string
  sendRequest?:boolean
  bigblind: number,
  miniGameType: number,
  coinType: number,
  isJoinSimilar?:boolean
}
async function joinGameRequest(this: SfsConnector, params: JoinGameRequestParams) {
  try {
    const { buyInAmount, configId, gameType, bigblind, miniGameType, coinType, roomName } = params
    const data = {
      buyInAmount,
      configId,
      gameType,
      bigblind,
      miniGameType,
      coinType
    }
    const { isJoinSimilar } = params
    const response: any = await this.emitAsync(
      isJoinSimilar ? LOBBY_EVENT.JOIN_GAME_TABLE : LOBBY_EVENT.JOIN_GAME,
      data,
      roomName,
      [
        {
          triggerAction: LOBBY_EVENT.JOIN_GAME,
          processMethod: processJoinGame,
          checkErrorEvent: (response) => response.isSuccess
        },
        {
          triggerAction: LOBBY_EVENT.JOIN_GAME_TABLE,
          processMethod: (response) => processJoinTable.call(this, response, buyInAmount),
        }
      ],
      10000,
      params.sendRequest ?? true
    )

    return isJoinSimilar ? response[LOBBY_EVENT.JOIN_GAME_TABLE] : response[LOBBY_EVENT.JOIN_GAME]

  } catch (err) {
    Logger.error(err)
    return { success: false }
  }
}

export default {
  requestMethod: joinGameRequest,
  responseHandlers: [
    {
      triggerAction: LOBBY_EVENT.JOIN_GAME_TABLE,
      processMethod: processJoinTable,
    },
  ],
}
