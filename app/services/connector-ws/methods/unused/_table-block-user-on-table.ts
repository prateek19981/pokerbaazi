const blockUser = (response) => response

export default {
  responseHandlers: [{
    triggerAction: 'IpBlockResponse',
    mobxEventName: 'blockUserOnTable',
    processMethod: blockUser,
  }]
}
