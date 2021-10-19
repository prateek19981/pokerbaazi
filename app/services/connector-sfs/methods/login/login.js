import * as SFS2X from 'sfs2x-api'

export default async function loginRequest(username, password) {
  try {
    const address = this.sfs['currentServerAddress']
    const data = new SFS2X.SFSObject()
    const res = JSON.stringify({
      userName: username,
      password: password,
      sessionId: null,
      userId: 0,
    })
    data.putUtfString('data', res)
    this.sfs[address].addEventListener(SFS2X.SFSEvent.LOGIN, this.onLogin, this)
    this.sfs[address].addEventListener(SFS2X.SFSEvent.LOGIN_ERROR, this.onLoginError, this)
    this.sfs[address].send(new SFS2X.LoginRequest(username, password, data))
  } catch (err) {
    console.error(err)
  }
}
