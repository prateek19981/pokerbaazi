import { TableConnector } from '../../connector'

function getEmojiInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { emojiId: null, emojiSeatId: null }

  result.emojiId = this.parseInt(source.smilyId)
  result.emojiSeatId = this.parseInt(source.tableIndex)

  return result
}

function processShowEmoji(this: TableConnector, response: any) {
  const result = { emojiDetails: { }, timestamp: 0 }

  const emojiDetails = getEmojiInfo.call(this, response)

  result.emojiDetails = emojiDetails
  result.timestamp = response.classObj.timestamp

  this.fireEvent('table-show-emoji', result)
}

function processAutoShowEmoji(this: TableConnector, response: any) {
  const result = { emojiDetails: { }, timestamp: 0 }

  const emojiDetails = getEmojiInfo.call(this, response)

  result.emojiDetails = emojiDetails
  result.timestamp = response.classObj.timestamp

  this.fireEvent('table-show-emoji', result)
}

async function sendEmoji(this: TableConnector, smileyId: number) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'SmilyRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      smilyId: smileyId,
      sessionId: session.SESSION_ID,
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
    processMethod: processAutoShowEmoji
  }]
}
