class SfsLoginDetails {
  public username: string
  public firebaseToken: string
  public sessionId: string
  public userId: number
  private static sfsLoginDetails:SfsLoginDetails

  constructor() {
    this.username = null
    this.firebaseToken = null
    this.sessionId = null
    this.userId = null
  }

  static getInstance() {
    if (!this.sfsLoginDetails) {
      this.sfsLoginDetails = new SfsLoginDetails()
    }
    return this.sfsLoginDetails
  }

  setCredential(userId, username, firebaseToken) {
    this.username = username
    this.firebaseToken = firebaseToken
    this.userId = userId
  }

  setSessionId(sessionId) {
    this.sessionId = sessionId
  }
}

export const sfsLoginDetails = SfsLoginDetails.getInstance()
