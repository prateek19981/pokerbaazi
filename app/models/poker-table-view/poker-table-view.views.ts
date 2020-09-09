// TODO: Rename this file

export const pokerTableViews = self => ({
  get tableConnector() {
    return self.env.lobbyConnector.getTableConnector(self.roomId, self.tournamentId, self.serverId, self.lobbyId)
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
