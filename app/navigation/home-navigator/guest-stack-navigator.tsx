import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import React, { useEffect, useState } from 'react'
import { StatusBar } from 'react-native'
import { Device } from '@utils'
import * as styles from '../app-navigator/app-navigator.styles'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { getScreen } from '../../screens/index'

const GuestStack = createNativeStackNavigator()

export const GuestStackNavigator = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()

  const [isLoaded, setLoaded] = useState(false)

  useEffect(() => {
    if (isLoaded && store.AuthStore.autoLogout) {
      // hide bottom sheet if visible on auto logout
      store.ToasterStore.removeAllBottomSheets()
      navigation.navigate('GuestAutoLogout')
    }
  }, [isLoaded, store.AuthStore.autoLogout])

  useEffect(() => setLoaded(true), [])

  if (!isLoaded) return null

  return (
    <>
      <StatusBar barStyle={'light-content'} translucent={true} animated={true} hidden={Device.isAndroid} />
      <GuestStack.Navigator screenOptions={{ headerShown: false }} {...props}>
        {store.AuthStore.autoLogout && (
          <GuestStack.Screen name="GuestAutoLogout" getComponent={() => getScreen('GuestAutoLogout')} options={styles.mainScreenConfig} />
        )}
        <GuestStack.Screen name="GuestWelcome" getComponent={() => getScreen('GuestWelcome')} options={styles.mainScreenConfig} />
        <GuestStack.Screen name="GuestLoginMobileNumber" getComponent={() => getScreen('GuestLoginMobileNumber')} options={styles.mainScreenConfig} />
        <GuestStack.Screen name="GuestOneTimePassword" getComponent={() => getScreen('GuestOneTimePassword')} options={styles.mainScreenConfig} />
        <GuestStack.Screen name="GuestLoginCredentials" getComponent={() => getScreen('GuestLoginCredentials')} options={styles.mainScreenConfig} />
        <GuestStack.Screen name="GuestRegisterInvite" getComponent={() => getScreen('GuestRegisterInvite')} options={styles.mainScreenConfig} />
        <GuestStack.Screen name="GuestResetPassword" getComponent={() => getScreen('GuestResetPassword')} options={styles.mainScreenConfig} />
        <GuestStack.Screen name="GuestResetPasswordSuccess" getComponent={() => getScreen('GuestResetPasswordSuccess')} options={styles.mainScreenConfig} />
        <GuestStack.Screen name="GuestVerifyMobile" getComponent={() => getScreen('GuestVerifyMobile')} options={styles.mainScreenConfig} />
        <GuestStack.Screen name="GuestBrowserView" getComponent={() => getScreen('BrowserView')} options={styles.mainScreenConfig} />
        <GuestStack.Screen name="GuestForgotPassword" getComponent={() => getScreen('GuestForgotPassword')} options={styles.mainScreenConfig} />
        <GuestStack.Screen name="GuestActivateLegacyUser" getComponent={() => getScreen('GuestActivateLegacyUser')} options={styles.mainScreenConfig} />
        <GuestStack.Screen name="GuestPasswordExpired" getComponent={() => getScreen('GuestPasswordExpired')} options={styles.mainScreenConfig} />
      </GuestStack.Navigator>
    </>
  )
})
