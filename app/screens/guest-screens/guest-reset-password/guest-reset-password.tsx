import React, { useEffect, useReducer, useState } from 'react'
import { Keyboard, ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import {
  BetterInput,
  CustomFastText,
  CustomKeyboardAvoidingView,
  CustomTouchableOpacity,
  OtpView,
  ProgressBar,
  ScreenHeader,
} from '@components'
import { Device, getPasswordStrength, PasswordStrengthType, PasswordValidationRules, validate } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { PASSWORD_REGEX } from '@constants'

import { useResetPassword } from './guest-reset-password-hook'

import { BUTTON_WIDTH, makeStyles } from './guest-reset-password.styles'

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

interface GuestResetPasswordProps {
  route: {
    params: {
      userId: string,
    }
  }
}

export const GuestResetPassword: React.FunctionComponent<GuestResetPasswordProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()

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
    return () => store.OtpStore.stopListeningForOTP()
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
    await store.OtpStore.requestOtp(SCREEN_ID, { 'uuid': userId, 'send_for': 'reset-pwd' })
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
    <View style={styles.Container}>
      <ScreenHeader title={'Reset Password'} containerStyle={styles.ScreenHeaderContainer} />
      <CustomKeyboardAvoidingView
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
                style={styles.InputStyle}
              />
            </View>
            <View style={[styles.MT16, styles.InputWrapper]}>
              <BetterInput
                placeholderInsideTextInput={'Confirm Password'}
                value={formState.inputValues.confirmPassword}
                maxLength={CODE_LENGTH.max}
                returnKeyType={'done'}
                secureTextEntry={true}
                keyboardType={'email-address'}
                isError={formState.inputValidities.confirmPassword}
                errorText={formState.inputValidities.confirmPassword}
                onChangeText={textChangeHandler.bind(null, 'confirmPassword')}
                onSubmitEditing={() => {}}
                rightIcon={false}
                isUnderline={false}
                style={styles.InputStyle}
              />
            </View>
            <View style={styles.PasswordStrengthMeter}>
              <CustomFastText style={[styles.PasswordStrengthStatus, { color: getPasswordStatusStyle(passwordStrength.status) }]}>
                {passwordStrength.status}
              </CustomFastText>
              <ProgressBar
                style={styles.PasswordStrengthProgress}
                width={BUTTON_WIDTH / 2}
                progressStyle={{ backgroundColor: getPasswordStatusStyle(passwordStrength.status) }}
                progress={passwordStrength.progressValue} />
            </View>
            <View style={styles.ContainerPasswordStrength}>
              {passwordState.map(item => {
                return (
                  <View key={item.header}>
                    <CustomFastText style={[styles.ContentPasswordHeader, { color: getPasswordStatusColor(item.flag) }]}>
                      {item.symbol}
                    </CustomFastText>
                    <CustomFastText style={[styles.ContentPasswordSymbol, { color: getPasswordStatusColor(item.flag) }]}>
                      {item.header}
                    </CustomFastText>
                  </View>
                )
              })}
            </View>
            <View style={styles.OtpContainer}>
              <CustomFastText style={styles.OTPTitleText}>
                {`Enter OTP sent to your mobile no or registered email address`}
              </CustomFastText>
              <OtpView onOTPFilled={onOtpChange} autoFocussed={false} isForcedDark={false} />
              <View style={styles.MiddleContainer}>
                <CustomFastText style={styles.NoOtpText}>Didn't receive OTP ? </CustomFastText>
                {timerValue > 0 ? (
                  <>
                    <CustomFastText style={styles.NoOtpText}>Request for a new one in </CustomFastText>
                    <View style={styles.TimerView}>
                      <CustomFastText style={styles.TimerText}>{timerValue}s</CustomFastText>
                    </View>
                  </>
                ) : (
                  <CustomTouchableOpacity onPress={onResendOtpPress}>
                    <CustomFastText style={styles.ResendOtpText}>Resend OTP</CustomFastText>
                  </CustomTouchableOpacity>
                )}
              </View>
            </View>
            <View style={styles.ChangeButtonContainer}>
              <CustomTouchableOpacity
                style={[styles.ChangeButton, (isFormValid() || isLoading || isLoadingOtp) && styles.ChangeButtonDisabled]}
                disabled={isFormValid() || isLoading || isLoadingOtp}
                onPress={onSubmit}
              >
                <CustomFastText style={styles.ChangeButtonText}>{'Reset Password'}</CustomFastText>
              </CustomTouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </CustomKeyboardAvoidingView>
    </View>
  )
})
