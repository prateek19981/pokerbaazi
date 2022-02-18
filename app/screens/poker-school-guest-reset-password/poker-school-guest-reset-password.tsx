import React, { useEffect, useReducer, useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { BetterInput, Button, CardView, ProgressBar, ScreenHeader, OtpView, CustomImage } from '@components'
import { Device, getPasswordStrength, images, PasswordStrengthType, PasswordValidationRules, validate } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'
import { config } from '@config'
import { PASSWORD_REGEX } from '@constants'

import { useResetPassword } from '../guest-reset-password/guest-reset-password-hook'

import { styles } from './poker-school-guest-reset-password.styles'

const CODE_LENGTH = { min: 8, max: 16 }

const passwordConstraints = {
  newPassword: {
    presence: true,
    length: {
      minimum: CODE_LENGTH.min,
      maximum: CODE_LENGTH.max,
      message: 'Invalid new password length',
    },
    format: {
      pattern: PASSWORD_REGEX,
      message: 'Only letters, numbers and !@#$* special symbols are allowed',
    },
  },
  confirmPassword: {
    presence: true,
    length: {
      minimum: CODE_LENGTH.min,
      maximum: CODE_LENGTH.max,
      message: 'Invalid confirm new password length',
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

export interface PokerSchoolGuestResetPasswordProps {
  route: {
    params: {
      userId: string,
    }
  }
}

export const PokerSchoolGuestResetPassword: React.FunctionComponent<PokerSchoolGuestResetPasswordProps> = observer((props) => {

  const rootStore = useStores()

  const { requestOtp, removeListenForOTP } = rootStore.OtpStore
  const { userId } = props.route.params
  const [timerValue, setTimerValue] = useState(25)
  const [otp, setOtp] = useState('')
  const [isLoadingOtp, setIsLoadingOtp] = useState<boolean>(false)
  const { submitDetails, isLoading } = useResetPassword()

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

  useEffect(() => {
    return () => removeListenForOTP()
  }, [])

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
  const [passwordStrength, setPasswordStrength] = useState({ status: PasswordStrengthType.WEAK, progressValue: 0 })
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

    submitDetails(userId, formState.inputValues.confirmPassword, otp)
  }

  const textChangeHandler = (inputIdentifier, text) => {
    dispatch({ type: FORM_INPUT_UPDATE, value: text, input: inputIdentifier, errorMsg: '' })
    if (inputIdentifier === 'newPassword') {
      setPasswordStrength(getPasswordStrength(text))
    }
  }

  const onResendOtpPress = async () => {
    setIsLoadingOtp(true)
    setTimerValue(25)
    await requestOtp(SCREEN_ID, { 'uuid': userId, 'send_for': 'reset-pwd' })
    setIsLoadingOtp(false)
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
      <ScreenHeader title={'Reset Password'} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        style={styles.KeyboardContainer}>
        <ScrollView contentContainerStyle={styles.ScrollContainer} keyboardShouldPersistTaps={'handled'}>
          <View style={styles.ScreenContainer}>
            <View style={styles.PokerSchoolLogoTextContainer}>
              <CustomImage style={styles.PokerSchoolLogo} source={images['poker-school-logo']} />
              <View style={styles.PokerSchoolTextContainer}>
                <Text style={styles.PokerSchoolText}>Poker School:</Text>
                <Text style={styles.PokerSchoolSubText}>Learn the game on the go!</Text>
              </View>
            </View>
            <Text style={styles.WelcomeText}>Welcome back, Let’s get back to learning</Text>
            <View style={styles.Form}>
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
                <Text style={{
                  ...styles.PasswordStrengthStatus,
                  color: getPasswordStatusStyle(passwordStrength.status),
                }}>
                  {passwordStrength.status}
                </Text>
                <ProgressBar style={styles.PasswordStrengthProgress}
                  width={Device.windowWidth * 0.65}
                  progressStyle={{ backgroundColor: getPasswordStatusStyle(passwordStrength.status) }}
                  progress={passwordStrength.progressValue} />
              </View>
              <View style={styles.ContainerPasswordStrength}>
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
                <OtpView onOTPFilled={onOtpChange} autoFocussed={false} />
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
                    <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY} onPress={onResendOtpPress}>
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
                  disabled={isFormValid() || isLoading || isLoadingOtp}
                  loading={isLoading || isLoadingOtp}
                  buttonStyle={[styles.ChangeButton]}
                  titleStyle={styles.ChangeButtonText}
                  onPress={onSubmit}
                  containerStyle={styles.ButtonRadius}
                />
              </View>
            </View>
          </View>
          <CustomImage resizeMode={'contain'}
            style={styles.TopLeftBGImage}
            source={images['poker-school-heart-image']} />
          <CustomImage resizeMode={'contain'}
            style={styles.BottomRightBGImage}
            source={images['poker-school-coin-card']} />
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  )
})
