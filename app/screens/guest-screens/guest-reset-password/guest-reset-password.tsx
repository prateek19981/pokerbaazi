import React, { useEffect, useReducer, useRef, useState } from 'react'
import { Keyboard, ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import {
  BetterInput,
  CustomFastText,
  CustomKeyboardAvoidingView,
  CustomTouchableOpacity,
  OtpView,
  ProgressBar,
  ScreenHeader
} from '@components'
import { getPasswordStrength, PasswordStrengthType, PasswordValidationRules, validate } from '@utils'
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
      message: 'Invalid new password length'
    },
    format: {
      pattern: PASSWORD_REGEX,
      message: 'Only letters, numbers and !@#$* special symbols are allowed'
    }
  },
  confirmPassword: {
    presence: true,
    length: {
      minimum: CODE_LENGTH.min,
      maximum: CODE_LENGTH.max,
      message: 'Invalid confirm new password length'
    }
  }
}

const passwordEqualityConstraints = {
  confirmPassword: {
    equality: {
      attribute: 'password',
      message: 'Passwords do not match',
      comparator: function(v1: string, v2: string): boolean {
        return v1 === v2
      }
    }
  }
}

// const FORM_INPUT_UPDATE = 'INPUT_UPDATE'

// Action Types
const FORM_INPUT_UPDATE = 'FORM_INPUT_UPDATE'

// Action Interface
interface FormInputUpdateAction {
  type: typeof FORM_INPUT_UPDATE
  value: string
  errorMsg: string | number | boolean | ObjectType
  input: 'newPassword' | 'confirmPassword' // Keys of inputValues
}

// Action Type Union
type FormAction = FormInputUpdateAction;

// State Interface
interface FormState {
  inputValues: {
    newPassword: string
    confirmPassword: string
  }
  inputValidities: {
    newPassword: string
    confirmPassword: string
  }
}

const formReducer = (state: FormState, action: FormAction): FormState => {
  switch (action.type) {
    case FORM_INPUT_UPDATE:
      return {
        inputValues: {
          ...state.inputValues,
          [action.input]: action.value
        },
        inputValidities: {
          ...state.inputValidities,
          [action.input]: action.errorMsg
        }
      }
    default:
      return state
  }
}

const SCREEN_ID = 'GuestResetPassword'

interface GuestResetPasswordProps {
  route: {
    params: {
      userId: string
    }
  }
}

