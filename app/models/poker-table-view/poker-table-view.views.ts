export const pokerTableViews = self => ({
  get tableConnector() {
    // if (self.roomId !== 0) {
    return self.env.lobbyConnector.getTableConnector(self.roomId, self.tournamentId, self.serverId, self.lobbyId)
    // }
    // return null
  },

  get isTableReady() {
    return self.isConnected && self.isInitialized && self.isDomReady
  },

  get tableEventEmitter() {
    return self.getEventEmitter()
  },

  get tableTabCards() {
    return self.userCards
  },

  get tableTabTimer() {
    return self.seatId === self.currentTurnSeatId
  },
})
