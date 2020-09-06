export const tableViews = self => ({
  get tableConnector() {
    return self.env.lobbyConnector.getTableConnector(self.roomId, self.tournamentId, self.serverId, self.lobbyId)
  },

  get isGameReady() {
    return self.isSocketConnected && self.isTableDomReady
  },

  get isUserTurn() {
    return self.seatId === self.whoseTurnSeatId
  },

  get tableEventEmitter() {
    return self.getEventEmitter()
  },
})
