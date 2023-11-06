import { TABLE_EVENT } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

function processPlayerNotes(this: RoomHandler, response: any) {
  const result = { userNotes: [], timestamp: 0, userName: null }
  const notes = {}

  if (response.isSuccess) {
    const players: any = Object.values(response.notes)
    for (const player of players) {
      const userName = this.parseString(player.opponentUsername)
      result.userNotes.push({
        userName,
        color: this.decodeBase64(player.color),
        message: this.decodeBase64(this.parseString(player.message)),
      })
      notes[userName] = {
        userName,
        color: this.decodeBase64(player.color),
        message: this.decodeBase64(this.parseString(player.message)),
      }
    }
    result.userName = response?.userName || players[0]?.opponentUsername
    result.timestamp = response.timestamp
    this.gameState.updateGameState('table-update-user-notes', { _userNotes: result.userNotes, _playerUserNotes: notes })
    this.fireAnimationEvent('table-user-update-player-notes', result)
  }

  return result
}

async function updatePlayerNotesRequest(this: RoomHandler, opponentUsername: any, message: string, color: string) {
  try {
    const params: any = { opponentUsername }
    if (message || message === '') {
      params.message = this.encodeBase64(message)
    }
    if (color || color === '') {
      params.color = this.encodeBase64(color)
    }
    const data = { notes: params, type: 'addOrUpdate' }

    const responseObj: any = await this.emitAsync(
      TABLE_EVENT.PLAYER_NOTES,
      data,
      this.room.name,
      [
        {
          triggerAction: TABLE_EVENT.PLAYER_NOTES,
          processMethod: (res: any) => res,
        },
      ],
      10000,
    )
    const response = responseObj[TABLE_EVENT.PLAYER_NOTES]
    if (response?.isSuccess) {
      response.notes.push(params)
      response.userName = opponentUsername

      processPlayerNotes.call(this, response)
      return { success: true }
    } else {
      return { success: false }
    }
  } catch (err) {
    return { success: false }
  }
}

async function getPlayerNotesRequest(this: RoomHandler) {
  try {
    const data = { type: 'fetch' }

    const responseObj: any = await this.emitAsync(
      TABLE_EVENT.PLAYER_NOTES,
      data,
      this.room.name,
      [
        {
          triggerAction: TABLE_EVENT.PLAYER_NOTES,
          processMethod: (res: any) => res,
        }
      ]
    )
    const response = responseObj[TABLE_EVENT.PLAYER_NOTES]

    if (response?.isSuccess) {
      processPlayerNotes.call(this, response)
      return { success: true }
    } else {
      return { success: false }
    }
  } catch (err) {
    return { success: false }
  }
}

export default {
  updateRequestMethod: updatePlayerNotesRequest,
  getRequestMethod: getPlayerNotesRequest,
  responseHandlers: [{
    triggerAction: TABLE_EVENT.PLAYER_NOTES,
    processMethod: processPlayerNotes,
  }],
}
