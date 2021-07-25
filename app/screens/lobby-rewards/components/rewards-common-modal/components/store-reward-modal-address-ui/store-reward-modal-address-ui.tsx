import React, { useEffect, useReducer, useState } from 'react'
import { Keyboard, Text, TouchableOpacity, View, ImageBackground } from 'react-native'
import { styles } from './store-reward-modal-address-ui.styles'
import { colors, Icon } from '@theme'
import { BetterInput, Button, CardView, CustomImage, CustomPicker, LoadProgress, PickerText } from '@components'
import { images, validate, ScrollView, Device } from '@utils'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

interface StoreRewardModalAddressUIProps {
  buttons?: any
  crossIconHandler: (val) => void
  modalData?: any
}

const REQUIRED_MESSAGE = 'Field is Required'
const CODE_LENGTH = { min: 3, max: 50 }
const DEFAULT_OPTION = { label: 'State', value: 0 }

const addressConstraints = {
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
  pincode: {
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

const screenId = 'ADDRESS'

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

export const StoreRewardModalAddressUI: React.FunctionComponent<StoreRewardModalAddressUIProps> = observer((props) => {

  const { modalData, crossIconHandler } = props
  const buttons = props.buttons || []
  const rootStore = useStores()

  const [isStatesLoading, setIsStatesLoading] = useState(true)
  const { isLoading, fetchRewardsStoreAddressModalStates, rewardStoreStates } = rootStore.MyRewardStore

  useEffect(() => {
    (async () => {
      setIsStatesLoading(true)
      await fetchRewardsStoreAddressModalStates(screenId)
      setIsStatesLoading(false)
    })()
  }, [])

  const stateOptionList = rewardStoreStates

  const [show, setShow] = useState(false)
  const [selectedPickerValue, setSelectedPickerValue] = useState(stateOptionList[0]?.value)

  const closeModal = () => {
    crossIconHandler(false)
  }

  const [formState, dispatch] = useReducer(formReducer, {
    inputValues: {
      address1: '',
      address2: '',
      city: '',
      pincode: '',
      state: ''
    },
    inputValidities: {
      address1: '',
      address2: '',
      city: '',
      pincode: '',
      state: ''
    },
  })

  const items = stateOptionList.map(({ label, value }, index) => ({ label, value }))
  const pickerText = items.filter(({ label, value }) => value === formState.inputValues.state)[0]?.label || DEFAULT_OPTION.label

  const onConfirm = async (action = (val?) => {}, actionText) => {
    if (actionText === 'CANCEL')
    {
      action()
      return
    }

    Keyboard.dismiss()
    const errors = validate(addressConstraints, { address1: formState.inputValues.address1, address2: formState.inputValues.address2, city: formState.inputValues.city, pincode: formState.inputValues.pincode, state: formState.inputValues.state })

    if (errors && (errors.address1 || errors.address2 || errors.city || errors.pincode || errors.state)) {
      for (const error in errors) {
        dispatch({ type: FORM_INPUT_UPDATE, value: formState.inputValues[error], errorMsg: errors[error][0], input: error })
      }
      return
    }
    const addressPayload = {
      'address_line_1': formState.inputValues.address1,
      'address_line_2': formState.inputValues.address2,
      'city': formState.inputValues.city,
      'pin': formState.inputValues.pincode,
      'state': formState.inputValues.state
    }
    action(addressPayload)
  }

  const textChangeHandler = (inputIdentifier, text) => {
    if (inputIdentifier !== 'pincode') {
      dispatch({ type: FORM_INPUT_UPDATE, value: text, input: inputIdentifier, errorMsg: '' })
    } else {
      if (!/[^a-z0-9]/gi.test(text)) {
        dispatch({ type: FORM_INPUT_UPDATE, value: text, input: inputIdentifier, errorMsg: '' })
      }
    }
  }

  return (
    <TouchableOpacity activeOpacity={1} style={styles.Container} onPress={Keyboard.dismiss}>
      {isStatesLoading ? <LoadProgress visible={true}/> : <><CardView style={styles.ProductContainer}>
        <ImageBackground resizeMode={'stretch'}
          source={{ uri: modalData.backgroundImage3x }}
          style={styles.BackgroundImage}>
          <View style={styles.CrossIconContainer}>
            <TouchableOpacity activeOpacity={0.6} onPress={closeModal}>
              <Icon name={'header-cross'} size={30} color={colors.palette.greyC9} />
            </TouchableOpacity>
          </View>
          <View style={styles.RewardsDetailsContainer}>
            <View style={styles.ProductImageContainer}>
              <CustomImage resizeMode={'contain'} source={{ uri: modalData.image3x }} style={styles.ProductImage} />
            </View>
            <Text style={[styles.ProductText1, { color: modalData.titleTextColor }]}>{modalData.title}</Text>
            <Text style={[styles.ProductText2, { color: modalData.subTitleTextColor }]}>{modalData.subTitle}</Text>
          </View>
          <View style={styles.RewardsPointsContainer}>
            <View style={[styles.RewardsPointsButton, { backgroundColor: modalData.diamondBtnBgColor }]}>
              <CustomImage source={images['image_diamond_reward_icon']} style={styles.RewardDiamondIcon} />
              <Text style={[styles.ProductPointsText, { color: modalData.diamondBtnTextColor }]}>{modalData.diamondsRequired}</Text>
            </View>
          </View>
        </ImageBackground>
      </CardView>
      <Text style={styles.ConfirmAddressText}>Confirm Shipping Address</Text>
      <View style={styles.InfoContainer}>
        <ScrollView style={styles.InputContainer} keyboardShouldPersistTaps={'handled'}>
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
            value={formState.inputValues.pincode}
            returnKeyType={'next'}
            containerStyle={styles.LoginPosition}
            onChangeText={textChangeHandler.bind(null, 'pincode')}
            isError={formState.inputValidities.pincode}
            errorText={formState.inputValidities.pincode}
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
        </ScrollView>
        <View style={styles.ButtonWrraper}>
          {buttons.map(({ actionText, action, style }, index) => {
            const { button, text } = style || {}
            return (
              <View key={actionText} style={styles.VerificationButtonContainer}>
                <Button
                  title={actionText}
                  type="solid"
                  disabled={actionText === 'PLACE ORDER' && isLoading}
                  buttonStyle={[styles.ButtonContainer, button]}
                  titleStyle={[styles.ButtonText, text]}
                  onPress={() => onConfirm(action, actionText)}
                  loading={actionText === 'PLACE ORDER' && isLoading}
                />
              </View>
            )
          })}
        </View>
      </View>
      <CustomPicker
        items={items || []}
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
      /></>}
    </TouchableOpacity>
  )
})
