import * as SFS2X from 'sfs2x-api'
import { QUIT_TABLE_RESPONSE_ACK, TABLE_QUIT_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function quitTable(this: RoomHandler) {
  try {
    this.sfs.send(new SFS2X.ExtensionRequest(TABLE_QUIT_REQUEST, null, this.room))
  } catch (err) {
    console.error(err)
  }
}

async function quitTableResponseAck(this: RoomHandler, respId) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      respId,
      roomName: this.room._name,
      cmd: TABLE_QUIT_REQUEST,
      data: null,
    })
    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(QUIT_TABLE_RESPONSE_ACK, data))
  } catch (err) {
    console.error(err)
  }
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
