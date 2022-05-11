class SfsLoginDetails {
  public username: string
  public firebaseToken: string
  public sessionId: string
  private static sfsLoginDetails:SfsLoginDetails

  constructor() {
    this.username = null
    this.firebaseToken = null
    this.sessionId = null
  }

  static getInstance() {
    if (!this.sfsLoginDetails) {
      this.sfsLoginDetails = new SfsLoginDetails()
    }
    return this.sfsLoginDetails
  }

  setCredential(username, firebaseToken) {
    this.username = username
    this.firebaseToken = firebaseToken
  }

  setSessionId(sessionId) {
    this.sessionId = sessionId
  }
}

export const sfsLoginDetails = SfsLoginDetails.getInstance()
