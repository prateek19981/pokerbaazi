import { LOBBY_EVENT, TABLE_EVENT } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function quitTable(this: RoomHandler) {
  this.sendExtensionRequest(TABLE_EVENT.QUIT_TABLE, null, this.room)
}

async function quitTableResponseAck(this: RoomHandler, respId) {
  const params = {
    respId,
    roomName: this.room.name,
    cmd: TABLE_EVENT.QUIT_TABLE,
    data: null,
  }
  this.sendExtensionRequest(LOBBY_EVENT.QUIT_TABLE_RESPONSE_ACK, params)
}

function processQuitTable(this: RoomHandler, response) {
  const { respId } = response

  if (respId) {
    quitTableResponseAck.call(this, respId)
  }

  this.emit('auto_quit_table', response)
}

export default {
  requestMethod: quitTable,
  responseHandlers: [
    {
      triggerAction: TABLE_EVENT.QUIT_TABLE,
      processMethod: processQuitTable,
    },
  ],
}
