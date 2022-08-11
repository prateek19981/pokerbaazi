import { v4 as uuid } from 'uuid'

import { LOBBY_JOIN_GAME_TABLE, LOBBY_JOIN_GAME } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'
import { Logger } from '@baazi-games/rn-services-logger'

async function processJoinTable(this: SfsConnector, response) {
  // {
  //    "tablesToJoin": [
  //      {
  //        "tableName": "AllinFold Test Config2 126",
  //        "serverAddress": "3.6.194.29:8081;3.6.194.29:9934",
  //        "isJoinSimilartable": false,
  //        "previousTableName": null,
  //        "miniGameTypeId": 0,
  //        "uniquePlayerId": 0
  //      }
  //    ]
  //  }
  const result = {
    zoomTable: null,
    error: null,
  }

  result.zoomTable = {
    roomId: response.tableName,
    serverAddress: response.serverAddress,
    uniquePlayerId: response.uniquePlayerId,
    previousTableName: response.previousTableName,
    startingPlayerChips: response.playerChips || 0,
  }
  this.fireLobbyDataEvent('zoom-go-to-table', result)
}

async function processJoinGame(this: SfsConnector, response) {
  // {"uniquePlayerId":0,"playerChips":null,"isSuccess":true,"message":null,"errorCode":0}
  const result = {
    zoomTable: null,
    errorCode: null,
    message: null,
    isJoinSimilar: response.isJoinSimilar,
    prevUniquePlayerId: response.prevUniquePlayerId,
  }
  if (response.isSuccess) {
    result.zoomTable = {
      roomId: String(response.uniquePlayerId),
      serverAddress: '',
      newGameEngine: true,
      gameId: response.miniGameTypeId,
      id: response.uniquePlayerId + uuid(),
      lobbyId: 11,
      uniquePlayerId: response.uniquePlayerId,
      zoomConfigId: response.zoomConfigId,
      isZoom: true,
      isDummy: true,
      startingPlayerChips: response.playerChips || 0,
    }
  } else {
    result.errorCode = response.errorCode
    result.message = response.message
  }

  this.fireLobbyDataEvent('join-zoom-game', result)

  return result
}
interface JoinGameRequestParams {
  buyInAmount: number
  configId: number
  gameType: 'Allinfold' | 'Cash' | 'Tournament'
  roomName: string
}
async function joinGameRequest(this: SfsConnector, params: JoinGameRequestParams) {
  try {
    const data = {
      buyInAmount: params.buyInAmount,
      configId: params.configId,
      gameType: params.gameType,
    }
    const response: any = await this.emitAsync(
      LOBBY_JOIN_GAME,
      data,
      params.roomName,
      [
        {
          triggerAction: LOBBY_JOIN_GAME,
          processMethod: (response) =>
            processJoinGame.call(this, {
              ...response,
            }),
        },
      ],
      10000,
    )
    console.log(response[LOBBY_JOIN_GAME], 'JOIN GAME')
    return response[LOBBY_JOIN_GAME]
  } catch (err) {
    Logger.error(err)
    return { success: false }
  }
}

export default {
  requestMethod: joinGameRequest,
  responseHandlers: [
    {
      triggerAction: LOBBY_JOIN_GAME_TABLE,
      processMethod: processJoinTable,
    },
  ],
}
