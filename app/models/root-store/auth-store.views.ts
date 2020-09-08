
export const authViews = self => ({
  // get sessionId() { return self.sessionId }

  get avatarImage() {
    return 'avatar-' + (self.avatarId % 8)
  },
})
