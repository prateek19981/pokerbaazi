import { TableConnector } from '@services'

function processBlockUserDetails(this: TableConnector, response: any) {
  const blockUser: any = { }

  blockUser.timestamp = response.classObj.timestamp

  this.fireAnimationEvent('table-block-user', blockUser)
}

export default {
  responseHandlers: [{
    triggerAction: 'IpBlockResponse',
    processMethod: processBlockUserDetails
  }]
}
