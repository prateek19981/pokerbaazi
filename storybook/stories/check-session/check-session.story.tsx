import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { Text, TouchableOpacity, View } from 'react-native'
import { Button } from 'react-native-elements'
import { Input } from 'react-native-elements'
import { useState } from 'react'
import { useStores } from '@app/models'
import { Storage, USER_DATA } from '@app/utils/secure-storage'

declare const module
const username = 'Sourav24071998'
const password = 'Test@123456'

storiesOf('Poker Story', module).add('Check Session', () => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false)
  const [sessionId, setSessionId] = useState<string>('')
  const store = useStores()
  return (
    <Story>
      <UseCase text="Check Session Story">
        <View style={{ height: 250 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Button
              disabled={isLoggedIn}
              title={'Login'}
              loading={store.isLoading}
              onPress={async () => {
                await store.login(username, password)
                const userData = await Storage.getLastUserDataAsync(USER_DATA)
                setSessionId(userData.userSession)
                setIsLoggedIn(true)
              }}
            />
            <Button
              disabled={!isLoggedIn}
              title={'Logout'}
              onPress={async () => {
                await store.logout()
                setIsLoggedIn(false)
              }}
            />
            <Button
              title={'Check Session'}
              onPress={async () => {
                const userData = await Storage.getLastUserDataAsync(USER_DATA)
                setSessionId(userData.userSession)
                store.checkSession()
              }}
            />
          </View>
          <Input placeholder="BASIC INPUT" value={sessionId} style={{ height: 200 }} />
        </View>
      </UseCase>
    </Story>
  )
})
