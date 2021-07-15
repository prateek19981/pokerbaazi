import React, { useEffect, useReducer, useState } from 'react'
import { Keyboard, Text, View, KeyboardAvoidingView, TouchableOpacity } from 'react-native'
import { styles } from './store-reward-address-detail-screen.styles'
import { colors, Icon } from '@theme'

import {
  BetterInput,
  Button,
  CardView,
  CheckBox,
  CustomPicker,
  LoadProgress,
  PickerText,
  ScreenHeader,
  CustomSafeAreaView
} from '@components'
import { ScrollView, validate, Device } from '@utils'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/core'

interface StoreRewardAddressDetailScreenProps {
  route?: {
    params?: {
      headerText: '',
      buttonText: ''
    }
  }
}

const REQUIRED_MESSAGE = 'Field is Required'
const CODE_LENGTH = { min: 3, max: 50 }
const DEFAULT_OPTION = { label: 'State', value: 0 }

const addressConstraints = {
  fullName: {
    length: {
      minimum: CODE_LENGTH.min,
      maximum: CODE_LENGTH.max,
      message: '^Invalid fullName',
    },
    format: {
      pattern: "^[a-zA-Z0-9\\s,./\\'-]*$",
      message: "^Invalid address1"
    },
    presence: {
      allowEmpty: false,
      message: REQUIRED_MESSAGE,
    },
  },
  mobileNo: {
    length: {
      minimum: 10,
      maximum: 10,
      message: '^Invalid mobileNo',
    },
    format: {
      pattern: "^\\d*$",
      message: "^Invalid mobileNo"
    },
    presence: {
      allowEmpty: false,
      message: REQUIRED_MESSAGE,
    },
  },
  address1: {
    length: {
      minimum: CODE_LENGTH.min,
      maximum: CODE_LENGTH.max,
      message: '^Invalid address1',
    },
    format: {
      pattern: "^[a-zA-Z0-9\\s,./\\'-]*$",
      message: "^Invalid address1"
    },
    presence: {
      allowEmpty: false,
      message: REQUIRED_MESSAGE,
    },
  },
  address2: {
    length: {
      maximum: CODE_LENGTH.max,
      message: '^Invalid address2',
    },
    format: {
      pattern: "^[a-zA-Z0-9\\s,./\\'-]*$",
      message: "^Invalid address2"
    }
  },
  city: {
    length: {
      minimum: 2,
      maximum: CODE_LENGTH.max,
      message: '^Invalid city',
    },
    format: {
      pattern: "^[a-zA-Z\\s]+$",
      message: "^Invalid city"
    },
    presence: {
      allowEmpty: false,
      message: REQUIRED_MESSAGE,
    },
  },
  pinCode: {
    length: {
      minimum: 6,
      maximum: 6,
      message: '^Invalid pincode',
    },
    format: {
      pattern: "^\\d+$",
      message: "^Invalid pincode"
    }
  },
  state: {
    presence: {
      allowEmpty: false,
      message: '^Invalid state',
    },
  },
}

const ScreenID = 'ADDRESS'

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

