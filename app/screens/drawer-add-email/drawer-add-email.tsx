import * as React from 'react'
import { useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'

import { SafeAreaView } from 'react-native-safe-area-context'

import { styles } from './drawer-add-email.styles'
import { Device, validate } from '@utils'
import { Button } from 'react-native-elements'
import { BetterInput, CardView, OtpModal, ScreenHeader, useToaster } from '@components'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import isEmpty from 'lodash/isEmpty'

const CODE_LENGTH = { min: 4, max: 16 }
const BUTTON_ACTIVE_OPACITY = 0.6
const emailConstraints = {
  email: {
    presence: true,
    email: {
      message: "^Invalid email"
    }
  },
}

export interface DrawerAddEmailProps {
  navigation: any
}

const SCREEN_ID = 'DrawerAddEmail'

export const DrawerAddEmail: React.FunctionComponent<DrawerAddEmailProps> = observer(({ navigation }) => {

  const rootStore = useStores()
  const { updateEmail } = rootStore.UserStore
  useToaster(SCREEN_ID, rootStore.UserStore)
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [errorMsgForEmail, setErrorMsgForEmail] = useState('')

  const onSubmit = async () => {
    Keyboard.dismiss()
    const error = validate(emailConstraints, { email })
    if (!isEmpty(error)) {
      if (error.email) {
        setErrorMsgForEmail(error.email[0])
      }
    } else {
      setIsLoading(true)
      const status = await updateEmail(SCREEN_ID, email)
      if (status) {
        navigation.navigate('DrawerMyInfo')
      } else {
        setIsLoading(false)
      }
    }
  }

  const handleEmailChange = (text = '') => {
    setEmail(text.trim())
    setErrorMsgForEmail('')
  }

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Enter Email'} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null} style={styles.KeyboardView}>
        <ScrollView contentContainerStyle={styles.ScrollContainer} keyboardShouldPersistTaps={'handled'}>
          <CardView style={styles.CardWrapper}>
            <BetterInput
              placeholder={'Email'}
              keyboardType={'email-address'}
              value={email}
              returnKeyType={'next'}
              descriptiveText="Sincerely, no spamming"
              isError={errorMsgForEmail}
              errorText={errorMsgForEmail}
              onChangeText={handleEmailChange}
              onSubmitEditing={onSubmit}
              autoFocus={false}
              editable={!isLoading}
            />
            <View style={styles.LoginButtonWrapperContainer}>
              <Button
                title='SUBMIT'
                type='solid'
                raised={true}
                disabled={!email || isLoading}
                buttonStyle={styles.NextButtonContainer}
                titleStyle={styles.NextText}
                onPress={onSubmit}
                loading={isLoading}
              />
            </View>
          </CardView>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
})
