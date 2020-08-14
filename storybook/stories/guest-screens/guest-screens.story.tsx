import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { Button } from 'react-native-elements'

import { useNavigation } from '@react-navigation/native'

declare const module

export const GuestScreens: React.FunctionComponent = () => {
  const navigation = useNavigation()

  return (
    <Story>
      <UseCase>
        <Button title="Login Username"
          onPress={() => navigation.navigate('GuestLoginUsername')}
          containerStyle={{ margin: 10 }}/>
        <Button title="Login Password"
          onPress={() => navigation.navigate('GuestLoginPassword', { userName: 'Test' })}
          containerStyle={{ margin: 10 }}/>
        <Button title="One Time Password"
          onPress={() => navigation.navigate('GuestOneTimePassword', { userName: 'Test' })}
          containerStyle={{ margin: 10 }}/>
        <Button title="Register" onPress={() => navigation.navigate('GuestRegister')} containerStyle={{ margin: 10 }}/>
        <Button title="Register Invite"
          onPress={() => navigation.navigate('GuestRegisterInvite')}
          containerStyle={{ margin: 10 }}/>
        <Button title="Reset Password"
          onPress={() => navigation.navigate('GuestResetPassword')}
          containerStyle={{ margin: 10 }}/>
        <Button title="Splash Screen"
          onPress={() => navigation.navigate('GuestSplash')}
          containerStyle={{ margin: 10 }}/>
        <Button title="Verify Mobile"
          onPress={() => navigation.navigate('GuestVerifyMobile')}
          containerStyle={{ margin: 10 }}/>
        <Button title="Welcome" onPress={() => navigation.navigate('GuestWelcome')} containerStyle={{ margin: 10 }}/>
      </UseCase>
    </Story>
  )
}

storiesOf('Poker Story', module)
  .add('Guest Screens', () => (<GuestScreens/>))
