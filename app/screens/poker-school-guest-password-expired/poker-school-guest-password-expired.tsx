import React, { useReducer, useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native'

import { BetterInput, ScreenHeader, Button, CustomImage, CustomText } from '@components'
import { colors } from '@theme'
import { images, validate } from '@utils'

import { PasswordProgress } from './components/password-progress'
import { useUpdateExpiredPassword } from '../guest-screens/guest-password-expired/guest-password-expired-hook'

import { styles } from './poker-school-guest-password-expired.styles'

const CODE_LENGTH = { min: 1, max: 16 }
const REQUIRED_MESSAGE = 'Field is required'
const PASSWORD_DO_NOT_MATCH = 'Password do not match'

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

export interface PokerSchoolGuestPasswordExpiredProps {
  route: {
    params?: {
      userKey: string;
      keyType: string;
    }
  }
}

export const PokerSchoolGuestPasswordExpired: React.FunctionComponent<PokerSchoolGuestPasswordExpiredProps> = ({ route }) => {

  const { submitDetails, isLoading } = useUpdateExpiredPassword()
  const { userKey, keyType } = route.params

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
      dispatch({ type: FORM_INPUT_UPDATE, value: formState.inputValues.newPassword, errorMsg: 'New and old password cannot be same', input: 'newPassword' })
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

    submitDetails(userKey, keyType, formState.inputValues.currentPassword, formState.inputValues.newPassword)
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

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Password expired'} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        style={styles.KeyboardContainer}
      >
        <ScrollView contentContainerStyle={styles.ScrollContainer} keyboardShouldPersistTaps={'handled'}>
          <View style={styles.ScreenContainer}>
            <View style={styles.PokerSchoolLogoTextContainer}>
              <CustomImage style={styles.PokerSchoolLogo} source={images['poker_school_logo']} />
              <View style={styles.PokerSchoolTextContainer}>
                <CustomText style={styles.PokerSchoolText}>Poker School:</CustomText>
                <CustomText style={styles.PokerSchoolSubText}>Learn the game on the go!</CustomText>
              </View>
            </View>
            <CustomText style={styles.WelcomeText}>Your password is expired. Please reset below</CustomText>
            <View style={styles.Form}>
              <BetterInput
                containerStyle={styles.MT30}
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
                containerStyle={styles.MT30}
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
                containerStyle={styles.MT30}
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
                  title='SAVE PASSWORD'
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
            </View>
          </View>
          <CustomImage resizeMode={'contain'}
            style={styles.TopLeftBGImage}
            source={images['poker_school_heart_image']} />
          <CustomImage resizeMode={'contain'}
            style={styles.BottomRightBGImage}
            source={images['poker_school_coin_card']} />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  )
}