export const StoreRewardAddressDetailScreen: React.FunctionComponent<StoreRewardAddressDetailScreenProps> = observer((props) => {

  const rootStore = useStores()

  const navigation = useNavigation()

  const [isStatesLoading, setIsStatesLoading] = useState(true)
  const { isLoading, fetchRewardsStoreAddressModalStates, rewardStoreStates } = rootStore.MyRewardStore
  const [checkboxState, setCheckboxState] = useState(false)
  const [addressType, setAddressType] = useState('')

  const addressTags = [{ title: 'HOME', name: 'home' }, { title: 'WORK', name: 'work' }]

  console.log("RouteParams", props.route?.params)
  const { headerText = 'Add New Address', buttonText = 'ADD NEW ADDRESS' } = props.route?.params

  useEffect(() => {
    (async () => {
      setIsStatesLoading(true)
      await fetchRewardsStoreAddressModalStates(ScreenID)
      setIsStatesLoading(false)
    })()
  }, [])

  const stateOptionList = rewardStoreStates

  const [show, setShow] = useState(false)
  const [selectedPickerValue, setSelectedPickerValue] = useState(stateOptionList[0]?.value)

  const [formState, dispatch] = useReducer(formReducer, {
    inputValues: {
      fullName: '',
      mobileNo: '',
      address1: '',
      address2: '',
      city: '',
      pinCode: '',
      state: ''
    },
    inputValidities: {
      fullName: '',
      mobileNo: '',
      address1: '',
      address2: '',
      city: '',
      pinCode: '',
      state: ''
    },
  })

  const pickerText = stateOptionList.filter(({ label, value }) => value === formState.inputValues.state)[0]?.label || DEFAULT_OPTION.label

  const onSubmit = async () => {

    Keyboard.dismiss()
    const errors = validate(addressConstraints, { fullName: formState.inputValues.fullName, mobileNo: formState.inputValues.mobileNo, address1: formState.inputValues.address1, address2: formState.inputValues.address2, city: formState.inputValues.city, pinCode: formState.inputValues.pinCode, state: formState.inputValues.state })
    if (errors && (errors.fullName || errors.mobileNo || errors.address1 || errors.address2 || errors.city || errors.pinCode || errors.state)) {
      for (const error in errors) {
        dispatch({ type: FORM_INPUT_UPDATE, value: formState.inputValues[error], errorMsg: errors[error][0], input: error })
      }
      return
    }

    navigation.goBack()

    const addressPayload = {
      'fullName': formState.inputValues.fullName,
      'mobileNo': formState.inputValues.mobileNo,
      'address_line_1': formState.inputValues.address1,
      'address_line_2': formState.inputValues.address2,
      'city': formState.inputValues.city,
      'pin': formState.inputValues.pinCode,
      'state': formState.inputValues.state
    }
  }

  const textChangeHandler = (inputIdentifier, text) => {
    if (inputIdentifier === 'mobileNo' || inputIdentifier === 'pinCode') {
      if (/^\d*$/.test(text)) {
        dispatch({ type: FORM_INPUT_UPDATE, value: text, input: inputIdentifier, errorMsg: '' })
      }
    } else if (inputIdentifier === 'fullName') {
      if (!/[^a-z\s]/gi.test(text)) {
        dispatch({ type: FORM_INPUT_UPDATE, value: text, input: inputIdentifier, errorMsg: '' })
      }
    } else {
      if (!/[^a-z0-9\s]/gi.test(text)) {
        dispatch({ type: FORM_INPUT_UPDATE, value: text, input: inputIdentifier, errorMsg: '' })
      }
    }
  }

  const checkBoxHandler = () => {
    setCheckboxState(prevState => !prevState)
  }

  const isFormValid = () => {
    return formState.inputValues.fullName && formState.inputValues.mobileNo && formState.inputValues.address1 &&
      formState.inputValues.city && formState.inputValues.pinCode && formState.inputValues.state && addressType
  }

  return (
    <>
      <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
        <KeyboardAvoidingView style={styles.ScreenContainer} behavior={Device.isIOS ? 'padding' : null} key={rootStore.isAppMinimized}>
          <ScreenHeader
            title={headerText}
          />
          {isStatesLoading ? <LoadProgress visible={true}/> : (
            <ScrollView keyboardShouldPersistTaps={'handled'} style={styles.Container}>
              <View style={styles.AddressDetailHeader}><Text style={styles.AddressDetailHeaderText}>ADDRESS DETAIL</Text></View>
              <CardView style={styles.InputContainer}>
                <BetterInput
                  placeholder={'Full Name'}
                  value={formState.inputValues.fullName}
                  returnKeyType={'next'}
                  containerStyle={styles.LoginPosition}
                  onChangeText={textChangeHandler.bind(null, 'fullName')}
                  isError={formState.inputValidities.fullName}
                  errorText={formState.inputValidities.fullName}
                  editable={!isLoading}
                  maxLength={50}
                  allowSpacedValue={true}
                />

                <BetterInput
                  placeholder={'Mobile Number'}
                  value={formState.inputValues.mobileNo}
                  returnKeyType={'next'}
                  containerStyle={styles.LoginPosition}
                  onChangeText={textChangeHandler.bind(null, 'mobileNo')}
                  isError={formState.inputValidities.mobileNo}
                  errorText={formState.inputValidities.mobileNo}
                  editable={!isLoading}
                  maxLength={10}
                />

                <BetterInput
                  placeholder={'Address Line 1'}
                  value={formState.inputValues.address1}
                  returnKeyType={'next'}
                  containerStyle={styles.LoginPosition}
                  onChangeText={textChangeHandler.bind(null, 'address1')}
                  isError={formState.inputValidities.address1}
                  errorText={formState.inputValidities.address1}
                  editable={!isLoading}
                  maxLength={50}
                  allowSpacedValue={true}
                />

                <BetterInput
                  placeholder={'Address Line 2'}
                  value={formState.inputValues.address2}
                  returnKeyType={'next'}
                  containerStyle={styles.LoginPosition}
                  onChangeText={textChangeHandler.bind(null, 'address2')}
                  isError={formState.inputValidities.address2}
                  errorText={formState.inputValidities.address2}
                  editable={!isLoading}
                  maxLength={50}
                  allowSpacedValue={true}
                />

                <BetterInput
                  placeholder={'City'}
                  value={formState.inputValues.city}
                  returnKeyType={'next'}
                  containerStyle={styles.LoginPosition}
                  onChangeText={textChangeHandler.bind(null, 'city')}
                  isError={formState.inputValidities.city}
                  errorText={formState.inputValidities.city}
                  onSubmitEditing={() => Keyboard.dismiss()}
                  editable={!isLoading}
                  maxLength={30}
                  allowSpacedValue={true}
                />

                <BetterInput
                  placeholder={'Pincode'}
                  value={formState.inputValues.pinCode}
                  returnKeyType={'next'}
                  containerStyle={styles.LoginPosition}
                  onChangeText={textChangeHandler.bind(null, 'pinCode')}
                  isError={formState.inputValidities.pinCode}
                  errorText={formState.inputValidities.pinCode}
                  onSubmitEditing={() => Keyboard.dismiss()}
                  editable={!isLoading}
                  maxLength={6}
                />

                <PickerText
                  text={pickerText || DEFAULT_OPTION.label}
                  style={{ pickerText: pickerText === DEFAULT_OPTION.label ? styles.PickerPlaceholderDefaultText : styles.PickerPlaceholderText, pickerView: styles.PickerPlaceholderView }}
                  onPress={() => setShow(true)}/>
                {formState.inputValidities.state ? (
                  <Text style={styles.StateErrorText}>{formState.inputValidities.state}</Text>
                ) : null}
                <CheckBox
                  title={'Make this as my default address'}
                  textStyle={styles.CheckBoxTextStyle}
                  checkedIcon={<Icon name={'checkbox-checked'} size={22} color={colors.palette.green11} />}
                  uncheckedIcon={<Icon name={'checkbox-unchecked'} size={22} color={colors.palette.blackFF} />}
                  checkedColor={colors.palette.green11}
                  uncheckedColor={colors.palette.blackFF}
                  checked={checkboxState}
                  containerStyle={styles.CheckBoxContainerStyle}
                  onPress={checkBoxHandler}
                />
              </CardView>
              <View style={styles.SavedAddressDetailHeader}><Text style={styles.AddressDetailHeaderText}>SAVE ADDRESS AS</Text></View>
              <CardView style={styles.TagsContainer}>
                {addressTags.map((el) => (
                  <TouchableOpacity key={el.name} style={[styles.AddressTagContainer, { backgroundColor: addressType === el.name ? colors.palette.greenF0 : colors.palette.gray9E, borderColor: addressType === el.name ? colors.palette.green6A : colors.palette.grey9E }]} activeOpacity={0.6} onPress={() => setAddressType(el.name)}>
                    <Text style={[styles.AddressTag, { color: addressType === el.name ? colors.palette.green11 : colors.palette.grey9E }]}>{el.title}</Text>
                  </TouchableOpacity>
                ))}
              </CardView>
            </ScrollView>)}
          <Button
            title={buttonText}
            type="solid"
            containerStyle={styles.ContinueButtonContainer}
            buttonStyle={[styles.ContinueButton, { backgroundColor: isFormValid() ? colors.palette.blue04 : colors.palette.grayB7 }]}
            titleStyle={styles.ContinueButtonText}
            onPress={onSubmit}
          />
        </KeyboardAvoidingView>
      </CustomSafeAreaView>
      <>
        <CustomPicker
          items={stateOptionList || []}
          done={'Done'}
          prompt={DEFAULT_OPTION.label}
          isVisible={show}
          selectedValue={formState.inputValues.state}
          onValueChange={(value, itemIndex) => {
            textChangeHandler('state', value)
            setSelectedPickerValue(value)
            Device.isAndroid && setShow(false)
          }}
          onBackdropPress={() => setShow(false)}
          showPickerText={true}
          onPress={() => {
            textChangeHandler('state', selectedPickerValue)
            setShow(false)
          }}
          text={pickerText}
        />
      </>
    </>
  )
})
