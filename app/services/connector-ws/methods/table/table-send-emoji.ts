import { TableConnector } from '../../connector'

function processShowEmoji(this: TableConnector, response: any) {
  const source = response.classObj

  if (!this.parseBool(source.inTheMoney)) {
    const result = { emojiId: null, emojiSeatId: null, showOnAllPlayers: false, gameHandId: null, timestamp: 0 }

    result.emojiId = this.parseInt(source.smilyId)
    result.emojiSeatId = this.parseInt(source.tableIndex)
    result.gameHandId = this.parseInt(source.playGroupId)
    result.timestamp = source.timestamp

    this.fireAnimationEvent('table-emoji-show', result)
  }
}

async function sendEmoji(this: TableConnector, smileyId: number) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  try {
    const response: any = await this.emitAsync(
      'SmilyRequest', {
        roomId: this.roomId,
        gameType: this.gameType,
        sessionId: session.SESSION_ID,
        smilyId: smileyId,
      }, [{
        triggerAction: 'SmilyResponse',
        processMethod: processShowEmoji,
      }],
    )
  } catch {
    // Handle Error
  }
}

export default {
  requestMethod: sendEmoji,
  responseHandlers: [{
    triggerAction: 'SmilyResponse',
    processMethod: processShowEmoji
  }]
}
