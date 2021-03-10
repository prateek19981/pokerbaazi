import React, { useEffect, useReducer, useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { Button } from 'react-native-elements'

import { BetterInput, CardView, ProgressBar, ScreenHeader, useToaster, Otp } from '@components'
import { colors } from '@theme'
import { Device, getPasswordStrength, PasswordStrengthType, PasswordValidationRules, validate } from '@utils'
import { styles } from './guest-reset-password.styles'

import { useStores } from '@models'

const BUTTON_ACTIVE_OPACITY = 0.6
const CODE_LENGTH = { min: 8, max: 16 }

const passwordConstraints = {
  newPassword: {
    presence: true,
    length: {
      minimum: CODE_LENGTH.min,
      maximum: CODE_LENGTH.max,
      message: '^Invalid new password length',
    },
  },
  confirmPassword: {
    presence: true,
    length: {
      minimum: CODE_LENGTH.min,
      maximum: CODE_LENGTH.max,
      message: '^Invalid confirm new password length',
    },
  },
}

const passwordEqualityConstraints = {
  confirmPassword: {
    equality: {
      attribute: 'password',
      message: 'Passwords do not match',
      comparator: function(v1, v2) {
        return v1 === v2
      },
    },
  },
}

const FORM_INPUT_UPDATE = 'INPUT_UPDATE'

const formReducer = (state, action) => {
  let updatedValues = { ...state.inputValues }
  let updatedValidities = { ...state.inputValidities }

  if (action.type === FORM_INPUT_UPDATE) {
    updatedValues = {
      ...state.inputValues,
      [action.input]: action.value,
    }
    updatedValidities = {
      ...state.inputValidities,
      [action.input]: action.errorMsg,
    }
  }
  return {
    inputValues: updatedValues,
    inputValidities: updatedValidities,
  }
}

const SCREEN_ID = 'GuestResetPassword'

export interface GuestResetPasswordProps {
  route: {
    params: {
      userId: string,
    }
  }
}

export const GuestResetPassword: React.FunctionComponent<GuestResetPasswordProps> = observer((props) => {

  const rootStore = useStores()

  useToaster(SCREEN_ID, rootStore.ForgotPasswordStore)
  const { ForgotPasswordStore: { sendOtp, resetPassword } } = rootStore
  const { userId } = props.route.params
  const navigation = useNavigation()
  const [timerValue, setTimerValue] = useState(25)
  const [otp, setOtp] = useState('')
  const [isLoading, setIsLoading] = useState<boolean>(false)

  useEffect(() => {
    let timerInterval
    if (timerValue > 0) {
      timerInterval = setTimeout(() => {
        setTimerValue(timerValue - 1)
      }, 1000)
    }
    return () => {
      clearTimeout(timerInterval)
    }
  }, [timerValue])

  const { changePassword, ispasswordUpdated, setIsPasswordUpdated } = rootStore.ChangePasswordStore

  const [formState, dispatch] = useReducer(formReducer, {
    inputValues: {
      newPassword: '',
      confirmPassword: '',
    },
    inputValidities: {
      newPassword: '',
      confirmPassword: '',
    },
  })

  const [passwordState, setPasswordState] = useState(PasswordValidationRules)
  const [passwordValid, setPasswordValid] = useState(false)
  const [passwordSrength, setPasswordStrength] = useState({ status: PasswordStrengthType.WEAK, progressValue: 0 })
  useEffect(() => {
    const buttonStatus = []
    const copyList = [...passwordState]
    for (let index = 0; index < copyList.length; index++) {
      copyList[index].flag = !!formState.inputValues.newPassword.match(copyList[index].regexType)
      if (copyList[index].flag) {
        buttonStatus.push(copyList[index].flag)
      }
    }
    setPasswordValid(buttonStatus.length >= 5)
    setPasswordState(copyList)
  }, [formState.inputValues.newPassword])

  const onSubmit = async () => {
    setIsLoading(true)
    Keyboard.dismiss()
    let errors = validate(passwordConstraints, {
      newPassword: formState.inputValues.newPassword,
      confirmPassword: formState.inputValues.confirmPassword,
    })

    if (errors && (errors.newPassword || errors.confirmPassword)) {
      for (const error in errors) {
        dispatch({
          type: FORM_INPUT_UPDATE,
          value: formState.inputValues[error],
          errorMsg: errors[error][0],
          input: error,
        })
      }
      return
    }

    errors = validate(passwordEqualityConstraints, {
      password: formState.inputValues.newPassword,
      confirmPassword: formState.inputValues.confirmPassword,
    })
    if (errors && errors.confirmPassword) {
      dispatch({
        type: FORM_INPUT_UPDATE,
        value: formState.inputValues['confirmPassword'],
        errorMsg: errors.confirmPassword[0],
        input: 'confirmPassword',
      })
      return
    }

    const payload = {
      "uuid": userId,
      "password": formState.inputValues.confirmPassword,
      "otp": otp,
    }
    console.log('Form is validated', payload)
    const completed = await resetPassword(SCREEN_ID, payload)
    setIsLoading(false)
    if (completed) navigation.navigate('GuestResetPasswordSuccess')
  }

  const textChangeHandler = (inputIdentifier, text) => {
    dispatch({ type: FORM_INPUT_UPDATE, value: text, input: inputIdentifier, errorMsg: '' })
    if (inputIdentifier === 'newPassword') {
      setPasswordStrength(getPasswordStrength(text))
    }
  }

  const onResendOtpPress = async () => {
    setIsLoading(true)
    setTimerValue(25)
    const otpSent = await sendOtp(SCREEN_ID, { "uuid": userId })
    setIsLoading(false)
  }

  const onOtpChange = (otp) => {
    setOtp(otp)
  }

  function isFormValid() {
    return !passwordValid || !otp || !formState.inputValues.newPassword ||
      !formState.inputValues.confirmPassword || otp.length !== 6
  }

  const getPasswordStatusStyle = (status) => {
    switch (status) {
      case PasswordStrengthType.WEAK:
        return colors.palette.red
      case PasswordStrengthType.GOOD:
        return colors.palette.yellowFA
      case PasswordStrengthType.STRONG:
        return colors.palette.greenA7
      default:
        return colors.palette.red
    }
  }

  return (
    <>
      <ScreenHeader title={'Change Password'} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        style={styles.KeyboardView}>
        <ScrollView contentContainerStyle={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>
          <CardView style={styles.Form}>
            <BetterInput
              placeholder={'New Password'}
              value={formState.inputValues.newPassword}
              maxLength={CODE_LENGTH.max}
              returnKeyType={'next'}
              secureTextEntry={true}
              isError={formState.inputValidities.newPassword}
              errorText={formState.inputValidities.newPassword}
              onChangeText={textChangeHandler.bind(null, 'newPassword')}
              onSubmitEditing={() => {}}
              rightIcon={false}
            />
            <View style={styles.MT16}>
              <BetterInput
                placeholder={'Confirm New Password'}
                value={formState.inputValues.confirmPassword}
                maxLength={CODE_LENGTH.max}
                returnKeyType={'done'}
                secureTextEntry={true}
                isError={formState.inputValidities.confirmPassword}
                errorText={formState.inputValidities.confirmPassword}
                onChangeText={textChangeHandler.bind(null, 'confirmPassword')}
                onSubmitEditing={() => {}}
                rightIcon={false}
              />
            </View>
            <View style={styles.PasswordStrengthMeter}>
              <Text style={{ ...styles.PasswordStrengthStatus, color: getPasswordStatusStyle(passwordSrength.status) }}>
                {passwordSrength.status}
              </Text>
              <ProgressBar style={styles.PasswordStrengthProgress}
                width={Device.windowWidth * 0.65}
                progressStyle={{ backgroundColor: getPasswordStatusStyle(passwordSrength.status) }}
                progress={passwordSrength.progressValue} />
            </View>
            <View style={styles.ContainerPasswordStrengh}>
              {passwordState.map(item => {
                return (
                  <View key={item.header}>
                    <Text
                      style={[
                        styles.ContentPasswordHeader,
                        { color: item.flag ? colors.palette.blue04 : colors.palette.greyA2 },
                      ]}>
                      {item.symbol}
                    </Text>
                    <Text
                      style={[
                        styles.ContentPasswordSymbol,
                        { color: item.flag ? colors.palette.blue04 : colors.palette.greyA2 },
                      ]}>
                      {item.header}
                    </Text>
                  </View>
                )
              })}
            </View>
            <View style={styles.OtpContainer}>
              <Otp
                onOTPFilled={onOtpChange}
                labelStyle={styles.labelStyle}
                autoFocussed={false}
                label='Enter OTP sent to ***ty@gmail.com and 9******902' />
              <View style={styles.MiddleContainer}>
                <Text style={styles.NoOtpText}>Didn't receive OTP ? </Text>
                {timerValue > 0 ? (
                  <>
                    <Text style={styles.NoOtpText}>Request for a new one in </Text>
                    <View style={styles.TimerView}>
                      <Text style={styles.TimerText}>{timerValue} Seconds.</Text>
                    </View>
                  </>
                ) : (
                  <TouchableOpacity activeOpacity={0.6} onPress={onResendOtpPress}>
                    <Text style={styles.ResendOtpText}>Resend OTP</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
            <View style={styles.ChangeButtonContainer}>
              <Button
                title='RESET PASSWORD'
                type='solid'
                raised={true}
                disabled={isFormValid() || isLoading}
                loading={isLoading}
                buttonStyle={[styles.ChangeButton]}
                titleStyle={styles.ChangeButtonText}
                onPress={onSubmit}
                containerStyle={styles.ButtonRadius}
              />
            </View>
          </CardView>
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  )
})
