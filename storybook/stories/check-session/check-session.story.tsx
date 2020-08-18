import * as React from 'react'
import { useEffect, useState } from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import {
  Clipboard,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native'
import { Badge, Button, Input } from 'react-native-elements'
import { getLastUserDataAsync, SECURE_STORAGE_USER_DATA, useStores } from '@models'
import { Device } from '@utils'
import { observer, useObserver } from 'mobx-react-lite'
import { colors, fonts } from '@theme'
import { useNavigation, useFocusEffect } from '@react-navigation/native'

declare const module

const styles = StyleSheet.create({
  Container: {
    height: 150,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
  } as ViewStyle,
  Badge: {
    height: 20,
    position: 'absolute',
    top: -8,
    right: -2,
  } as ViewStyle,
  SessionId: {
    fontFamily: Device.isAndroid ? 'monospace' : 'Courier',
    fontSize: 14,
    marginVertical: 30,
    paddingHorizontal: 8,
  } as TextStyle,
  BadgeText: { fontFamily: fonts.regular, fontSize: 12 } as TextStyle,
  LogoutButton: { backgroundColor: colors.error } as ViewStyle,
  ButtonTitle: { fontFamily: fonts.regular, fontSize: 14, lineHeight: 21 } as TextStyle,
  InputContainerStyle: { borderColor: colors.error } as ViewStyle,
  UseCase: { paddingHorizontal: 10 } as ViewStyle,
  CheckSession: { width: '100%' },
  CheckSessionContainer: { alignItems: 'center' } as ViewStyle,
  SessionIdContainer: { borderWidth: 1, marginVertical: 15 } as ViewStyle,
  StoryDescription: {
    flex: 1,
    lineHeight: 24,
    textAlign: 'center',
    fontFamily: fonts.regular,
  } as TextStyle,
  AuthButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginVertical: 20,
  },
  LoginContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 150,
    marginVertical: 20,
  } as ViewStyle,
})

const CheckSession: React.FunctionComponent = observer(() => {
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
          loading={store.isLoading}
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

storiesOf('Poker Story', module).add('Check Session', () => <CheckSession />)
