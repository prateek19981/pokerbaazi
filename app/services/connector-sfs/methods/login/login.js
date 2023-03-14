import * as SFS2X from 'sfs2x-api'
import { Logger } from '@baazi-games/rn-services-logger'

export default async function loginRequest(userId, userName, sessionId = null, firebaseToken = null) {
  try {
    Logger.log('loginRequest', userId, sessionId, firebaseToken)
    const data = new SFS2X.SFSObject()
    const res = JSON.stringify({
      userName,
      sessionId,
      userId,
      firebaseToken,
    })
    data.putUtfString('data', res)
    this.sfs.addEventListener(SFS2X.SFSEvent.LOGIN, this.onLogin, this)
    this.sfs.addEventListener(SFS2X.SFSEvent.LOGIN_ERROR, this.onLoginError, this)
    this.sfs.send(new SFS2X.LoginRequest(`${userId}`, null, data))
  } catch (err) {
    Logger.error(err)
  }
}
