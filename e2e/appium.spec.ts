import WebdriverIO, { remote } from 'webdriverio'
import { launcher as Appium } from '@wdio/appium-service'

import webdriverConfig from './webdriver-config'

let browser: WebdriverIO.BrowserObject
let appium: Appium
const isBrowserstack: boolean = String(process.env.BROWSERSTACK) === 'true'
const sleep = (ms: number) => new Promise(r => setTimeout(r, ms))



jest
  .setTimeout(
    (isBrowserstack && 90000) ||
   60000)
beforeAll(async () => {
  try {
    if (!isBrowserstack) {
      appium = new Appium()
      appium.onPrepare(webdriverConfig)
      await sleep(2000)
    }
    browser = await remote(webdriverConfig)
  } catch (err) {
    console.log('[wdio]', err)
  }
})

afterAll(async () => {
  appium && appium.onComplete()
  browser && await browser.deleteSession()
})

describe('Create session (wdio)', () => {
  it("StartScreen", async (): Promise<void> => {
    // if (process.env.IOS) {
    //     console.log(await browser.getAlertText())
    //     await browser.acceptAlert()
    // }
    const logo = await browser.$('~StartScreen')
    const logoExist = await logo.waitForExist(60000)
    expect(logoExist).toBeTruthy()
  })
})
