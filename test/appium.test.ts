import WebdriverIO from 'webdriverio'

let browser: WebdriverIO.BrowserObject
const isBrowserstack: boolean = String(process.env.BROWSERSTACK) === 'true'
const sleep = async (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

jest.setTimeout(isBrowserstack ? 120000 : 60000)

afterAll(async () => {
  browser && await browser.deleteSession()
})

describe('Create session (wdio)', () => {
  it('Should find logo on StartScreen', async (): Promise<void> => {
    const logo = await browser.$('~StartScreen')
    const logoExist = await logo.waitForExist({ timeout: 60000 })
    expect(logoExist).toBeTruthy()
  })
})
