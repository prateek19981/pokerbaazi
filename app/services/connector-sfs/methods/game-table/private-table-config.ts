import { LOBBY_EVENT } from '../sfs-connector-methods'
import { SfsConnector } from '@services'

function processPrivateTableConfig(this: SfsConnector, params) {
  const result = {
    miniGameTypeId: 0,
    coinTypeId: 0,
    bigBlind: 0,
    smallBlind: 0,
    joinedUserCount: 0,
    minBuyIn: 0,
    inviteCode: null,
    configId: 0,
    antiBankingTime: 0,
    disable: false,
    evChopFeePercentage: 0,
    isAnonymous: false,
    isEvChopAllowed: false,
    isRabbitRunAllowed: false,
    isRit: false,
    isStraddle: false,
    lobbyId: false,
    maxBuyIn: 0,
    roomName: null,
    serverAddress: null,
    sitoutTime: 0,
    tableId: 0,
    tableSize: 0,
    playerHandTime: 0
  }
  result.roomName = params.roomName
  result.inviteCode = params.roomProperties.uuid
  result.miniGameTypeId = params.roomProperties.miniGameTypeId
  result.lobbyId = params.roomProperties.lobbyId
  result.serverAddress = params.serverAddress
  result.tableSize = params.roomProperties.tableSize
  result.coinTypeId = params.roomProperties.coinTypeId
  result.bigBlind = params.roomProperties.bigBlind
  result.smallBlind = params.roomProperties.smallBlind
  result.configId = params.roomProperties.id
  result.minBuyIn = params.roomProperties.minbuyin
  result.maxBuyIn = params.roomProperties.maxbuyin
  result.antiBankingTime = params.roomProperties.antiBankingTime
  result.evChopFeePercentage = params.roomProperties.evChopFeePercentage
  result.isAnonymous = params.roomProperties.isAnonymousTable
  result.isEvChopAllowed = params.roomProperties.isEvChopAllowed
  result.isRabbitRunAllowed = params.roomProperties.isRabbitRunAllowed
  result.sitoutTime = params.roomProperties.sitoutTime
  result.isStraddle = params.roomProperties.isStraddle
  result.isRit = params.roomProperties.isRunItTwice
  result.playerHandTime = params.roomProperties.playerHandTime

  this.fireLobbyDataEvent('private-table-created', result)
}

export default {
  responseHandlers: [
    {
      triggerAction: LOBBY_EVENT.PRIVATE_INFO,
      processMethod: processPrivateTableConfig,
    },
  ],
}
