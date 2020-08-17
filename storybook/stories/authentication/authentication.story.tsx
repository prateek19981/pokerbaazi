import * as React from 'react'
import { useEffect, useState } from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { Keyboard, Text, View } from 'react-native'
import { colors } from '@theme'
import { Button } from 'react-native-elements'
import { BetterInput, CardView } from '@components'
import { AsyncStorage, SECURE_STORAGE_USER_DATA, validate } from '@utils'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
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

const Authentication: React.FunctionComponent = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const [emailMobileUsername, setEmailMobileUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsgForEmailMobileUsername, setErrorMsgForEmailMobileUsername] = useState('')
  const [errorMsgForPassword, setErrorMsgForPassword] = useState('')

  useEffect(() => {
    if (__DEV__) {
      ;(async () => {
        const userData = await AsyncStorage.getLastUserDataAsync(SECURE_STORAGE_USER_DATA)
        setEmailMobileUsername(userData.userName || '')
        setPassword(userData.userPassword || '')
      })()
    }
    return () => {}
  }, [])

  const onSubmit = async () => {
    Keyboard.dismiss()
    const usernameError = validate(usernameConstraints, { emailMobileUsername })
    if (usernameError && usernameError.emailMobileUsername) {
      setErrorMsgForEmailMobileUsername(usernameError.emailMobileUsername[0])
    }
    const passwordError = validate(passwordConstraints, { password })
    if (passwordError && passwordError.password) {
      setErrorMsgForPassword(passwordError.password[0])
    } else {
      await store.login(emailMobileUsername, password)
      navigation.goBack()
    }
  }

  const onSubmitPassword = () => {
    Keyboard.dismiss()
    const passwordError = validate(passwordConstraints, { password })
    if (passwordError && passwordError.password) {
      setErrorMsgForPassword(passwordError.password[0])
    } else {
      store.login(emailMobileUsername, password)
    }
  }

  const usernameInputHandler = text => {
    setEmailMobileUsername(text)
    setErrorMsgForEmailMobileUsername('')
  }

  const passwordInputHandler = text => {
    setPassword(text)
    errorMsgForPassword.length && setErrorMsgForPassword('')
    store.loginError.length && store.setLoginError('')
  }

  return (
    <Story>
      <View>
        <Text style={{ margin: 15, textAlign: 'center', lineHeight: 24 }}>
          This story will help you use authentication for testing purposes.
        </Text>
        <CardView
          style={{
            height: 250,
            justifyContent: 'space-between',
            borderRadius: 6,
            marginTop: 13,
            padding: 10,
            marginHorizontal: 20,
          }}
        >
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
            isError={errorMsgForPassword || store.loginError}
            errorText={errorMsgForPassword || store.loginError}
            onSubmitEditing={onSubmit}
          />
          <Button
            disabled={!password || !!store.loginError || !!errorMsgForPassword || store.isLoading}
            loading={store.isLoading}
            title={'Login'}
            containerStyle={{ marginBottom: 10 }}
            onPress={onSubmit}
          />
        </CardView>
      </View>
    </Story>
  )
})

storiesOf('Poker Story', module).add('Authentication', () => <Authentication />)
