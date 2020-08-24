import * as React from 'react'
import { observer } from 'mobx-react-lite'
import { useState } from 'react'
import { useStores } from '@models'
import { getLastUserDataAsync, SECURE_STORAGE_USER_DATA } from '../../../app/utils/store-user-data'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { Story, UseCase } from '../../views'
import { Clipboard, Text, TouchableOpacity, View } from 'react-native'
import { Badge, Button } from 'react-native-elements'
import { styles } from './check-session.styles'

export const CheckSession: React.FunctionComponent = observer(() => {
  const borderColor = 'red'
  const [valid, setValid] = useState<string>('Invalid Session')
  const [sessionId, setSessionId] = useState<string>('')
  const [badgeStatus, setBadgeStatus] = useState<string>('')
  const store = useStores()
  const navigation = useNavigation()

  const authButtonHandler = async () => {
    if (store.isLoggedIn) {
      await store.logout()
      setSessionId('')
    } else navigation.navigate('Authentication')
  }

  useFocusEffect(
    React.useCallback(() => {
      ;(async () => {
        const userData = await getLastUserDataAsync(SECURE_STORAGE_USER_DATA)
        setSessionId(userData.sessionId)
        return () => {
          if (store.isLoggedIn) {
            store.logout()
            setSessionId('')
          }
        }
      })()
    }, []),
  )
  return (
    <Story>
      <UseCase style={styles.UseCase}>
        <Text style={styles.StoryDescription}>
          This story will test username/password authentication and sessionId checking.
        </Text>
        <Button
          title={store.isLoggedIn ? 'Logout' : 'Login'}
          titleStyle={styles.ButtonTitle}
          containerStyle={styles.LoginContainer}
          buttonStyle={[{ width: 100 }, store.isLoggedIn && styles.LogoutButton]} // Opened issue https://github.com/react-native-elements/react-native-elements/issues/2440
          onPress={authButtonHandler}
        />
        <View style={styles.SessionIdContainer}>
          <Badge
            status={valid === 'Valid Session' ? 'success' : 'error'}
            textStyle={styles.BadgeText}
            value={valid}
            containerStyle={styles.Badge}
          />
          <TouchableOpacity activeOpacity={0.6} onPress={() => Clipboard.setString(sessionId)}>
            <Text style={styles.SessionId}>{sessionId}</Text>
          </TouchableOpacity>
        </View>
        <Button
          title="Check Session"
          style={styles.CheckSession}
          containerStyle={styles.CheckSessionContainer}
          titleStyle={styles.ButtonTitle}
          onPress={async () => {
            await store.checkSession()
            store.isLoggedIn ? setValid('Valid Session') : setValid('Invalid Session')
          }}
        />
      </UseCase>
    </Story>
  )
})
