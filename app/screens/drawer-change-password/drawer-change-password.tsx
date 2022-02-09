import React, { useReducer, useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { BetterInput, Button, CardView, LoadProgress, OtpModal, ScreenHeader } from '@components'
import { colors, useTheme } from '@theme'
import { validate } from '@utils'
import { useStores } from '@models'
import { PASSWORD_REGEX } from '@constants'

import { PasswordProgress } from './components/password-progress'
import { useUpdatePassword } from './drawer-change-password-hook'

import { makeStyles } from './drawer-change-password.styles'

const CODE_LENGTH = { min: 1, max: 16 }
const REQUIRED_MESSAGE = 'Field is required'
const PASSWORD_DO_NOT_MATCH = 'Password do not match'
const SAME_PASSWORD = 'New and old password cannot be same'

const passwordConstraints = {
  currentPassword: {
    presence: {
      allowEmpty: false,
      message: REQUIRED_MESSAGE,
    },
    length: {
      minimum: CODE_LENGTH.min,
      maximum: CODE_LENGTH.max,
      message: 'Invalid current password',
    },
  },
  newPassword: {
    presence: {
      allowEmpty: false,
      message: REQUIRED_MESSAGE,
    },
    format: {
      pattern: PASSWORD_REGEX,
      message: 'Only letters, numbers and !@#$* special symbols are allowed'
    },
  },
  confirmPassword: {
    presence: {
      allowEmpty: false,
      message: REQUIRED_MESSAGE,
    },
  },
}

const passwordEqualityConstraints = {
  confirmPassword: {
    equality: {
      attribute: 'password',
      message: PASSWORD_DO_NOT_MATCH,
      comparator: function(v1, v2) {
        return v1 === v2
      },
    },
  },
}

const FORM_INPUT_UPDATE = 'INPUT_UPDATE'

const formReducer = (state, action) => {
  if (action.type === FORM_INPUT_UPDATE) {
    const updatedValues = {
      ...state.inputValues,
      [action.input]: action.value,
    }
    const updatedValidities = {
      ...state.inputValidities,
      [action.input]: action.errorMsg,
    }
    return {
      ...state,
      inputValues: updatedValues,
      inputValidities: updatedValidities,
    }
  }
}

const screenId = 'ChangePassword'

export interface DrawerChangePasswordProps {}

export const DrawerChangePassword: React.FunctionComponent<DrawerChangePasswordProps> = observer(() => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { isLoading, submitDetails } = useUpdatePassword()
  const { userNickname } = store.AuthStore
  const { personalInformation } = store.UserStore
  const { isOTPDialogOpen, requestOtp, sendingOTP, toggleOTPDialog, otpError } = store.OtpStore

  const [formState, dispatch] = useReducer(formReducer, {
    inputValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
    inputValidities: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  })

  const [passwordStrength, setPasswordStrength] = useState(0)
  const [showPasswordStrength, setShowPasswordStrength] = useState('')

  const otpRequest = () => {
    const payload = { 'send_for': 'change-pwd' }
    !sendingOTP && requestOtp(screenId, payload)
  }

  const onOTPSubmit = (otp) => {
    if (otp) {
      const { currentPassword, newPassword } = formState.inputValues
      submitDetails(userNickname, currentPassword, newPassword, otp).then(() => {})
    }
  }

  const onSubmit = async () => {
    Keyboard.dismiss()
    let errors = validate(passwordConstraints, { currentPassword: formState.inputValues.currentPassword, newPassword: formState.inputValues.newPassword, confirmPassword: formState.inputValues.confirmPassword })

    if (errors && (errors.currentPassword || errors.newPassword || errors.confirmPassword)) {
      for (const error in errors) {
        dispatch({ type: FORM_INPUT_UPDATE, value: formState.inputValues[error], errorMsg: errors[error][0], input: error })
      }
      return
    }

    if (passwordStrength !== 5) {
      dispatch({
        type: FORM_INPUT_UPDATE,
        value: formState.inputValues['newPassword'],
        errorMsg: `${5 - passwordStrength} condition(s) do not match`,
        input: 'newPassword',
      })
      return
    }

    if (formState.inputValues.currentPassword === formState.inputValues.newPassword) {
      dispatch({ type: FORM_INPUT_UPDATE, value: formState.inputValues.newPassword, errorMsg: SAME_PASSWORD, input: 'newPassword' })
      return
    }

    errors = validate(passwordEqualityConstraints, {
      password: formState.inputValues.newPassword,
      confirmPassword: formState.inputValues.confirmPassword,
    })

    if (errors && errors.confirmPassword) {
      dispatch({ type: FORM_INPUT_UPDATE, value: formState.inputValues.confirmPassword, errorMsg: errors.confirmPassword[0], input: 'confirmPassword' })
      return
    }
    otpRequest()
  }

  const textChangeHandler = (inputIdentifier, text) => {
    if (inputIdentifier === 'confirmPassword') {
      if (formState.inputValues.newPassword !== text) {
        const errors = validate(passwordEqualityConstraints, {
          password: formState.inputValues.newPassword,
          confirmPassword: text,
        })
        if (errors && errors.confirmPassword) {
          dispatch({
            type: FORM_INPUT_UPDATE,
            value: text,
            errorMsg: errors.confirmPassword[0],
            input: 'confirmPassword'
          })
          return
        }
      }
    }
    if (inputIdentifier === 'newPassword') {
      if (text !== formState.inputValues.confirmPassword && formState.inputValues.confirmPassword.length > 0) {
        const errors = validate(passwordEqualityConstraints, {
          password: formState.inputValues.newPassword,
          confirmPassword: text,
        })
        if (errors && errors.confirmPassword) {
          dispatch({
            type: FORM_INPUT_UPDATE,
            value: formState.inputValues.confirmPassword,
            errorMsg: errors.confirmPassword[0],
            input: 'confirmPassword'
          })
        }
      } else if ((formState.inputValidities.confirmPassword === PASSWORD_DO_NOT_MATCH && text.length === 0) || formState.inputValues.confirmPassword.length > 0) {
        dispatch({
          type: FORM_INPUT_UPDATE,
          value: formState.inputValues.confirmPassword,
          errorMsg: '',
          input: 'confirmPassword'
        })
      }
    }
    if (inputIdentifier === 'currentPassword') {
      if (formState.inputValidities.newPassword === SAME_PASSWORD) {
        dispatch({
          type: FORM_INPUT_UPDATE,
          value: formState.inputValues.newPassword,
          errorMsg: '',
          input: 'newPassword'
        })
      }
    }
    dispatch({ type: FORM_INPUT_UPDATE, value: text, input: inputIdentifier })
  }

  const onFocusHandler = (inputIdentifier) => {
    setShowPasswordStrength(inputIdentifier)
  }

  const onBlurHandler = () => {
    setShowPasswordStrength('')
  }

  function isFormValid() {
    return passwordStrength !== 5 || !(formState.inputValues.currentPassword.length >= 1) ||
      !formState.inputValues.newPassword || !formState.inputValues.confirmPassword || formState.inputValidities.confirmPassword
  }

  const getQualifiedConditions = (value) => {
    setPasswordStrength(value)
  }

  const getButtonColor = (isValid) => {
    if (isValid) {
      return isDark ? colors.palette.grey21 : colors.palette.greyBF
    } else {
      return colors.palette.blue04
    }
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Change Password'} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        style={styles.Container}
      >
        {sendingOTP && (
          <View style={styles.AbsoluteCenter}>
            <LoadProgress visible={true}/>
          </View>
        )}
        <ScrollView contentContainerStyle={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>
          <CardView style={styles.Form}>
            <BetterInput
              containerStyle={{ marginTop: 30 }}
              placeholder={'Current Password'}
              value={formState.inputValues.currentPassword}
              maxLength={CODE_LENGTH.max}
              returnKeyType={'next'}
              secureTextEntry={true}
              isError={formState.inputValidities.currentPassword}
              errorText={formState.inputValidities.currentPassword}
              onChangeText={textChangeHandler.bind(null, 'currentPassword')}
              onSubmitEditing={() => {}}
              rightIcon={false}
              editable={!isLoading}
            />
            <BetterInput
              containerStyle={{ marginTop: 30 }}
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
              editable={!isLoading}
              onFocus={onFocusHandler.bind(null, 'newPassword')}
              onBlur={onBlurHandler}
            />
            {showPasswordStrength === 'newPassword' ? <PasswordProgress text={formState.inputValues.newPassword} qualifiedConditions={ getQualifiedConditions}/> : null}
            <BetterInput
              containerStyle={{ marginTop: 30 }}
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
              editable={!isLoading}
              onFocus={onFocusHandler.bind(null, 'confirmPassword')}
              onBlur={onBlurHandler}
            />
            {showPasswordStrength === 'confirmPassword' ? <PasswordProgress text={formState.inputValues.confirmPassword}/> : null}
            <View style={styles.ChangeButtonContainer}>
              <Button
                title='CHANGE PASSWORD'
                type='solid'
                raised={true}
                disabled={isLoading}
                buttonStyle={[styles.ChangeButton, { backgroundColor: getButtonColor(isFormValid()) }]}
                titleStyle={styles.ChangeButtonText}
                onPress={onSubmit}
                loading={isLoading}
                containerStyle={styles.ButtonRadius}
              />
            </View>
          </CardView>
        </ScrollView>
        <OtpModal
          enabled={isOTPDialogOpen[screenId]}
          phoneNo={String(personalInformation.mobile)}
          email={personalInformation.email}
          onOTPSubmit={onOTPSubmit}
          onResend={otpRequest}
          onClose={() => { toggleOTPDialog(screenId, false) }}
          isIncorrectOtp={otpError}
          isLoading={isLoading}
        />
      </KeyboardAvoidingView>
    </View>
  )
})
