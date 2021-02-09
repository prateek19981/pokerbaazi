import { TableConnector } from '@services'

function processBlockUserDetails(this: TableConnector, response: any) {
  const blockUser: any = { }

  blockUser.id = 298
  blockUser.message = 'Please join another table as some one has already joined this table with the same IP address'
  blockUser.timestamp = null

  this.fireAnimationEvent('table-block-user', blockUser)
}

export default {
  responseHandlers: [{
    triggerAction: 'IpBlockResponse',
    processMethod: processBlockUserDetails
  }]
}
