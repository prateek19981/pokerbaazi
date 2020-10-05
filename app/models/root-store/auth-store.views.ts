
export const authViews = self => ({
  get avatarImage() {
    return 'avatar-' + (self.avatarId % 8)
  },
  get lobbyConnector() {
    return self.env.getLobbyConnector({
      SESSION_ID: self.sessionId,
      USERNAME: '',
      USER_ID: self.userId,
    })
  }
})
