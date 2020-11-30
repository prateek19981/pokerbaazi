import React, { useEffect, useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { BetterInput, CardView, ScreenHeader } from '../../components'
import { styles } from './account-change-password.styles'
import { colors, fonts } from '@theme'
import { validate } from '@utils'

export interface AccountChangePasswordProps {}

const BUTTON_ACTIVE_OPACITY = 0.6
const CODE_LENGTH = { min: 10, max: 10 }

/**
 * regex expression for checking the password:
 * Minimum eight in length .{8,}
 */
const MAX_CHAR_LENGTH_REGEX = /.{8,}/

/**
 * regex expression for checking the password:
 * At least one lower case English letter,
 */
const AT_LEAST_ONE_LOWERCASE_REGEX = /[a-z]/

/**
 * regex expression for checking the password:
 * At least one digit,
 */
const AT_LEAST_ONE_NUMBER_REGEX = /[0-9]/

/**
 * regex expression for checking the password:
 * At least one special character,
 */
const AT_LEAST_ONE_SYMBOL_REGEX = /[!@#$%^&*]/

/**
 * regex expression for checking the password:
 * At least one upper case English letter,
 */
const AT_LEAST_ONE_UPPERCASE_REGEX = /[A-Z]/

const passwordConstraints = {
  currentPassword: {
    presence: true,
    length: {
      minimum: 8,
      message: '^Invalid current password length',
    },
  },
  newPassword: {
    presence: true,
    length: {
      minimum: 8,
      message: '^Invalid new password length',
    },
  },
  confirmPassword: {
    presence: true,
    length: {
      minimum: 8,
      message: '^Invalid confirm password length',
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

export const AccountChangePassword: React.FunctionComponent<AccountChangePasswordProps> = () => {
  const navigation = useNavigation()

  /**
   * password validation rules
   */
  const PasswordValidationRules = [
    {
      symbol: '8+',
      header: 'Characters',
      regexType: MAX_CHAR_LENGTH_REGEX,
      flag: false,
    },
    {
      symbol: 'A',
      header: 'Uppercase',
      regexType: AT_LEAST_ONE_UPPERCASE_REGEX,
      flag: false,
    },
    {
      symbol: 'a',
      header: 'Lowercase',
      regexType: AT_LEAST_ONE_LOWERCASE_REGEX,
      flag: false,
    },
    {
      symbol: '0-9',
      header: 'Number',
      regexType: AT_LEAST_ONE_NUMBER_REGEX,
      flag: false,
    },
    {
      symbol: '!*#',
      header: 'Special',
      regexType: AT_LEAST_ONE_SYMBOL_REGEX,
      flag: false,
    },
  ]

  const [passwordState, setPasswordState] = useState(PasswordValidationRules)
  const [passwordStrength, setPasswordStrength] = useState(false)
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errorMsgForCurrentPassword, setErrorMsgForCurrentPassword] = useState('')
  const [errorMsgForNewPassword, setErrorMsgForNewPassword] = useState('')
  const [errorMsgForConfirmPassword, setErrorMsgForConfirmPassword] = useState('')

  const onSubmit = async () => {
    Keyboard.dismiss()
    let error = validate(passwordConstraints, { currentPassword, newPassword, confirmPassword })
    if (error && (error.currentPassword || error.newPassword || error.confirmPassword)) {
      error.currentPassword && setErrorMsgForCurrentPassword(error.currentPassword[0])
      error.newPassword && setErrorMsgForNewPassword(error.newPassword[0])
      error.confirmPassword && setErrorMsgForConfirmPassword(error.confirmPassword[0])
      setPasswordStrength(false)
    } else {
      error = validate(passwordEqualityConstraints, { password: newPassword, confirmPassword: confirmPassword })
      if (error && error.confirmPassword) {
        error.confirmPassword && setErrorMsgForConfirmPassword(error.confirmPassword[0])
        setPasswordStrength(false)
      } else {
        // Call to API
        passwordState.forEach(val => {
          if (val.flag) {
            setPasswordStrength(false)
          } else {
            setPasswordStrength(true)
          }
        })
      }
    }
  }

  const handleCurrentPasswordChange = text => {
    setCurrentPassword(text)
    setErrorMsgForCurrentPassword('')
  }

  const handleNewPasswordChange = text => {
    setNewPassword(text)
    setErrorMsgForNewPassword('')
    setErrorMsgForConfirmPassword('')
  }

  const handleConfirmPasswordChange = text => {
    setConfirmPassword(text)
    setErrorMsgForConfirmPassword('')
  }

  useEffect(() => {
    const copyList = [...passwordState]
    for (let index = 0; index < copyList.length; index++) {
      copyList[index].flag = !!newPassword.match(copyList[index].regexType)
    }
    setPasswordState(copyList)
  }, [newPassword])

  return (
    <>
      <ScreenHeader title={'Change Password'} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        // keyboardVerticalOffset={64}
        style={styles.KeyboardView}
      >
        <ScrollView contentContainerStyle={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>
          <CardView style={styles.Form}>
            <View style={styles.mv14}>
              <BetterInput
                placeholder={'Current Password'}
                value={currentPassword}
                maxLength={CODE_LENGTH.max}
                returnKeyType={'next'}
                secureTextEntry={true}
                isError={errorMsgForCurrentPassword}
                errorText={errorMsgForCurrentPassword}
                onChangeText={handleCurrentPasswordChange}
                onSubmitEditing={() => {}}
                rightIcon={false}
              />
            </View>
            <BetterInput
              placeholder={'New Password'}
              keyboardType={'email-address'}
              value={newPassword}
              returnKeyType={'next'}
              secureTextEntry={true}
              isError={errorMsgForNewPassword}
              errorText={errorMsgForNewPassword}
              onChangeText={handleNewPasswordChange}
              onSubmitEditing={() => {}}
              rightIcon={false}
            />
            {passwordStrength ? (
              <Text style={styles.PasswordStrength}>Password must quailfy the criteria specified.</Text>
            ) : null}
            <View style={styles.mv14}>
              <BetterInput
                placeholder={'Confirm New Password'}
                value={confirmPassword}
                returnKeyType={'done'}
                secureTextEntry={true}
                isError={errorMsgForConfirmPassword}
                errorText={errorMsgForConfirmPassword}
                onChangeText={handleConfirmPasswordChange}
                onSubmitEditing={() => {}}
                rightIcon={false}
              />
            </View>
            <View style={styles.ContainerPasswordStrenght}>
              {passwordState.map(item => {
                return (
                  <View key={item.header}>
                    <Text
                      style={[
                        styles.ContentPasswordHeader,
                        { color: item.flag ? colors.palette.cyan0F : colors.palette.greyA2 },
                      ]}
                    >
                      {item.symbol}
                    </Text>
                    <Text
                      style={[
                        styles.ContentPasswordSymbol,
                        { color: item.flag ? colors.palette.cyan0F : colors.palette.greyA2 },
                      ]}
                    >
                      {item.header}
                    </Text>
                  </View>
                )
              })}
            </View>
            <TouchableOpacity
              activeOpacity={BUTTON_ACTIVE_OPACITY}
              style={styles.RegistrationButton}
              onPress={onSubmit}
            >
              <Text style={styles.RegisterButtonText}>CHANGE PASSWORD</Text>
            </TouchableOpacity>
          </CardView>
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  )
}
