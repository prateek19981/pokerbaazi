import crashlytics from '@react-native-firebase/crashlytics'
import { Logger } from '@services'

export const crashlyticsRegistration = async (userId: string, username: string, method: string, deviceParams: CommonDeviceParamsInterface) => {
  try {
    await Promise.all([
      crashlytics().setUserId(userId),
      crashlytics().setAttributes({
        method,
        username,
        deviceParams: JSON.stringify(deviceParams)
      }),
    ])
  } catch (e) {
    Logger.error(`Exception in crashlyticsRegistration: ${e}, Tried user: ${JSON.stringify({ userId, username, method, deviceParams })}`, e)
  }
}
