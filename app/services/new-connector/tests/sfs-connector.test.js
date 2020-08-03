import { SfsConnector } from '../connector'

global.WebSocket = require('websocket').client
// const userName = 'user450'
// const password = 'test123'

describe('game-table-test-suite', () => {
  const connector = new SfsConnector()
  test('Login test-case', async () => {
    // const res = await connector.makeConnection()
  })
  // test('Join room test-case', async done => {
  //   sfsObj = connector.sfs
  //   connectorObj = connector
  //   const res = await connector.loginRequest(userName, password, sfsObj, connectorObj)
  //   // console.log(res)
  //   expect(true).toBe(true);
  // }),
  // test('Reserve seat test-case', async done => {
  //   sfsObj = connector.sfs
  //   const res = await connector.reserveSeatRequest(seatId, sfsObj)
  //   // console.log(res)
  //   expect(true).toBe(true);
  // })
})
