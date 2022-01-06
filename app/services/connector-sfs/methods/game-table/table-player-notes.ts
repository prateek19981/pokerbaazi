import * as SFS2X from 'sfs2x-api'
import get from 'lodash/get'
import { PLAYER_NOTES_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

function processPlayerNotes(this: RoomHandler, response) {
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
    this.fireDataEvent('table-update-user-notes', notes)
    this.fireDataEvent('table-user-update-player-notes', result)
    this.fireAnimationEvent('table-user-update-player-notes', result)
  }

  return result
}

async function playerNotesRequest(this: RoomHandler, opponentUsername, message, color) {
  try {
    const params: any = { opponentUsername }
    if (message || message === '') {
      params.message = this.encodeBase64(message)
    }
    if (color || color === '') {
      params.color = color
    }
    const data = new SFS2X.SFSObject()
    data.putUtfString('data', JSON.stringify({
      notes: params,
      type: 'addOrUpdate',
    }))
    const responseObj: any = await this.emitAsync(
      PLAYER_NOTES_REQUEST, data, [{
        triggerAction: PLAYER_NOTES_REQUEST,
        processMethod: (res) => res,
      }],
      10000,
    )
    const response = responseObj[PLAYER_NOTES_REQUEST]
    console.log(response, 'response')
    if (response?.isSuccess) {
      console.log('working======')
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

export default {
  requestMethod: playerNotesRequest,
  responseHandlers: [{
    triggerAction: PLAYER_NOTES_REQUEST,
    processMethod: processPlayerNotes,
  }],
}
