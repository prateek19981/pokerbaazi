// TODO: Rename this file

export const pokerTableViews = self => ({
  get tableConnector() {
    return self.env.lobbyConnector.getTableConnector(self.roomId, self.tournamentId, self.serverId, self.lobbyId)
  },

  get isGameReady() {
    return self.isSocketConnected && self.isTableDomReady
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
