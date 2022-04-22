import { QUIT_TABLE_RESPONSE_ACK, TABLE_QUIT_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function quitTable(this: RoomHandler) {
  this.sendExtensionRequest(TABLE_QUIT_REQUEST, null, this.room)
}

async function quitTableResponseAck(this: RoomHandler, respId) {
  const params = {
    respId,
    roomName: this.room._name,
    cmd: TABLE_QUIT_REQUEST,
    data: null,
  }
  this.sendExtensionRequest(QUIT_TABLE_RESPONSE_ACK, params)
}

function processQuitTable(this: RoomHandler, response) {
  const findingOpponents = { timestamp: null }
  const { code, respId } = response

  if (respId) {
    quitTableResponseAck.call(this, respId)
  }

  this.emit('auto_quit_table', response)
  // Show finding opponents only for table shuffling and fold
  if (code === 2 || code === 3) {
    this.fireAnimationEvent('table-show-finding-opponents', findingOpponents)
  }
}

export default {
  requestMethod: quitTable,
  responseHandlers: [
    {
      triggerAction: TABLE_QUIT_REQUEST,
      processMethod: processQuitTable,
    },
  ],
}
