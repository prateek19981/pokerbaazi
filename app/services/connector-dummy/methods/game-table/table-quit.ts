import { TABLE_QUIT_REQUEST } from '../dummy-connector-methods'
import { DummyRoomHandler } from '../../connector'


function processQuitTable(this: DummyRoomHandler, response) {
  this.emit('auto_quit_table', response)
}

export default {
  responseHandlers: [
    {
      triggerAction: TABLE_QUIT_REQUEST,
      processMethod: processQuitTable,
    },
  ],
}
