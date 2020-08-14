import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { Button } from 'react-native-elements'

import { useNavigation } from '@react-navigation/native'

declare const module

export const GuestScreens: React.FunctionComponent = props => {
  const navigation = useNavigation()

  return (
    <Story>
      <UseCase text="Guest Screens">
        <Button
          title="Login-password"
          onPress={() => navigation.navigate('GuestLoginPassword', { userName: 'Test' })}
          containerStyle={{ margin: 10 }}
        />
        <Button
          title="Login-username"
          onPress={() => navigation.navigate('GuestLoginUsername')}
          containerStyle={{ margin: 10 }}
        />
        <Button
          title="One time password"
          onPress={() => navigation.navigate('GuestOneTimePassword', { username: 'Test' })}
          containerStyle={{ margin: 10 }}
        />
        <Button title="Register" onPress={() => navigation.navigate('GuestRegister')} containerStyle={{ margin: 10 }} />

        <Button
          title="Register-invite"
          onPress={() => navigation.navigate('GuestRegisterInvite')}
          containerStyle={{ margin: 10 }}
        />
        <Button
          title="Reset-password"
          onPress={() => navigation.navigate('GuestResetPassword')}
          containerStyle={{ margin: 10 }}
        />
        <Button
          title="Splash screen"
          onPress={() => navigation.navigate('GuestSplash')}
          containerStyle={{ margin: 10 }}
        />
        <Button
          title="Verify-mobile"
          onPress={() => navigation.navigate('GuestVerifyMobile')}
          containerStyle={{ margin: 10 }}
        />
        <Button title="Welcome" onPress={() => navigation.navigate('GuestWelcome')} containerStyle={{ margin: 10 }} />
      </UseCase>
    </Story>
  )
}

storiesOf('Poker Story', module).add('Guest', () => <GuestScreens />)
