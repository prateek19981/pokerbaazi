import React, { useReducer, useState } from 'react'
import { Keyboard, ScrollView, View } from 'react-native'

import { BetterInput, Button, CardView, CustomKeyboardAvoidingView, ScreenHeader } from '@components'
import { colors } from '@theme'
import { validate } from '@utils'

import { PasswordProgress } from './components/password-progress'
import { useUpdateExpiredPassword } from './guest-password-expired-hook'

import { styles } from './guest-password-expired.styles'

const CODE_LENGTH = { min: 1, max: 16 }
const REQUIRED_MESSAGE = 'Field is required'
const PASSWORD_DO_NOT_MATCH = 'Password do not match'

const FORM_INPUT_UPDATE = 'INPUT_UPDATE'

// Action Interface
interface FormInputUpdateAction {
  type: typeof FORM_INPUT_UPDATE
  value: string
  errorMsg: string | number | boolean | ObjectType
  input: 'currentPassword' | 'newPassword' | 'confirmPassword' // Keys of inputValues
}

// Action Type Union
type FormAction = FormInputUpdateAction;

// State Interface
interface FormState {
  inputValues: {
    currentPassword: string
    newPassword: string
    confirmPassword: string
  }
  inputValidities: {
    currentPassword: string
    newPassword: string
    confirmPassword: string
  }
}

const passwordConstraints = {
  currentPassword: {
    presence: {
      allowEmpty: false,
      message: REQUIRED_MESSAGE
    },
    length: {
      minimum: CODE_LENGTH.min,
      maximum: CODE_LENGTH.max,
      message: '^Invalid current password'
    }
  },
  newPassword: {
    presence: {
      allowEmpty: false,
      message: REQUIRED_MESSAGE
    }
  },
  confirmPassword: {
    presence: {
      allowEmpty: false,
      message: REQUIRED_MESSAGE
    }
  }
}

const passwordEqualityConstraints = {
  confirmPassword: {
    equality: {
      attribute: 'password',
      message: PASSWORD_DO_NOT_MATCH,
      comparator: function(v1: string, v2: string): boolean {
        return v1 === v2
      }
    }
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

export interface GuestPasswordExpiredProps {
  route: {
    params?: {
      userKey: string
      keyType: string
    }
  }
}

export const GuestPasswordExpired: React.FunctionComponent<GuestPasswordExpiredProps> = ({ route }) => {

  const { submitDetails, isLoading } = useUpdateExpiredPassword()
  const { userKey, keyType } = route.params || {}

  const [formState, dispatch] = useReducer(formReducer, {
    inputValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    },
    inputValidities: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    }
  })

  const [passwordStrength, setPasswordStrength] = useState(0)
  const [showPasswordStrength, setShowPasswordStrength] = useState('')

  const onSubmit = (): void => {
    Keyboard.dismiss()
    let errors = validate(passwordConstraints, { currentPassword: formState.inputValues.currentPassword, newPassword: formState.inputValues.newPassword, confirmPassword: formState.inputValues.confirmPassword })

    if (errors && (errors.currentPassword || errors.newPassword || errors.confirmPassword)) {
      for (const error in errors) {
        dispatch({ type: FORM_INPUT_UPDATE, value: formState.inputValues[error], errorMsg: errors[error][0], input: error as never })
      }
      return
    }

    if (passwordStrength !== 5) {
      dispatch({
        type: FORM_INPUT_UPDATE,
        value: formState.inputValues.newPassword,
        errorMsg: `${5 - passwordStrength} condition(s) do not match`,
        input: 'newPassword'
      })
      return
    }

    if (formState.inputValues.currentPassword === formState.inputValues.newPassword) {
      dispatch({ type: FORM_INPUT_UPDATE, value: formState.inputValues.newPassword, errorMsg: 'New and old password cannot be same', input: 'newPassword' })
      return
    }

    errors = validate(passwordEqualityConstraints as never, {
      password: formState.inputValues.newPassword,
      confirmPassword: formState.inputValues.confirmPassword
    })

    if (errors?.confirmPassword) {
      dispatch({ type: FORM_INPUT_UPDATE, value: formState.inputValues.confirmPassword, errorMsg: errors.confirmPassword[0], input: 'confirmPassword' })
      return
    }

    submitDetails(userKey as never, keyType as never, formState.inputValues.currentPassword, formState.inputValues.newPassword)
  }

  const textChangeHandler = (inputIdentifier: 'currentPassword' | 'newPassword' | 'confirmPassword', text: string): void => {
    if (inputIdentifier === 'confirmPassword') {
      if (formState.inputValues.newPassword !== text) {
        const errors = validate(passwordEqualityConstraints as never, {
          password: formState.inputValues.newPassword,
          confirmPassword: text
        })
        if (errors?.confirmPassword) {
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
        const errors = validate(passwordEqualityConstraints as never, {
          password: formState.inputValues.newPassword,
          confirmPassword: text
        })
        if (errors?.confirmPassword) {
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
    dispatch({ type: FORM_INPUT_UPDATE, value: text, input: inputIdentifier, errorMsg: '' })
  }

  const onFocusHandler = (inputIdentifier: string): void => {
    setShowPasswordStrength(inputIdentifier)
  }

  const onBlurHandler = (): void => {
    setShowPasswordStrength('')
  }

  const isFormValid = (): boolean => passwordStrength !== 5 || !(formState.inputValues.currentPassword.length >= 1) ||
      !formState.inputValues.newPassword || !formState.inputValues.confirmPassword

  const getQualifiedConditions = (value: number): void => {
    setPasswordStrength(value)
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Change Password'} />
      <CustomKeyboardAvoidingView
        style={styles.Container}
      >
        <ScrollView contentContainerStyle={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>
          <CardView style={styles.Form}>
            <BetterInput
              containerStyle={styles.InputContainer}
              placeholder={'Current Password'}
              value={formState.inputValues.currentPassword}
              maxLength={CODE_LENGTH.max}
              returnKeyType={'next'}
              secureTextEntry={true}
              isError={formState.inputValidities.currentPassword}
              errorText={formState.inputValidities.currentPassword}
              onChangeText={textChangeHandler.bind(null, 'currentPassword')}
              rightIcon={false}
              editable={!isLoading}
            />
            <BetterInput
              containerStyle={styles.InputContainer}
              placeholder={'New Password'}
              value={formState.inputValues.newPassword}
              maxLength={CODE_LENGTH.max}
              returnKeyType={'next'}
              secureTextEntry={true}
              isError={formState.inputValidities.newPassword}
              errorText={formState.inputValidities.newPassword}
              onChangeText={textChangeHandler.bind(null, 'newPassword')}
              rightIcon={false}
              editable={!isLoading}
              onFocus={onFocusHandler.bind(null, 'newPassword')}
              onBlur={onBlurHandler}
            />
            {showPasswordStrength === 'newPassword' ? <PasswordProgress text={formState.inputValues.newPassword} qualifiedConditions={ getQualifiedConditions}/> : null}
            <BetterInput
              containerStyle={styles.InputContainer}
              placeholder={'Confirm New Password'}
              value={formState.inputValues.confirmPassword}
              maxLength={CODE_LENGTH.max}
              returnKeyType={'done'}
              secureTextEntry={true}
              isError={formState.inputValidities.confirmPassword}
              errorText={formState.inputValidities.confirmPassword}
              onChangeText={textChangeHandler.bind(null, 'confirmPassword')}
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
      </CustomKeyboardAvoidingView>
    </View>
  )
}