export const GuestResetPassword: React.FunctionComponent<GuestResetPasswordProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors)

  const store = useStores()

  const { userId } = props.route.params
  const [timerValue, setTimerValue] = useState(25)
  const [otp, setOtp] = useState('')
  const [isLoadingOtp, setIsLoadingOtp] = useState<boolean>(false)
  const { submitDetails, isLoading } = useResetPassword()
  const savedTimeOnAppMinimize = useRef(0)
  const timerIntervalRef = useRef<number | null>(null) // Use useRef to store timerInterval

  /**
   * This is to ensure that the 25 Seconds OTP Timer keeps running even if the app goes in the background
   */

  useEffect(() => {
    if (store.isAppMinimized) {
      savedTimeOnAppMinimize.current = Date.now()
      if (timerIntervalRef.current !== null) {
        clearInterval(timerIntervalRef.current)
      }
    } else {
      if (savedTimeOnAppMinimize.current) {
        const elapsedTime = Date.now() - savedTimeOnAppMinimize.current
        const updatedTimerValue = Math.max(0, timerValue - Math.floor(elapsedTime / 1000))
        setTimerValue(updatedTimerValue) // Updating timerValue with remaining time
        savedTimeOnAppMinimize.current = 0 // Reset the value
      }
    }
  }, [store.isAppMinimized, timerValue])

  useEffect(() => {
    if (timerValue > 0 && !store.isAppMinimized) {
      timerIntervalRef.current = setInterval(() => {
        setTimerValue(prevState => Math.max(prevState - 1, 0))
      }, 1000) as unknown as number
    } else {
      if (timerIntervalRef.current !== null) {
        clearInterval(timerIntervalRef.current)
      }
    }

    return (): void => {
      if (timerIntervalRef.current !== null) {
        clearInterval(timerIntervalRef.current)
      }
    }
  }, [timerValue, store.isAppMinimized])

  // useEffect(() => {
  //   let timerInterval: number
  //   if (timerValue > 0) {
  //     timerInterval = setTimeout(() => {
  //       setTimerValue(timerValue - 1)
  //     }, 1000) as unknown as number
  //   }
  //   return (): void => {
  //     clearTimeout(timerInterval)
  //   }
  // }, [timerValue])

  useEffect(() => (): void => store.OtpStore.stopListeningForOTP(), [store.OtpStore])

  const [formState, dispatch] = useReducer(formReducer, {
    inputValues: {
      newPassword: '',
      confirmPassword: ''
    },
    inputValidities: {
      newPassword: '',
      confirmPassword: ''
    }
  })

  const [passwordState, setPasswordState] = useState(PasswordValidationRules)
  const [passwordValid, setPasswordValid] = useState(false)
  const [passwordStrength, setPasswordStrength] = useState({ status: PasswordStrengthType.WEAK, progressValue: 0 })

  useEffect(() => {
    const updatedRules = PasswordValidationRules.map(item => ({
      ...item,
      flag: !!formState.inputValues.newPassword.match(item.regexType)
    }))

    const buttonStatus = updatedRules.filter(item => item.flag).map(item => item.flag)
    setPasswordValid(buttonStatus.length >= 5)
    setPasswordState(updatedRules)
  }, [formState.inputValues.newPassword])

  const onSubmit = (): void => {
    Keyboard.dismiss()
    let errors = validate(passwordConstraints as never, {
      newPassword: formState.inputValues.newPassword,
      confirmPassword: formState.inputValues.confirmPassword
    })

    if (errors && (errors.newPassword || errors.confirmPassword)) {
      for (const error in errors) {
        dispatch({
          type: FORM_INPUT_UPDATE,
          value: formState.inputValues[error],
          errorMsg: errors[error][0],
          input: error as never
        })
      }
      return
    }

    errors = validate(passwordEqualityConstraints as never, {
      password: formState.inputValues.newPassword,
      confirmPassword: formState.inputValues.confirmPassword
    })

    if (errors?.confirmPassword) {
      dispatch({
        type: FORM_INPUT_UPDATE,
        value: formState.inputValues.confirmPassword,
        errorMsg: errors.confirmPassword[0],
        input: 'confirmPassword'
      })
      return
    }

    submitDetails(userId, formState.inputValues.confirmPassword, otp)
  }

  const textChangeHandler = (inputIdentifier: 'newPassword' | 'confirmPassword', text: string): void => {
    dispatch({ type: FORM_INPUT_UPDATE, value: text, input: inputIdentifier, errorMsg: '' })
    if (inputIdentifier === 'newPassword') {
      setPasswordStrength(getPasswordStrength(text))
    }
  }

  const onResendOtpPress = async (): Promise<void> => {
    setIsLoadingOtp(true)
    setTimerValue(25)
    await store.OtpStore.requestOtp(SCREEN_ID, { 'uuid': userId, 'send_for': 'reset-pwd' })
    setIsLoadingOtp(false)
  }

  const onOtpChange = (enteredOTP: string): void => {
    setOtp(enteredOTP)
  }

  const isFormValid = (): boolean => !passwordValid || !otp || !formState.inputValues.newPassword ||
      !formState.inputValues.confirmPassword || otp.length !== 6

  const getPasswordStatusStyle = (status: string): string => {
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

  const getPasswordStatusColor = (flag: boolean): string => {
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
              {passwordState.map(item => (
                <View key={item.header}>
                  <CustomFastText style={[styles.ContentPasswordHeader, { color: getPasswordStatusColor(item.flag) }]}>
                    {item.symbol}
                  </CustomFastText>
                  <CustomFastText style={[styles.ContentPasswordSymbol, { color: getPasswordStatusColor(item.flag) }]}>
                    {item.header}
                  </CustomFastText>
                </View>
              ))}
            </View>
            <View style={styles.OtpContainer}>
              <CustomFastText style={styles.OTPTitleText}>
                {'Enter OTP sent to your mobile no or registered email address'}
              </CustomFastText>
              <OtpView onOTPFilled={onOtpChange} autoFocussed={false} isForcedDark={false} />
              <View style={styles.MiddleContainer}>
                <CustomFastText style={styles.NoOtpText}>{'Didn\'t receive OTP ? '}</CustomFastText>
                {timerValue > 0
                  ? (
                    <>
                      <CustomFastText style={styles.NoOtpText}>Request for a new one in </CustomFastText>
                      <View style={styles.TimerView}>
                        <CustomFastText style={styles.TimerText}>{timerValue}s</CustomFastText>
                      </View>
                    </>
                  )
                  : (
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
