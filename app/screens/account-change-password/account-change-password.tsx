import React, { useEffect, useState, useReducer } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { Button } from 'react-native-elements'

import { BetterInput, CardView, ScreenHeader, useToaster } from '@components'
import { colors } from '@theme'
import { validate } from '@utils'
import { styles } from './account-change-password.styles'

import { useStores } from '@models'

const BUTTON_ACTIVE_OPACITY = 0.6
const CODE_LENGTH = { min: 8, max: 16 }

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
      minimum: CODE_LENGTH.min,
      maximum: CODE_LENGTH.max,
      message: '^Invalid current password length',
    },
  },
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

/**
 * password validation rules
 */
const PasswordValidationRules = [
  {
    symbol: '8-16',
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
    header: 'Numbers',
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

const FORM_INPUT_UPDATE = 'INPUT_UPDATE'

const formReducer = (state, action) => {
  let updatedValues = { ...state.inputValues }
  let updatedValidities = { ...state.inputValidities }

  if (action.type === FORM_INPUT_UPDATE) {
    updatedValues = {
      ...state.inputValues,
      [action.input]: action.value
    }
    updatedValidities = {
      ...state.inputValidities,
      [action.input]: action.errorMsg
    }
  }
  return {
    inputValues: updatedValues,
    inputValidities: updatedValidities
  }
}

const ScreenID = 'ChangePassword'

export interface AccountChangePasswordProps {}

export const AccountChangePassword: React.FunctionComponent<AccountChangePasswordProps> = observer(() => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  const rootStore = useStores()
  // Pull in navigation via hook
  const navigation = useNavigation()

  /**
   * Will show messages for given key thrown by API call
   * */
  useToaster(ScreenID, rootStore.ChangePasswordStore)

  const { changePassword, isLoading, ispasswordUpdated, setIsPasswordUpdated } = rootStore.ChangePasswordStore
  const { userNickname } = rootStore.AuthDetails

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

  const [passwordState, setPasswordState] = useState(PasswordValidationRules)
  const [buttonState, setButtonState] = useState(false)

  useEffect(() => {
    if (ispasswordUpdated) {
      ispasswordUpdated && navigation.navigate('DrawerMyInfo')
      setIsPasswordUpdated(false)
    }
  }, [ispasswordUpdated])

  useEffect(() => {
    const buttonStatus = []
    const copyList = [...passwordState]
    for (let index = 0; index < copyList.length; index++) {
      copyList[index].flag = !!formState.inputValues.newPassword.match(copyList[index].regexType)
      if (copyList[index].flag) {
        buttonStatus.push(copyList[index].flag)
      }
    }
    setButtonState(buttonStatus.length >= 5)
    setPasswordState(copyList)
  }, [formState.inputValues.newPassword])

  const onSubmit = async () => {
    Keyboard.dismiss()
    let errors = validate(passwordConstraints, { currentPassword: formState.inputValues.currentPassword, newPassword: formState.inputValues.newPassword, confirmPassword: formState.inputValues.confirmPassword })

    if (errors && (errors.currentPassword || errors.newPassword || errors.confirmPassword)) {
      for (const error in errors) {
        dispatch({ type: FORM_INPUT_UPDATE, value: formState.inputValues[error], errorMsg: errors[error][0], input: error })
      }
      return
    }

    errors = validate(passwordEqualityConstraints, { password: formState.inputValues.newPassword, confirmPassword: formState.inputValues.confirmPassword })
    if (errors && errors.confirmPassword) {
      dispatch({ type: FORM_INPUT_UPDATE, value: formState.inputValues['confirmPassword'], errorMsg: errors.confirmPassword[0], input: 'confirmPassword' })
      return
    }

    const payload = {
      'password': formState.inputValues.newPassword,
      'auth_token': formState.inputValues.currentPassword,
      'uuid': userNickname,
    }
    await changePassword(ScreenID, payload)
  }

  const textChangeHandler = (inputIdentifier, text) => {
    dispatch({ type: FORM_INPUT_UPDATE, value: text, input: inputIdentifier, errorMsg: '' })
  }

  return (
    <>
      <ScreenHeader title={'Change Password'} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        style={styles.KeyboardView}
      >
        <ScrollView contentContainerStyle={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>
          <CardView style={styles.Form}>
            <View style={styles.mv14}>
              <BetterInput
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
            </View>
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
              editable={!isLoading}
            />
            <View style={styles.mv14}>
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
                editable={!isLoading}
              />
            </View>
            <View style={styles.ContainerPasswordStrengh}>
              {passwordState.map(item => {
                return (
                  <View key={item.header}>
                    <Text
                      style={[
                        styles.ContentPasswordHeader,
                        { color: item.flag ? colors.palette.blue04 : colors.palette.greyA2 },
                      ]}
                    >
                      {item.symbol}
                    </Text>
                    <Text
                      style={[
                        styles.ContentPasswordSymbol,
                        { color: item.flag ? colors.palette.blue04 : colors.palette.greyA2 },
                      ]}
                    >
                      {item.header}
                    </Text>
                  </View>
                )
              })}
            </View>
            <View style={styles.ChangeButtonContainer}>
              <Button
                title="CHANGE PASSWORD"
                type="solid"
                raised={true}
                disabled={isLoading}
                buttonStyle={[styles.ChangeButton, { backgroundColor: buttonState ? colors.palette.blue04 : colors.palette.greyBF }]}
                titleStyle={styles.ChangeButtonText}
                onPress={onSubmit}
                loading={isLoading}
                containerStyle={styles.ButtonRadius}
              />
            </View>
          </CardView>
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  )
})
