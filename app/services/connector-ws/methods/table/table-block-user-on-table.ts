const blockUser = response => response

export default {
  triggerAction: 'IpBlockResponse',
  responseHandlers: [
    {
      processMethod: blockUser,
      mobxEventName: 'blockUserOnTable',
    },
  ],
}
