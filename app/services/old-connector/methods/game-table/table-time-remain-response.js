import * as util from '../../utils/util-functions'

export default {
  triggerAction: 'TimeRemainResponse',
  responseHandlers: [
    {
      processMethod: util.tableTimeRemainResponseHandler,
      mobxEventName: 'userTurn',
    },
  ],
}
