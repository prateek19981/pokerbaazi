import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { Button } from 'react-native-elements'

import { useNavigation } from '@react-navigation/native'
import { useEffect, useRef } from 'react'
import { useStores } from '@models'
import { Text, View } from 'react-native'
import { colors, fonts } from '@theme'
import { observer } from 'mobx-react-lite'

declare const module

export const GuestScreens: React.FunctionComponent = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const authDetails = store.AuthDetails

  const logout = async () => {
    await authDetails.logout()
  }

  // useEffect(() => {
  //   if (store.isLoggedIn) {
  //     logout().then()
  //   }
  // }, [])

  if (!authDetails.isLoggedIn) {
    return (
      <Story>
        <UseCase>
          <Button
            title="Login Username"
            onPress={() => navigation.navigate('GuestLoginUsername')}
            containerStyle={{ margin: 10 }}
          />
          <Button
            title="Login Password"
            onPress={() => navigation.navigate('GuestLoginPassword', { userName: 'Test' })}
            containerStyle={{ margin: 10 }}
          />
          <Button
            title="One Time Password"
            onPress={() => navigation.navigate('GuestOneTimePassword', { userName: 'Test' })}
            containerStyle={{ margin: 10 }}
          />
          <Button
            title="Register"
            onPress={() => navigation.navigate('GuestRegister')}
            containerStyle={{ margin: 10 }}
          />
          <Button
            title="Register Invite"
            onPress={() => navigation.navigate('GuestRegisterInvite')}
            containerStyle={{ margin: 10 }}
          />
          <Button
            title="Reset Password"
            onPress={() => navigation.navigate('GuestResetPassword')}
            containerStyle={{ margin: 10 }}
          />
          <Button
            title="Splash Screen"
            onPress={() => navigation.navigate('GuestSplash')}
            containerStyle={{ margin: 10 }}
          />
          <Button
            title="Verify Mobile"
            onPress={() => navigation.navigate('GuestVerifyMobile')}
            containerStyle={{ margin: 10 }}
          />
          <Button title="Welcome" onPress={() => navigation.navigate('GuestWelcome')} containerStyle={{ margin: 10 }} />
        </UseCase>
      </Story>
    )
  } else {
    return (
      <Story>
        <UseCase style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ lineHeight: 24, textAlign: 'center', marginBottom: 24, fontFamily: fonts.regular }}>
            This story helps you test/debug guest screens. Please logout to continue.
          </Text>
          <Button
            titleStyle={{ fontFamily: fonts.regular, fontSize: 14 }}
            containerStyle={{ margin: 10 }}
            buttonStyle={{ backgroundColor: colors.error, width: 100 }}
            title="Logout"
            onPress={logout}
          />
        </UseCase>
      </Story>
    )
  }
})

storiesOf('Poker Story', module).add('Guest Screens', () => <GuestScreens />)
