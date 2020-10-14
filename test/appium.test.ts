import WebdriverIO, { remote } from 'webdriverio'
import webdriverConfig from '../wdio.config'

let client: WebdriverIO.BrowserObject
const isBrowserstack: boolean = String(process.env.BROWSERSTACK) === 'true'

jest.setTimeout(isBrowserstack ? 300000 : 60000)

beforeAll(async () => {
  try {
    client = await remote(webdriverConfig)
    await client.pause(3000)
  } catch (err) {
    console.log('[wdio]', err)
  }
})

afterAll(async () => {
  client && await client.deleteSession()
})

describe('Create session (wdio)', () => {
  it('Should find logo on StartScreen', async (): Promise<void> => {
    const logo = await client.$('~StartScreen')
    const logoExist = await logo.waitForExist({ timeout: 60000 })
    expect(logoExist).toBeTruthy()
  })
})
