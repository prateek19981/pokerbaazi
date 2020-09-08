import * as React from 'react'
import { useEffect, useState } from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story } from '../../views'
import { StyleSheet, Text, View, ViewStyle } from 'react-native'
import { Button } from 'react-native-elements'
import { BetterInput, CardView } from '@components'
import { useStores } from '@models'
// import { getLastUserDataAsync, SECURE_STORAGE_USER_DATA } from '../../../app/utils/store-user-data'
import { validate } from '@utils'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

declare const module

const usernameConstraints = {
  emailMobileUsername: {
    presence: true,
    length: {
      minimum: 3,
      maximum: 50,
      message: '^Invalid email/Mobile/Username length',
    },
  },
}

const passwordConstraints = {
  password: {
    presence: true,
    length: {
      minimum: 6,
      maximum: 16,
      message: '^Your password must between 6 to 16 characters',
    },
  },
}

const styles = StyleSheet.create({
  CardView: {
    height: 220,
    justifyContent: 'space-between',
    borderRadius: 6,
    marginTop: 13,
    padding: 10,
    marginHorizontal: 20,
  } as ViewStyle,
  StoryDescription: { margin: 15, textAlign: 'center', lineHeight: 24 } as ViewStyle,
  StoryContainer: { height: 380 } as ViewStyle,
})

const Authentication: React.FunctionComponent = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const authDetails = store.AuthDetails
  const [emailMobileUsername, setEmailMobileUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsgForEmailMobileUsername, setErrorMsgForEmailMobileUsername] = useState('')
  const [errorMsgForPassword, setErrorMsgForPassword] = useState('')
  const [isLoading, setIsloading] = useState<boolean>(false)

  useEffect(() => {
    (async () => {
      const userData = await authDetails.getLastUserDataAsync()
      setEmailMobileUsername(userData.username || '')
      setPassword(userData.password || '')
      setErrorMsgForEmailMobileUsername('')
      setErrorMsgForPassword('')
    })()

    return () => {
      setIsloading(false)
      authDetails.loginError.length && authDetails.setLoginError('')
    }
  }, [authDetails])

  const onSubmit = async () => {
    setIsloading(true)
    const usernameError = validate(usernameConstraints, { emailMobileUsername })
    if (usernameError && usernameError.emailMobileUsername) {
      setErrorMsgForEmailMobileUsername(usernameError.emailMobileUsername[0])
    } else {
      const passwordError = validate(passwordConstraints, { password })
      if (passwordError && passwordError.password) {
        setErrorMsgForPassword(passwordError.password[0])
        setIsloading(false)
      } else {
        try {
          await authDetails.login(emailMobileUsername, password)
          authDetails.isLoggedIn ? navigation.goBack() : setIsloading(false)
        } catch (err) {
          console.error(err)
        }
      }
    }
  }

  const usernameInputHandler = text => {
    setEmailMobileUsername(text)
    setErrorMsgForEmailMobileUsername('')
  }

  const passwordInputHandler = text => {
    setPassword(text)
    errorMsgForPassword.length && setErrorMsgForPassword('')
    authDetails.loginError.length && authDetails.setLoginError('')
  }

  return (
    <Story>
      <View style={styles.StoryContainer}>
        <Text style={styles.StoryDescription}>This story will help you use authentication for testing purposes.</Text>
        <CardView style={styles.CardView}>
          <BetterInput
            placeholder={'Email/Mobile/Username'}
            keyboardType={'email-address'}
            returnKeyType={'next'}
            descriptiveText="No spam, we promise!"
            onChangeText={usernameInputHandler}
            value={emailMobileUsername}
            isError={errorMsgForEmailMobileUsername}
            errorText={errorMsgForEmailMobileUsername}
            onSubmitEditing={onSubmit}
            autoFocus={true}
          />
          <BetterInput
            placeholder={'Enter Password'}
            onChangeText={passwordInputHandler}
            value={password}
            returnKeyType={'done'}
            secureTextEntry={true}
            descriptiveText="Must be 8 to 16 characters with 1 number, 1 alphabet & 1 symbol"
            isError={errorMsgForPassword || authDetails.loginError}
            errorText={errorMsgForPassword || authDetails.loginError}
            onSubmitEditing={onSubmit}
          />
          <Button
            disabled={!password || !!authDetails.loginError || !!errorMsgForPassword || isLoading}
            loading={isLoading}
            title={'Login'}
            titleStyle={{ lineHeight: 21 }}
            onPress={onSubmit}
          />
        </CardView>
      </View>
    </Story>
  )
})

storiesOf('Poker Story', module).add('Authentication', () => <Authentication />)
