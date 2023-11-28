import crashlytics from '@react-native-firebase/crashlytics'
import { ErrorHandler } from '@services'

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
    ErrorHandler.log(`Exception in crashlyticsRegistration: ${e}, Tried user: ${JSON.stringify({ userId, username, method, deviceParams })}`)
  }
}
