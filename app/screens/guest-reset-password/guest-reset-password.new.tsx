import React, { useEffect, useReducer, useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import {
  BetterInput,
  Button,
  CardView,
  ProgressBar,
  ScreenHeader,
  OtpView,
  CustomTouchableOpacity,
  CustomImageBackground,
} from '@components'
import { Device, getPasswordStrength, images, PasswordStrengthType, PasswordValidationRules, validate } from '@utils'
import { colors, useTheme } from '@theme'
import { useStores } from '@models'
import { PASSWORD_REGEX } from '@constants'

import { useResetPassword } from './guest-reset-password-hook'

import { makeStyles } from './guest-reset-password.new.styles'
import LinearGradient from 'react-native-linear-gradient'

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
      message: 'Only letters, numbers and !@#$* special symbols are allowed'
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

export interface GuestResetPasswordProps {
  route: {
    params: {
      userId: string,
    }
  }
}

export const GuestResetPasswordNew: React.FunctionComponent<GuestResetPasswordProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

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
    if (errors?.confirmPassword) {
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
        return colors.palette.green00C
      case PasswordStrengthType.GOOD:
        return colors.palette.green00C
      case PasswordStrengthType.STRONG:
        return colors.palette.green00C
      default:
        return colors.palette.greyA2
    }
  }

  const getPasswordStatusColor = (flag) => {
    if (flag) {
      return isDark ? colors.palette.green22 : colors.palette.green00C
    } else {
      return isDark ? colors.palette.greyA2 : colors.palette.greyA2
    }
  }

  return (
    <CustomImageBackground style={styles.Container} source={images['image_welcome_background_new']} >
      <ScreenHeader title={'Reset Password'} containerStyle={{ backgroundColor: 'transparent' }} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        style={styles.KeyboardView}>
        <ScrollView contentContainerStyle={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>
          <View style={styles.Form}>
            <View style={styles.InputWrapper}>
              <BetterInput
                placeholderInsideTextInput={'New Password'}
                value={formState.inputValues.newPassword}
                maxLength={CODE_LENGTH.max}
                returnKeyType={'next'}
                secureTextEntry={true}
                isError={formState.inputValidities.newPassword}
                errorText={formState.inputValidities.newPassword}
                onChangeText={textChangeHandler.bind(null, 'newPassword')}
                onSubmitEditing={() => {}}
                rightIcon={false}
                isUnderline={false}
              />
            </View>
            <View style={[styles.MT16, styles.InputWrapper]}>
              <BetterInput
                placeholderInsideTextInput={'Confirm Password'}
                value={formState.inputValues.confirmPassword}
                maxLength={CODE_LENGTH.max}
                returnKeyType={'done'}
                secureTextEntry={true}
                isError={formState.inputValidities.confirmPassword}
                errorText={formState.inputValidities.confirmPassword}
                onChangeText={textChangeHandler.bind(null, 'confirmPassword')}
                onSubmitEditing={() => {}}
                rightIcon={false}
                isUnderline={false}
              />
            </View>
            <View style={styles.PasswordStrengthMeter}>
              <Text style={{ ...styles.PasswordStrengthStatus, color: getPasswordStatusStyle(passwordStrength.status) }}>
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
                        { color: getPasswordStatusColor(item.flag) },
                      ]}>
                      {item.symbol}
                    </Text>
                    <Text
                      style={[
                        styles.ContentPasswordSymbol,
                        { color: getPasswordStatusColor(item.flag) },
                      ]}>
                      {item.header}
                    </Text>
                  </View>
                )
              })}
            </View>
            <View style={styles.OtpContainer}>
              <Text style={styles.OTPTitleText}>
                {`Enter OTP sent to ***${userId?.slice(4)}`}
              </Text>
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
                  <CustomTouchableOpacity onPress={onResendOtpPress}>
                    <Text style={styles.ResendOtpText}>Resend OTP</Text>
                  </CustomTouchableOpacity>
                )}
              </View>
            </View>
            <View style={styles.ChangeButtonContainer}>
              <Button
                title='Reset Password'
                type='solid'
                raised={true}
                disabled={isFormValid() || isLoading || isLoadingOtp}
                loading={isLoading || isLoadingOtp}
                buttonStyle={[styles.ChangeButton]}
                disabledStyle={[styles.ChangeButtonDisabled]}
                titleStyle={styles.ChangeButtonText}
                onPress={onSubmit}
                containerStyle={styles.ButtonRadius}
                linearGradientProps={{
                  colors: [colors.palette.green2FC, colors.palette.green44A],
                  start: { x: 0.5, y: 0 },
                  end: { x: 0.5, y: 1 },
                }}
                ViewComponent={LinearGradient}
                disabledTitleStyle={styles.DisabledTitleStyle}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </CustomImageBackground>
  )
})
