import get from 'lodash/get'
import { PLAYER_NOTES_REQUEST } from '../dummy-connector-methods'
import { DummyRoomHandler } from '../../connector'

function processPlayerNotes(this: DummyRoomHandler, response) {
  const result = { userNotes: [], timestamp: 0, userName: null }
  const notes = {}

  if (response.isSuccess) {
    const players: any = Object.values(response.notes)
    for (const player of players) {
      const userName = this.parseString(player.opponentUsername)
      result.userNotes.push({
        userName,
        color: this.parseString(player.color),
        message: this.decodeBase64(this.parseString(player.message)),
      })
      notes[userName] = {
        userName,
        color: this.parseString(player.color),
        message: this.decodeBase64(this.parseString(player.message)),
      }
    }
    result.userName = response?.userName || get(players, '[0].opponentUsername', null)
    result.timestamp = response.timestamp
    this.gameState.updateGameState('table-update-user-notes', notes)
    this.gameState.setState(result)
    this.fireAnimationEvent('table-user-update-player-notes', result)
  }

  return result
}

export default {
  responseHandlers: [{
    triggerAction: PLAYER_NOTES_REQUEST,
    processMethod: processPlayerNotes,
  }],
}
