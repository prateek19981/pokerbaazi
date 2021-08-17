import React, { useReducer, useState } from 'react'
import { Keyboard, Text, View, KeyboardAvoidingView, TouchableOpacity } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { styles } from './store-reward-address-detail-screen.styles'
import { colors, Icon } from '@theme'
import { BetterInput, Button, CardView, CheckBox, CustomPicker, PickerText, ScreenHeader } from '@components'
import { ScrollView, validate, Device } from '@utils'
import { useStores } from '@models'
import { config } from '@config'

interface StoreRewardAddressDetailScreenProps {
  route?: {
    params?: {
      headerText: '',
      buttonText: '',
      addressObj: {
        fullName: '',
        mobile: '',
        addressLine1: '',
        addressLine2: '',
        city: '',
        pinCode: '',
        state: '',
        isDefault: '',
        addressLabel: '',
        addressId: ''
      }
    }
  }
}

const REQUIRED_MESSAGE = 'Field is Required'
const CODE_LENGTH = { min: 2, max: 50 }
const DEFAULT_OPTION = { label: 'State', value: 0 }

const addressConstraints = {
  fullName: {
    length: {
      minimum: CODE_LENGTH.min,
      maximum: CODE_LENGTH.max,
      message: '^Full name should be between 5 to 250 characters.\n',
    },
    format: {
      pattern: "^[a-zA-Z0-9\\s,./\\'-]*$",
      message: "^Only alphabets and spaces are allowed in full name."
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
      message: '^Check mobile number.',
    },
    format: {
      pattern: "^\\d*$",
      message: "^Check mobile number."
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
      message: '^Address line 1 should be between 5 to 250 characters.\n',
    },
    format: {
      pattern: "^[a-zA-Z0-9\\s,./\\'-]*$",
      message: "^Only alphabets, numbers, and spaces are allowed Address line 1.\n"
    },
    presence: {
      allowEmpty: false,
      message: REQUIRED_MESSAGE,
    },
  },
  address2: {
    length: {
      maximum: CODE_LENGTH.max,
      message: '^Address line 2 should be between 5 to 250 characters.\n',
    },
    format: {
      pattern: "^[a-zA-Z0-9\\s,./\\'-]*$",
      message: "^Only alphabets, numbers, and spaces are allowed Address line 2."
    }
  },
  city: {
    length: {
      minimum: 2,
      maximum: CODE_LENGTH.max,
      message: '^City should be between 2 to 100 characters',
    },
    format: {
      pattern: "^[a-zA-Z\\s]+$",
      message: "^Only alphabets and spaces are allowed in city.\n"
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
      message: '^Check pin code.',
    },
    format: {
      pattern: "^\\d+$",
      message: "^Check pin code."
    }
  },
  state: {
    presence: {
      allowEmpty: false,
      message: '^Check state.',
    },
  },
  addressDefault: {
    presence: {
      allowEmpty: true
    },
  },
  addressType: {
    length: {
      minimum: 1,
      message: '^Select address label',
    },
  },
}

const screenId = 'StoreRewardAddressDetail'

const FORM_INPUT_UPDATE = 'INPUT_UPDATE'

const formReducer = (state, action) => {
  if (action.type === FORM_INPUT_UPDATE) {
    const updatedValues = {
      ...state.inputValues,
      [action.input]: action.value,
    }
    const updatedValidations = {
      ...state.inputValidations,
      [action.input]: action.errorMsg,
    }
    return {
      ...state,
      inputValues: updatedValues,
      inputValidations: updatedValidations,
    }
  }
}

