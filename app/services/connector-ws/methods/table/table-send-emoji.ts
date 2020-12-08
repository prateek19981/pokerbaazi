import { TableConnector } from '../../connector'

function processShowEmoji(this: TableConnector, response: any) {
  const result = { emojiId: null, emojiSeatId: null, timestamp: 0 }
  const source = response.classObj

  result.emojiId = this.parseInt(source.smilyId)
  result.emojiSeatId = this.parseInt(source.tableIndex)
  result.timestamp = response.classObj.timestamp

  this.fireAnimationEvent('table-emoji-show', result)
}

async function sendEmoji(this: TableConnector, smileyId: number) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'SmilyRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID,
      smilyId: smileyId,
    }, [{
      triggerAction: 'SmilyResponse',
      processMethod: processShowEmoji
    }]
  )
}

export default {
  requestMethod: sendEmoji,
  responseHandlers: [{
    triggerAction: 'SmilyResponse',
    processMethod: processShowEmoji
  }]
}
