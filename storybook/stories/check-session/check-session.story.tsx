import * as React from 'react'
import { useEffect, useState } from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { KeyboardAvoidingView, StyleSheet, Text, TextStyle, View, ViewStyle } from 'react-native'
import { Badge, Button, Input } from 'react-native-elements'
import { useStores } from '@models'
import { SECURE_STORAGE_USER_DATA, SecureStorage } from '@utils'
import { useObserver } from 'mobx-react-lite'
import { colors, fonts } from '@theme'

declare const module
const username = 'Sourav24071998'
const password = 'Test@123456'

const styles = StyleSheet.create({
  Container: { height: 150, marginBottom: 60 } as ViewStyle,
  Badge: { height: 20, justifyContent: 'flex-end', flexDirection: 'row' } as ViewStyle,
  InputContainer: { alignItems: 'center', justifyContent: 'center', height: 100, margin: 20 } as ViewStyle,
  Input: { fontFamily: fonts.regular, fontSize: 12 } as TextStyle,
  BadgeText: { fontFamily: fonts.regular, fontSize: 12 } as TextStyle,
  AuthButton: { width: 100 } as ViewStyle,
  ButtonTitle: { fontFamily: fonts.regular, fontSize: 14, lineHeight: 21 } as TextStyle,
  InputContainerStyle: { borderColor: colors.error } as ViewStyle,
  StoryDescription: {
    flex: 1,
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 50,
    fontFamily: fonts.regular,
  } as TextStyle,
  AuthButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginVertical: 20,
  },
})
storiesOf('Poker Story', module).add('Check Session', () =>
  useObserver(() => {
    const borderColor = 'red'
    const [valid, setValid] = useState<string>('Invalid Session')
    const [sessionId, setSessionId] = useState<string>('')
    const [badgeStatus, setBadgeStatus] = useState<string>('')
    const store = useStores()
    useEffect(() => {
      ;(async () => {
        const userData = await SecureStorage.getLastUserDataAsync(SECURE_STORAGE_USER_DATA)
        setSessionId(userData.userSession)
      })()
      return () => store.isLoggedIn && store.logout()
    }, [])
    return (
      <Story>
        <UseCase>
          <Text style={styles.StoryDescription}>
            Check session story intends to test session validation mechanism.{'\n'} When we login, the input will
            contain the sessionId and on pressing check session it will validate that sessionId whether it is valid or
            not.
          </Text>
          <View style={styles.Container}>
            <View style={styles.AuthButtonsContainer}>
              <Button
                disabled={store.isLoggedIn}
                title="Login"
                style={styles.AuthButton}
                titleStyle={styles.ButtonTitle}
                loading={store.isLoading}
                onPress={async () => {
                  await store.login(username, password)
                  const userData = await SecureStorage.getLastUserDataAsync(SECURE_STORAGE_USER_DATA)
                  setSessionId(userData.userSession)
                }}
              />
              <Button
                disabled={!store.isLoggedIn}
                title="Logout"
                style={styles.AuthButton}
                titleStyle={styles.ButtonTitle}
                onPress={async () => {
                  await store.logout()
                  setSessionId('')
                }}
              />
            </View>
            <Button
              title="Check Session"
              style={{ width: 150 }}
              containerStyle={{ alignItems: 'center' }}
              titleStyle={styles.ButtonTitle}
              onPress={async () => {
                await store.checkSession()
                store.isLoggedIn ? setValid('Valid Session') : setValid('Invalid Session')
              }}
            />
          </View>
          <View>
            <Badge
              status={valid === 'Valid Session' ? 'success' : 'error'}
              textStyle={styles.BadgeText}
              value={valid}
              containerStyle={styles.Badge}
            />
          </View>
          <Input
            placeholder="Session Id"
            value={sessionId}
            multiline={true}
            style={styles.Input}
            containerStyle={styles.InputContainer}
            selectTextOnFocus={true}
            editable={false}
            inputContainerStyle={[!store.isLoggedIn && styles.InputContainerStyle]}
          />
        </UseCase>
      </Story>
    )
  }),
)
