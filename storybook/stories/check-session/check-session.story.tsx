import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { StyleSheet, View } from 'react-native'
import { Badge, Button, Input } from 'react-native-elements'

import { useEffect, useState } from 'react'
import { useStores } from '@app/models'
import { Storage, USER_DATA } from '@app/utils/secure-storage'
import { useObserver } from 'mobx-react-lite'
import { colors } from '../../../app/theme'

declare const module
const username = 'Sourav24071998'
const password = 'Test@123456'

const styles = StyleSheet.create({
  Container: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', height: 250 },
  Badge: { height: 20, justifyContent: 'flex-end', flexDirection: 'row' },
  InputContainer: { alignItems: 'center', justifyContent: 'center', height: 100, margin: 20 },
  Input: { fontFamily: 'Menlo-Regular', fontVariant: ['tabular-nums'] },
})
storiesOf('Poker Story', module).add('Check Session', () =>
  useObserver(() => {
    const borderColor = 'red'
    const [valid, setValid] = useState<string>('Invalid')
    const [sessionId, setSessionId] = useState<string>('')
    const store = useStores()
    useEffect(() => {
      return () => store.isLoggedIn && store.logout()
    }, [])
    return (
      <Story>
        <UseCase text="Check Session Story">
          <View>
            <View style={styles.Container}>
              <Button
                disabled={store.isLoggedIn}
                title={'Login'}
                loading={store.isLoading}
                onPress={async () => {
                  await store.login(username, password)
                  const userData = await Storage.getLastUserDataAsync(USER_DATA)
                  setSessionId(userData.userSession)
                }}
              />
              <Button
                disabled={!store.isLoggedIn}
                title={'Logout'}
                onPress={async () => {
                  await store.logout()
                }}
              />
              <Button
                title={'Check Session'}
                onPress={async () => {
                  const userData = await Storage.getLastUserDataAsync(USER_DATA)
                  setSessionId(userData.userSession)
                  await store.checkSession()
                  store.isLoggedIn ? setValid('Valid') : setValid('Invalid')
                }}
              />
            </View>
            <View>
              <Badge status="success" value={valid} containerStyle={styles.Badge} />
            </View>
            <Input
              placeholder="Session Id"
              value={sessionId}
              errorStyle={{ borderColor }}
              multiline={true}
              style={styles.Input}
              containerStyle={styles.InputContainer}
            />
          </View>
        </UseCase>
      </Story>
    )
  }),
)
