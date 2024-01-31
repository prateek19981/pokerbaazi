import { NativeModules } from 'react-native'
import { config } from '@config'
const { Hyperkyc } = NativeModules

const uuidv4 = () => {
  return 'xxxxxxxx-4xxx-5xxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}
export const launchHyperKyc = (workflowId = '', inputs = {}, transactionId = uuidv4()) =>
  new Promise((resolve) => {
    const configDictionary1 = {
      workflowId,
      inputs,
      appId: config.HYPER_KYC_APP_ID,
      appKey: config.HYPER_KYC_APP_KEY,
      transactionId,
    }
    Hyperkyc.launch(configDictionary1, function (result) {
      return resolve(result)
    })
  })