export const StoreRewardAddressDetailScreen: React.FunctionComponent<StoreRewardAddressDetailScreenProps> = observer((props) => {

  const rootStore = useStores()
  const navigation = useNavigation()

  const { rewardStoreStates, fetchRewardsAddressList, postRewardAddressAdd, postRewardAddressUpdate } = rootStore.MyRewardStore
  const [addressLoading, setAddressLoading] = useState(false)

  const addressTags = [{ title: 'HOME', name: 'home' }, { title: 'WORK', name: 'work' }, { title: 'OTHER', name: 'other' }]
  const {
    headerText = 'Add New Address', buttonText = 'ADD NEW ADDRESS', addressObj = {
      fullName: '',
      mobile: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      pinCode: '',
      state: '',
      isDefault: '',
      addressLabel: '',
      addressId: ''
    }
  } = props.route?.params

  const stateOptionList = rewardStoreStates
  const [show, setShow] = useState(false)
  const [selectedPickerValue, setSelectedPickerValue] = useState(stateOptionList[0]?.value)

  const getStateValue = (stateLabel) => {
    return stateLabel ? rewardStoreStates.filter(item => item.label === stateLabel)[0].value : ''
  }

  const [formState, dispatch] = useReducer(formReducer, {
    inputValues: {
      fullName: addressObj.fullName || '',
      mobileNo: addressObj.mobile || '',
      address1: addressObj.addressLine1 || '',
      address2: addressObj.addressLine2 || '',
      city: addressObj.city || '',
      pinCode: addressObj.pinCode || '',
      state: getStateValue(addressObj.state) || '',
      addressDefault: !!addressObj.isDefault || false,
      addressType: addressObj.addressLabel || ''
    },
    inputValidations: {
      fullName: '',
      mobileNo: '',
      address1: '',
      address2: '',
      city: '',
      pinCode: '',
      state: '',
      addressDefault: '',
      addressType: ''
    },
  })

  const pickerText = stateOptionList.filter(({ value }) => value === formState.inputValues.state)[0]?.label || DEFAULT_OPTION.label

  const onSubmit = async () => {

    Keyboard.dismiss()
    const errors = validate(addressConstraints, { fullName: formState.inputValues.fullName, mobileNo: formState.inputValues.mobileNo, address1: formState.inputValues.address1, address2: formState.inputValues.address2, city: formState.inputValues.city, pinCode: formState.inputValues.pinCode, state: formState.inputValues.state, addressType: formState.inputValues.addressType })
    if (errors && (errors.fullName || errors.mobileNo || errors.address1 || errors.address2 || errors.city || errors.pinCode || errors.state)) {
      for (const error in errors) {
        dispatch({ type: FORM_INPUT_UPDATE, value: formState.inputValues[error], errorMsg: errors[error][0], input: error })
      }
      return
    }

    const addressPayload = {
      'full_name': formState.inputValues.fullName,
      'mobile_number': formState.inputValues.mobileNo,
      'address_line_1': formState.inputValues.address1,
      'city': formState.inputValues.city,
      'state': formState.inputValues.state,
      'pin_code': formState.inputValues.pinCode,
      'mark_as_default': !!formState.inputValues.addressDefault,
      'address_label': formState.inputValues.addressType
    }

    if (formState.inputValues.address2) addressPayload['address_line_2'] = formState.inputValues.address2

    setAddressLoading(true)

    const callBack = async () => {
      await fetchRewardsAddressList(screenId)
      navigation.goBack()
    }

    if (headerText === 'Add New Address') {
      await postRewardAddressAdd(screenId, addressPayload, callBack)
    } else {
      addressPayload['address_id'] = addressObj.addressId
      await postRewardAddressUpdate(screenId, addressPayload, callBack)
    }
    setAddressLoading(false)
  }

  // Need to use this once validation changed at back-end
  // else if (inputIdentifier === 'address1' || inputIdentifier === 'address2') {
  //   if (!/[^a-zA-Z0-9\s,./'-]/.test(text)) {
  //     dispatch({ type: FORM_INPUT_UPDATE, value: text, input: inputIdentifier, errorMsg: '' })
  //   }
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

  const isFormValid = () => {
    return formState.inputValues.fullName && formState.inputValues.mobileNo && formState.inputValues.address1 &&
      formState.inputValues.city && formState.inputValues.pinCode && formState.inputValues.state && formState.inputValues.addressType
  }

  return (
    <>
      <KeyboardAvoidingView style={styles.Container} behavior={Device.isIOS ? 'padding' : null} key={rootStore.isAppMinimized}>
        <ScreenHeader
          title={headerText}
        />
        <ScrollView keyboardShouldPersistTaps={'handled'}>
          <View style={styles.AddressDetailHeader}><Text style={styles.AddressDetailHeaderText}>ADDRESS DETAIL</Text></View>
          <CardView style={styles.InputTopContainer}>
            <BetterInput
              placeholder={'Full Name'}
              value={formState.inputValues.fullName}
              returnKeyType={'next'}
              containerStyle={styles.InputContainer}
              onChangeText={textChangeHandler.bind(null, 'fullName')}
              isError={formState.inputValidations.fullName}
              errorText={formState.inputValidations.fullName}
              editable={!addressLoading}
              maxLength={50}
              allowSpacedValue={true}
            />
            <BetterInput
              placeholder={'Mobile Number'}
              value={formState.inputValues.mobileNo}
              returnKeyType={'next'}
              containerStyle={styles.InputContainer}
              onChangeText={textChangeHandler.bind(null, 'mobileNo')}
              isError={formState.inputValidations.mobileNo}
              errorText={formState.inputValidations.mobileNo}
              editable={!addressLoading}
              maxLength={10}
            />
            <BetterInput
              placeholder={'Address Line 1'}
              value={formState.inputValues.address1}
              returnKeyType={'next'}
              containerStyle={styles.InputContainer}
              onChangeText={textChangeHandler.bind(null, 'address1')}
              isError={formState.inputValidations.address1}
              errorText={formState.inputValidations.address1}
              editable={!addressLoading}
              maxLength={50}
              allowSpacedValue={true}
            />
            <BetterInput
              placeholder={'Address Line 2'}
              value={formState.inputValues.address2}
              returnKeyType={'next'}
              containerStyle={styles.InputContainer}
              onChangeText={textChangeHandler.bind(null, 'address2')}
              isError={formState.inputValidations.address2}
              errorText={formState.inputValidations.address2}
              editable={!addressLoading}
              maxLength={50}
              allowSpacedValue={true}
            />
            <BetterInput
              placeholder={'City'}
              value={formState.inputValues.city}
              returnKeyType={'next'}
              containerStyle={styles.InputContainer}
              onChangeText={textChangeHandler.bind(null, 'city')}
              isError={formState.inputValidations.city}
              errorText={formState.inputValidations.city}
              onSubmitEditing={() => Keyboard.dismiss()}
              editable={!addressLoading}
              maxLength={30}
              allowSpacedValue={true}
            />
            <BetterInput
              placeholder={'Pincode'}
              value={formState.inputValues.pinCode}
              returnKeyType={'next'}
              containerStyle={styles.InputContainer}
              onChangeText={textChangeHandler.bind(null, 'pinCode')}
              isError={formState.inputValidations.pinCode}
              errorText={formState.inputValidations.pinCode}
              onSubmitEditing={() => Keyboard.dismiss()}
              editable={!addressLoading}
              maxLength={6}
            />
            <PickerText
              text={pickerText || DEFAULT_OPTION.label}
              style={{ pickerText: pickerText === DEFAULT_OPTION.label ? styles.PickerPlaceholderDefaultText : styles.PickerPlaceholderText, pickerView: styles.PickerPlaceholderView }}
              onPress={() => setShow(true)}/>
            {formState.inputValidations.state ? (
              <Text style={styles.StateErrorText}>{formState.inputValidations.state}</Text>
            ) : null}
            <View style={styles.CheckBoxContainer}>
              <CheckBox
                title={'Make this as my default address'}
                textStyle={styles.CheckBoxTextStyle}
                checkedIcon={<Icon name={'checkbox-checked'} size={22} color={colors.palette.green11} />}
                uncheckedIcon={<Icon name={'checkbox-unchecked'} size={22} color={colors.palette.blackFF} />}
                checkedColor={colors.palette.green11}
                uncheckedColor={colors.palette.blackFF}
                checked={formState.inputValues.addressDefault}
                containerStyle={styles.CheckBoxContainerStyle}
                onPress={() => textChangeHandler('addressDefault', !formState.inputValues.addressDefault)}
              />
            </View>
          </CardView>
          <View style={styles.SavedAddressDetailHeader}><Text style={styles.AddressDetailHeaderText}>SAVE ADDRESS AS</Text></View>
          <CardView style={styles.TagsContainer}>
            <View style={styles.AddressTagView}>{addressTags.map((el) => (
              <TouchableOpacity
                key={el.name}
                style={[styles.AddressTagContainer, { backgroundColor: formState.inputValues.addressType === el.name ? colors.palette.greenF0 : colors.palette.gray9E, borderColor: formState.inputValues.addressType.toLowerCase() === el.name ? colors.palette.green6A : colors.palette.grey9E }]}
                activeOpacity={config.BUTTON_ACTIVE_OPACITY}
                disabled={addressLoading}
                onPress={() => textChangeHandler('addressType', el.name)}
              >
                <Text style={[styles.AddressTag, { color: formState.inputValues.addressType.toLowerCase() === el.name ? colors.palette.green11 : colors.palette.grey9E }]}>{el.title}</Text>
              </TouchableOpacity>
            ))}</View>
            {formState.inputValidations.addressType ? (
              <Text style={styles.AddressTypeErrorText}>{formState.inputValidations.addressType}</Text>
            ) : null}
          </CardView>
        </ScrollView>
        <Button
          title={buttonText}
          type="solid"
          containerStyle={styles.ContinueButtonContainer}
          buttonStyle={[styles.ContinueButton, { backgroundColor: colors.palette.blue04 }]}
          titleStyle={styles.ContinueButtonText}
          onPress={onSubmit}
          loading={addressLoading}
        />
      </KeyboardAvoidingView>
      <CustomPicker
        items={stateOptionList || []}
        done={'Done'}
        prompt={DEFAULT_OPTION.label}
        isVisible={show}
        selectedValue={formState.inputValues.state}
        onValueChange={(value) => {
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
        variableHeight={true}
        text={pickerText}
        pickerStyles={styles.PickerStyle}
      />
    </>
  )
})
