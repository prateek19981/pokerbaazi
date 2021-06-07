import React, { useEffect, useReducer, useRef, useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { BetterInput, CardView, LoadProgress, OtpModal, ScreenHeader, Button } from '@components'
import { colors } from '@theme'
import { validate } from '@utils'
import { styles } from './drawer-change-password.styles'

import { useStores } from '@models'
import { PasswordProgress } from './components/password-progress'

const BUTTON_ACTIVE_OPACITY = 0.6
const CODE_LENGTH = { min: 1, max: 16 }
const REQUIRED_MESSAGE = 'Field is required'
const PASSWARD_DO_NOT_MATCH = 'Password do not match'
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
      message: '^Invalid current password',
    },
  },
  newPassword: {
    presence: {
      allowEmpty: false,
      message: REQUIRED_MESSAGE,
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
      message: PASSWARD_DO_NOT_MATCH,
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

const ScreenID = 'ChangePassword'

export interface DrawerChangePasswordProps {}

export const DrawerChangePassword: React.FunctionComponent<DrawerChangePasswordProps> = observer(() => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  const rootStore = useStores()
  // Pull in navigation via hook
  const navigation = useNavigation()
  const payload = useRef({})

  const { changePassword, isLoading, ispasswordUpdated, setIsPasswordUpdated } = rootStore.ChangePasswordStore
  const { userNickname } = rootStore.AuthDetails
  const { personalInformation } = rootStore.UserStore
  const {
    isOTPDialogOpen,
    requestOtp,
    sendingOTP,
    toggleOTPDialog,
    otpError,
    isOtpRequesting,
  } = rootStore.WithDrawStore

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
  const [showPasswordStrength, setShowPasswordStregth] = useState('')

  useEffect(() => {
    if (ispasswordUpdated) {
      ispasswordUpdated && navigation.navigate('DrawerMyInfo', { goBackRoute: null })
      setIsPasswordUpdated(false)
    }
  }, [ispasswordUpdated])

  const otpRequest = () => {
    const payload = { 'send_for': 'change-pwd' }
    !sendingOTP && requestOtp(ScreenID, payload)
  }

  const onOTPSubmit = (otp) => {
    otp && changePassword(ScreenID, { ...payload.current, otp })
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

    payload.current = {
      'password': formState.inputValues.newPassword,
      'old_password': formState.inputValues.currentPassword,
      'uuid': userNickname,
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
      } else if ((formState.inputValidities.confirmPassword === PASSWARD_DO_NOT_MATCH && text.length === 0) || formState.inputValues.confirmPassword.length > 0) {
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
    setShowPasswordStregth(inputIdentifier)
  }

  const onBlurHandler = () => {
    setShowPasswordStregth('')
  }

  function isFormValid() {
    return passwordStrength !== 5 || !(formState.inputValues.currentPassword.length >= 1) ||
      !formState.inputValues.newPassword || !formState.inputValues.confirmPassword || formState.inputValidities.confirmPassword
  }

  const getQualfiedConditions = (value) => {
    setPasswordStrength(value)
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
            {showPasswordStrength === 'newPassword' ? <PasswordProgress text={formState.inputValues.newPassword} qualifiedConditions={ getQualfiedConditions}/> : null}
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
                buttonStyle={[styles.ChangeButton, { backgroundColor: isFormValid() ? colors.palette.greyBF : colors.palette.blue04 }]}
                titleStyle={styles.ChangeButtonText}
                onPress={onSubmit}
                loading={isLoading}
                containerStyle={styles.ButtonRadius}
              />
            </View>
          </CardView>
        </ScrollView>
        {
          isOTPDialogOpen[ScreenID] &&
            <OtpModal
              enabled={isOTPDialogOpen[ScreenID]}
              phoneNo={String(personalInformation.mobile)}
              email={personalInformation.email}
              onOTPSubmit={onOTPSubmit}
              onResend={otpRequest}
              onClose={() => { toggleOTPDialog(ScreenID, false) }}
              isIncorrectOtp={otpError}
            />
        }
      </KeyboardAvoidingView>
    </View>
  )
})
