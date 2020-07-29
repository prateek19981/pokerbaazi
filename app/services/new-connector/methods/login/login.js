import * as SFS2X from 'sfs2x-api'

export default async function loginRequest(username, password) {
  try {
    const data = new SFS2X.SFSObject()
    const res = JSON.stringify({
      userName: username,
      password: password,
      sessionId: null,
      userId: 0,
    })
    data.putUtfString('data', res)
    this.sfs.addEventListener(SFS2X.SFSEvent.LOGIN, this.onLogin, this)
    this.sfs.addEventListener(SFS2X.SFSEvent.LOGIN_ERROR, this.onLoginError, this)
    this.sfs.send(new SFS2X.LoginRequest(username, password, data))
  } catch (err) {
    console.log('login error', err)
  }
}
