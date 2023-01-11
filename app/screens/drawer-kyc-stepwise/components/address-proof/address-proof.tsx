import React, { useEffect, useReducer, useRef, useState } from 'react'
import { Animated, Easing, Keyboard, Platform, ScrollView, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { BetterInput, CardView, CustomPicker, LoadProgress, PickerText, RNDateTimePickerModal, CustomImage, CustomTouchableOpacity, CustomButton, CustomText } from '@components'
import { useStores } from '@models'
import { Device, validate, images, formatDate, DATE_FORMAT, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { config } from '@config'
import { Icon, useTheme } from '@theme'

import {
  AddressButtonAndErrorText,
  addressDefaultForm,
  addressValidationConstraints,
  BonusReleaseDocType,
  formErrors,
  formReducer,
  KycDocStatus,
  KycScreenComponentKey,
  uploadDocConstraints,
} from '../../kyc-constants'
import { SuccessInfo } from '../success-info/success-info'
import { KycFooter } from '../kyc-footer/kyc-footer'
import { ImagePicker } from '../image-picker/image-picker'

import { makeStyles } from './address-proof.styles'

interface AddressProofProps {
  isSelectedKycType?: boolean
  releaseDocument?: string
}

const DEFAULT_OPTION = { label: 'Select', value: '' }
const DEFAULT_STATE_OPTION = { label: 'Select state', value: '' }
const screenId = 'KycAddressProof'

export const AddressProof: React.FunctionComponent<AddressProofProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { isSelectedKycType = false, releaseDocument = '' } = props || {}
  const navigation = useNavigation()
  const store = useStores()

  const { kycRemainingSteps, kycInfo, addressProof, personalInformation, states } = store.UserStore
  const { userNickname } = store.AuthStore

  const { documentStatus, documentComment, documentSubType } = kycInfo[KycScreenComponentKey.ADDRESS]
  const replacedName = userNickname.replace(/[^a-z0-9]/gi, '_')
  const { activeMethod = "", addressDocuments } = kycRemainingSteps

  const [backImage, setBackImage] = useState({ uri: '', size: 0 })
  const [frontImage, setFrontImage] = useState({ uri: '', size: 0 })
  const [show, setShow] = useState(false)
  const [showState, setShowState] = useState(false)
  const [selectedIndexPicker, setSelectedIndexPicker] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [isHoverLoading, setIsHoverLoading] = useState(false)
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false)
  const animatedValue = useRef(new Animated.Value(0)).current
  const isDobRequired = useRef(new Animated.Value(0)).current

  const [formState, dispatch] = useReducer(formReducer, addressDefaultForm)

  const isAadhaarSelected = formState.inputValues.documentType === 'aadhaar'
  const isDlSelected = formState.inputValues.documentType === 'dl'
  const isManualKycMethod = activeMethod !== 'invoid-stepwise'
  const { buttonText, errorText } = AddressButtonAndErrorText(documentStatus)

  useEffect(() => {
    if (releaseDocument) {
      dispatch({ value: releaseDocument, input: 'documentType', errorMsg: '' })
    }
    if (addressProof?.address?.state) {
      const selectedState = states.filter((state) => (state?.label === addressProof?.address?.state))[0] || {}
      if (selectedState?.value) {
        dispatch({ value: selectedState?.value, input: 'stateName', errorMsg: '' })
      }
    }
  }, [releaseDocument, addressProof?.address?.state, states])

  useEffect(() => {
    trackEventCleverTap(TRACK_EVENTS.KYC_ADDRESS_PROOF_STARTED, store.AuthStore, {
      status: documentStatus
    })
  }, [])

  useEffect(() => {
    const docType = formState.inputValues.documentType
    if (docType && !show) {
      Animated.timing(isDobRequired, {
        toValue: docType === 'dl' ? 1 : 0,
        duration: 175,
        easing: Easing.linear,
        useNativeDriver: false,
      }).start()
      Animated.timing(animatedValue, {
        toValue: docType === 'aadhaar' && !isManualKycMethod ? 0 : 1,
        duration: 175,
        easing: Easing.linear,
        useNativeDriver: false,
      }).start()
    }
  }, [formState.inputValues.documentType, show])

  const onDobChange = (date) => {
    date = formatDate(date, DATE_FORMAT.DD_MM_YYYY_DASH)
    dispatch({ value: date, input: 'dob', errorMsg: '' })
    setDatePickerVisibility(false)
  }

  const hasValidValues = () => {
    let isValid = true
    const dobValidation = {}
    if (formState.inputValues.documentType === 'dl') {
      dobValidation['dob'] = formState.inputValues.dob
    }
    const errors = validate(
      addressValidationConstraints,
      {
        documentType: formState.inputValues.documentType,
        stateName: formState.inputValues.stateName,
        documentNumber: formState.inputValues.documentNumber,
        frontImageName: formState.inputValues.frontImageName,
        backImageName: formState.inputValues.backImageName,
        ...dobValidation
      }
    )

    if (errors && (errors.documentType || errors.documentNumber || errors.frontImageName || errors.backImageName || errors.stateName)) {
      for (const error in errors) {
        dispatch({ value: formState.inputValues[error], errorMsg: errors[error][0], input: error })
      }
      isValid = false
    }
    return isValid
  }

  const isValidImageSize = () => {
    let isValid = true
    if (frontImage.size > uploadDocConstraints.maxSize) {
      dispatch({ value: formState.inputValues['frontImageName'], errorMsg: formErrors.biggerSizeImage, input: 'frontImageName' })
      isValid = false
    }
    if (backImage.size > uploadDocConstraints.maxSize) {
      dispatch({ value: formState.inputValues['backImageName'], errorMsg: formErrors.biggerSizeImage, input: 'backImageName' })
      isValid = false
    }
    return isValid
  }

  const isValidImageFormat = () => {
    let isValid = true
    const frontImageType = frontImage.uri.split('.').pop().toLowerCase()
    const backImageType = backImage.uri.split('.').pop().toLowerCase()
    if (!uploadDocConstraints.validFormats.includes(frontImageType)) {
      dispatch({ value: formState.inputValues['frontImageName'], errorMsg: formErrors.invalidFileType, input: 'frontImageName' })
      isValid = false
    }
    if (!uploadDocConstraints.validFormats.includes(backImageType)) {
      dispatch({ value: formState.inputValues['backImageName'], errorMsg: formErrors.invalidFileType, input: 'backImageName' })
      isValid = false
    }
    return isValid
  }

  const getInitPayload = ({ frontImageName, backImageName }) => {
    const selectedState = states.filter((state) => (state?.value === formState.inputValues.stateName))[0] || {}
    const payload = {
      'doc_type': 'address',
      'doc_sub_type': formState.inputValues.documentType === 'voter_id' ? 'voter' : formState.inputValues.documentType,
      'state': selectedState?.label || '',
      'state_id': selectedState?.value || ''
    }
    if (!isAadhaarSelected) {
      payload['doc_no'] = formState.inputValues.documentNumber
      payload['front_file_name'] = frontImageName
      payload['back_file_name'] = backImageName
    }
    if (isDlSelected) {
      payload['dob'] = formState.inputValues.dob
    }
    return payload
  }

  const resetForm = () => {
    for (const key in addressDefaultForm.inputValues) {
      if (key !== 'documentType') {
        dispatch({ value: addressDefaultForm.inputValues[key], input: key, errorMsg: '' })
      }
    }
    setFrontImage({ uri: '', size: 0 })
    setBackImage({ uri: '', size: 0 })
  }

  const onSuccess = async () => {
    await store.UserStore.getProfileDetails(screenId, ['personal_info', 'address_proof'])
    const kyc = await store.UserStore.getKycRemainingSteps()
    const status = kyc?.docDetails?.address?.documentStatus
    resetForm()
    if (isSelectedKycType && status === KycDocStatus.SUCCESS) {
      navigation.navigate('PanVerifySuccessBonus', { releaseDocument })
    }
  }

  const onDigiLockerWebViewStateChange = async (webViewState) => {
    const { url: currentWebViewUrl } = webViewState
    if ((currentWebViewUrl || '').includes(config.AADHAAR_RETURN_URL)) {
      navigation.goBack()
      setIsHoverLoading(true)
      await onSuccess()
      setIsHoverLoading(false)
    }
  }

  const onSubmit = async () => {
    Keyboard.dismiss()
    trackEventCleverTap(TRACK_EVENTS.KYC_ADDRESS_PROOF_ENTERED, store.AuthStore,
      {
        clicked_item_text: buttonText,
        document_type: formState.inputValues.documentType || ''
      }
    )

    if (!isAadhaarSelected || isManualKycMethod) {
      if (!hasValidValues()) return null
      if (!isValidImageSize()) return null
      if (!isValidImageFormat()) return null
    }

    setIsLoading(true)

    let frontImageName = ''
    let backImageName = ''
    if (frontImage.uri && backImage.uri) {
      frontImageName = replacedName + '_front_' + formState.inputValues.documentType + '_' + (+new Date()) + '.' + frontImage.uri.split('.').pop()
      backImageName = replacedName + '_back_' + formState.inputValues.documentType + '_' + (+new Date()) + '.' + backImage.uri.split('.').pop()

      const uploadPayload = {
        names: {
          'front_file_name': frontImageName,
          'back_file_name': backImageName
        },
        uri: {
          frontImage: frontImage.uri,
          backImage: backImage.uri
        }
      }

      const isImagesUploaded = await store.UserStore.uploadDocImage(screenId, uploadPayload)
      if (!isImagesUploaded) {
        setIsLoading(false)
        return null
      }
    }

    if (isManualKycMethod) {
      const manualPayload = {
        'doc_type': 'address',
        'doc_sub_type': formState.inputValues.documentType,
        'doc_no': formState.inputValues.documentNumber,
        'front_file_name': frontImageName,
        'back_file_name': backImageName
      }
      await store.UserStore.postDocDetails(manualPayload)
      await onSuccess()
    } else {
      const success = await store.UserStore.initKyc(screenId, getInitPayload({ frontImageName, backImageName }))
      if (success?.url && isAadhaarSelected) {
        navigation.navigate('BrowserView', {
          uri: success?.url,
          title: 'DigiLocker',
          onNavigationStateChange: onDigiLockerWebViewStateChange
        })
      } else if (success) {
        await onSuccess()
      } else {
        await store.UserStore.getKycRemainingSteps()
      }
    }
    setIsLoading(false)
  }

  const onCancelImagePicker = (image) => {
    const uri = image === 'front' ? frontImage.uri : backImage.uri
    if (!uri) {
      // store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'accountApi.cancelKycImagePic' })
    }
  }

  const textChangeHandler = (inputIdentifier, text) => {
    if (inputIdentifier === 'stateName') {
      const pickValue = states[text]?.value
      dispatch({ value: pickValue, input: inputIdentifier, errorMsg: '' })
    } else if (inputIdentifier === 'documentType') {
      const pickValue = addressDocuments[text]
      dispatch({ value: pickValue?.value || '', input: inputIdentifier, errorMsg: '' })
    } else {
      if (!/[^a-z0-9]/gi.test(text)) {
        dispatch({ value: text.toUpperCase(), input: inputIdentifier, errorMsg: '' })
      }
    }
  }

  const pickerText = addressDocuments.filter((item) => item?.value === formState.inputValues.documentType)[0]?.label || DEFAULT_OPTION.label
  const selectedState = (states.filter((state) => state?.value === formState.inputValues.stateName)[0])?.label || DEFAULT_STATE_OPTION.label

  const getImageSupportedNote = () => {
    const validFormats = [...uploadDocConstraints.validFormats]
    const validFormatsLength = validFormats.length
    if (validFormatsLength > 1) {
      validFormats[validFormatsLength - 2] = validFormats[validFormatsLength - 2] + ' & ' + validFormats[validFormatsLength - 1]
      validFormats.pop()
    }
    const validFormatsText = validFormats.join(', ').toUpperCase()
    return (
      <View style={styles.ImageValidationNoteContainer}>
        <CustomText style={styles.ImageValidationNoteNote}>
          Note:{' '}
          <CustomText style={styles.ImageValidationNoteDescription}>
            {`Image formats supported are ${validFormatsText}. Maximum size supported is ${uploadDocConstraints.maxSize}MB`}
          </CustomText>
        </CustomText>
      </View>
    )
  }

  const SuccessScreen = () => {
    return (
      <View style={styles.SuccessContainer}>
        <SuccessInfo
          title={'Address Details'}
          data={[
            { label: 'Full Name', value: `${personalInformation?.firstName || ''} ${personalInformation?.lastName || ''}` },
            { label: 'State', value: addressProof?.address?.state || 'NA' },
            { label: 'Address proof Document Type', value: addressProof?.documents?.documentType || 'NA' },
            { label: 'Address proof Document Number', value: addressProof?.documents?.documentNumber || 'NA' },
          ]}
        />
      </View>
    )
  }

  const showSuccessScreen = (releaseDocument === BonusReleaseDocType.AADHAR && KycDocStatus.SUCCESS === documentStatus) ? documentSubType === BonusReleaseDocType.AADHAR : KycDocStatus.SUCCESS === documentStatus

  const buttonDisabled = (isAadhaarSelected && !isManualKycMethod) ? (
    !isAadhaarSelected
  ) : (
    !formState.inputValues.documentType ||
    !formState.inputValues.documentNumber ||
    !formState.inputValues.frontImageName ||
    !formState.inputValues.backImageName ||
    !formState.inputValues.stateName ||
    isLoading
  )

  return (
    <>
      <ScrollView style={styles.Container}>
        {isHoverLoading && (
          <LoadProgress visible={true} containerStyle={styles.Loader}/>
        )}
        <View style={{}}>
          {showSuccessScreen ? (
            <SuccessScreen/>
          ) : (
            <CardView style={styles.CardViewContainer}>
              <View style={styles.AddressProofContainer}>
                <CustomImage source={images['image_kyc_form_pan_address_icon']} style={styles.AddressProofLogo}/>
                <CustomText style={styles.AddressProofDescription}>Upload your address proof</CustomText>
              </View>

              <View style={styles.DocumentTypeContainer}>
                <CustomText style={styles.DocumentTypeText}>Document Type</CustomText>
                <View>
                  <PickerText
                    disabled={!!releaseDocument && isSelectedKycType}
                    text={pickerText || DEFAULT_OPTION.label}
                    style={{ pickerText: styles.PickerPlaceholderText, pickerView: styles.PickerPlaceholderView }}
                    onPress={() => setShow(true)}
                  />
                </View>
                {formState.inputValidities.documentType ? (
                  <CustomText style={styles.DocumentTypeErrorText}>{formState.inputValidities.documentType}</CustomText>
                ) : (
                  <CustomText style={styles.DocumentTypeText}>Select a document type</CustomText>
                )}
              </View>
              <View style={styles.StatePickerContainer}>
                <CustomText style={styles.DocumentTypeText}>State</CustomText>
                <View>
                  <PickerText
                    disabled={false}
                    text={selectedState || DEFAULT_STATE_OPTION.label}
                    style={{ pickerText: styles.PickerPlaceholderText, pickerView: styles.PickerPlaceholderView }}
                    onPress={() => setShowState(true)}
                  />
                </View>
                {formState.inputValidities.documentType ? (
                  <CustomText style={styles.DocumentTypeErrorText}>{formState.inputValidities.documentType}</CustomText>
                ) : null // <CustomText style={styles.DocumentTypeText}>Select your residential state</CustomText>
                }
              </View>
              <Animated.View style={[styles.OverFlowHidden, {
                height: animatedValue.interpolate({
                  inputRange: [0, 1],
                  outputRange: [10, isDlSelected ? 310 : 230]
                }),
              }]}>
                <BetterInput
                  placeholder={'Document Number'}
                  placeholderStyle={styles.Placeholder}
                  descriptiveText={'Unique Document Number'}
                  isError={formState.inputValidities.documentNumber}
                  errorText={formState.inputValidities.documentNumber}
                  maxLength={18}
                  returnKeyType={'done'}
                  value={formState.inputValues.documentNumber}
                  onChangeText={textChangeHandler.bind(null, 'documentNumber')}
                  editable={!isLoading}
                  onSubmitEditing={() => {
                    Keyboard.dismiss()
                  }}
                  keyboardType={Device.isIOS ? 'default' : 'visible-password'}
                />
                <Animated.View style={[styles.OverFlowHidden, { height: Animated.multiply(isDobRequired, 80) }]}>
                  <CustomTouchableOpacity style={styles.DobContainer} onPress={() => { setDatePickerVisibility(true) }}>
                    <Icon name={'calendar'} size={18} color={colors.inverseBlackWhiteColor}/>
                    <View style={styles.DobTextContainer}>
                      {formState.inputValues.dob ? (
                        <CustomText style={styles.DobText}>{formState.inputValues.dob}</CustomText>
                      ) : (
                        <CustomText style={styles.Placeholder}>DOB</CustomText>
                      )}
                    </View>
                  </CustomTouchableOpacity>
                  {formState.inputValidities.dob ? (
                    <CustomText style={styles.ErrorText}>{formState.inputValidities.dob}</CustomText>
                  ) : (
                    <CustomText style={styles.DescriptiveText}>Please select your DOB</CustomText>
                  )}
                </Animated.View>
                <View style={styles.ImagePickerContainer}>
                  <ImagePicker
                    onCancel={() => { onCancelImagePicker('front') }}
                    onSelect={(imageInfo) => {
                      setFrontImage(imageInfo)
                      textChangeHandler('frontImageName', 'front')
                      trackEventCleverTap(TRACK_EVENTS.KYC_DOCUMENT_SELECTED, store.AuthStore, {
                        documentType: formState.inputValues.documentType
                      })
                    }}
                    selectedImage={frontImage}
                    isDisabled={isLoading}
                    titleText={'Front Side'}
                    descriptionText={formState.inputValidities.frontImageName}
                  />
                  <View style={styles.Divider}/>
                  <ImagePicker
                    onCancel={() => { onCancelImagePicker('back') }}
                    onSelect={(imageInfo) => {
                      setBackImage(imageInfo)
                      textChangeHandler('backImageName', 'back')
                    }}
                    selectedImage={backImage}
                    isDisabled={isLoading}
                    titleText={'Back Side'}
                    descriptionText={formState.inputValidities.backImageName}
                  />
                </View>
                {getImageSupportedNote()}
              </Animated.View>
              <View style={styles.VerificationButtonContainer}>
                {!documentComment
                  ? !errorText ? null : <CustomText style={styles.ErrorCommentText}>{errorText}</CustomText>
                  : <CustomText style={styles.ErrorCommentText}>{documentComment}</CustomText>
                }
                <CustomButton
                  title={buttonText}
                  isLoading={isLoading}
                  disabled={buttonDisabled}
                  containerStyle={styles.NextButtonContainer}
                  disabledContainerStyle={styles.NextButtonDisabledContainer}
                  titleStyle={styles.VerificationButtonTitle}
                  disabledTitleStyle={styles.VerificationDisabledButtonTitle}
                  onPress={onSubmit}
                />
              </View>
            </CardView>
          )}
        </View>
        {documentStatus === KycDocStatus.PENDING && <CustomText style={styles.NoteText}>Our team will manually verify within 24 hours</CustomText>}

        {!(show || showState) && <KycFooter />}

      </ScrollView>

      <RNDateTimePickerModal
        date={new Date()}
        customCancelButtonIOS={() => null}
        pickerContainerStyleIOS={styles.DatePickerIosContainer}
        modalStyleIOS={styles.DatePickerModal}
        isVisible={isDatePickerVisible}
        mode='date'
        headerTextIOS={'Select Date Of Birth'}
        display={Platform.OS === 'ios' ? 'spinner' : 'default'}
        maximumDate={new Date()}
        onConfirm={onDobChange}
        onCancel={() => { setDatePickerVisibility(false) }}
      />

      {show && (
        <CustomPicker
          items={addressDocuments || []}
          done={'Done'}
          prompt={DEFAULT_OPTION.label}
          isVisible={show}
          selectedValue={formState.inputValues.documentType}
          onValueChange={(value, itemIndex) => {
            textChangeHandler('documentType', itemIndex)
            setSelectedIndexPicker(itemIndex)
            trackEventCleverTap(TRACK_EVENTS.KYC_DOCUMENT_TYPE, store.AuthStore, {
              selected: itemIndex
            })
            Device.isAndroid && setShow(false)
          }}
          onBackdropPress={() => setShow(false)}
          showPickerText={true}
          onPress={() => {
            textChangeHandler('documentType', selectedIndexPicker)
            setShow(false)
          }}
          text={pickerText}
        />
      )}
      {showState && (
        <CustomPicker
          items={states || []}
          done={'Done'}
          prompt={DEFAULT_OPTION.label}
          isVisible={showState}
          selectedValue={formState.inputValues.stateName}
          onValueChange={(value, itemIndex) => {
            textChangeHandler('stateName', itemIndex)
            setSelectedIndexPicker(itemIndex)
            Device.isAndroid && setShowState(false)
          }}
          onBackdropPress={() => setShowState(false)}
          showPickerText={true}
          onPress={() => {
            textChangeHandler('stateName', selectedIndexPicker)
            setShowState(false)
          }}
          text={selectedState}
        />
      )}
    </>
  )
})
