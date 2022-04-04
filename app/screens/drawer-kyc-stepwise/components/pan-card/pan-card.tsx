import React, { useReducer, useState } from 'react'
import { ActivityIndicator, Platform, ScrollView, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { BetterInput, CardView, CustomImage, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'
import { images, trackCustomEvent, TRACK_EVENTS, validate } from '@utils'
import {
  formErrors,
  formReducer,
  KycDocStatus,
  KycScreenComponentKey,
  PanButtonAndErrorText,
  panCardDefaultForm,
  panNumberConstraints,
  uploadDocConstraints,
} from '../../kyc-constants'
import { ImagePicker } from '../image-picker/image-picker'
import { SuccessInfo } from '../success-info/success-info'
import { KycFooter } from '../kyc-footer/kyc-footer'

import { styles } from './pan-card.styles'

const screenId = 'KycPanCard'
interface PanCardProps {
  isSelectedKycType?: boolean
  releaseDocument?: string
}

export const PanCard: React.FunctionComponent<PanCardProps> = observer((props) => {
  const { isSelectedKycType = false, releaseDocument } = props || {}
  const store = useStores()
  const navigation = useNavigation()

  const { kycInfo, kycRemainingSteps } = store.UserStore
  const { documentStatus, documentNumber, documentComment } = kycInfo[KycScreenComponentKey.PAN]
  const { activeMethod = "" } = kycRemainingSteps

  const { userNickname } = store.AuthStore
  const replacedName = userNickname.replace(/[^a-z0-9]/gi, '_')

  const [frontImage, setFrontImage] = useState({ uri: '', size: 0 })
  const [isLoading, setIsLoading] = useState(false)
  const [formState, dispatch] = useReducer(formReducer, panCardDefaultForm)

  const hasValidValues = () => {
    let isValid = true
    const errors = validate(
      panNumberConstraints,
      {
        panNumber: formState.inputValues.panNumber,
        frontImageName: formState.inputValues.frontImageName,
      }
    )

    if (errors && (errors.panNumber || errors.frontImageName)) {
      for (const error in errors) {
        dispatch({ value: formState.inputValues[error], errorMsg: errors[error][0], input: error })
      }
      isValid = false
    }
    return isValid
  }

  const isValidImage = () => {
    let isValid = true
    if (frontImage.size > uploadDocConstraints.maxSize) {
      dispatch({ value: formState.inputValues['frontImageName'], errorMsg: formErrors.biggerSizeImage, input: 'frontImageName' })
      isValid = false
    }
    const frontImageType = frontImage.uri.split('.').pop().toLowerCase()
    if (!uploadDocConstraints.validFormats.includes(frontImageType) && isValid) {
      dispatch({ value: formState.inputValues['frontImageName'], errorMsg: formErrors.invalidFileType, input: 'frontImageName' })
      isValid = false
    }
    return isValid
  }

  const resetForm = () => {
    for (const key in panCardDefaultForm.inputValues) {
      dispatch({ value: panCardDefaultForm.inputValues[key], input: key, errorMsg: '' })
    }
    setFrontImage({ uri: '', size: 0 })
  }

  const { buttonText, errorText } = PanButtonAndErrorText(documentStatus)

  const onSubmit = async () => {
    if (!hasValidValues()) return null
    if (!isValidImage()) return null

    setIsLoading(true)
    trackCustomEvent(TRACK_EVENTS.KYC_PAN_DETAILS_STARTED, store.AuthStore,
      {
        clicked_item_text: buttonText
      }
    )

    let frontImageName = ''
    if (frontImage.uri) {
      frontImageName = replacedName + '_front_pan_' + (+new Date()) + '.' + frontImage.uri.split('.').pop()

      const uploadPayload = {
        names: {
          'front_file_name': frontImageName,
        },
        uri: {
          frontImage: frontImage.uri,
        }
      }

      const isImagesUploaded = await store.UserStore.uploadDocImage(screenId, uploadPayload)
      if (!isImagesUploaded) {
        setIsLoading(false)
        return null
      }
    }

    if (activeMethod !== 'invoid-stepwise') {
      await store.UserStore.postDocDetails(screenId, {
        'doc_type': 'pan',
        'doc_no': formState.inputValues.panNumber,
      })
    } else {
      const success = await store.UserStore.initKyc(screenId, {
        'doc_type': 'pan',
        'doc_no': formState.inputValues.panNumber,
        'front_file_name': frontImageName
      })
      if (success) {
        trackCustomEvent(TRACK_EVENTS.KYC_PAN_DETAILS_ENTERED, store.AuthStore,
          {
            clicked_item_text: buttonText
          }
        )
        resetForm()
      }
    }
    const kyc = await store.UserStore.getKycRemainingSteps()
    const status = kyc?.docDetails?.pan?.documentStatus
    if (isSelectedKycType && status === KycDocStatus.SUCCESS) {
      navigation.navigate('PanVerifySuccessBonus', { releaseDocument })
    }
    setIsLoading(false)
  }

  const onCancelImagePicker = () => {
    if (!frontImage.uri) {
      // store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'accountApi.cancelKycImagePic' })
    }
  }

  const textChangeHandler = (inputIdentifier, text) => {
    if (!/[^a-z0-9]/gi.test(text)) {
      dispatch({ value: text.toUpperCase(), input: inputIdentifier, errorMsg: '' })
    }
  }

  const SuccessScreen = () => {
    return (
      <SuccessInfo
        title={'PAN Card Details'}
        data={[
          { label: 'PAN Card', value: documentNumber || '' },
        ]}
      />
    )
  }

  const ButtonDisabler = !formState.inputValues.panNumber ||
    !formState.inputValues.frontImageName ||
    isLoading

  return (
    <ScrollView style={styles.Container}>
      <View style={styles.Container}>
        {KycDocStatus.SUCCESS === documentStatus ? (
          <SuccessScreen/>
        ) : (
          <CardView style={styles.CardViewContainer}>
            <View style={styles.PanTextContainer}>
              <CustomImage source={images['image_kyc_form_pan_address_icon']} style={styles.PanLogo}/>
              <Text style={styles.PanDetails}>Enter your PAN Details</Text>
            </View>
            <BetterInput
              placeholder={'PAN Number'}
              value={formState.inputValues.panNumber}
              maxLength={10}
              returnKeyType={'next'}
              onChangeText={textChangeHandler.bind(null, 'panNumber')}
              descriptiveText={'10 characters PAN number'}
              isError={formState.inputValidities.panNumber}
              errorText={formState.inputValidities.panNumber}
              editable={!isLoading}
              keyboardType={Platform.OS === 'ios' ? 'default' : 'visible-password'}
              autoFocus={true}
            />
            <View style={styles.ImagePickerContainer}>
              <ImagePicker
                onCancel={onCancelImagePicker}
                onSelect={(imageInfo) => {
                  setFrontImage(imageInfo)
                  textChangeHandler('frontImageName', 'front')
                }}
                selectedImage={frontImage}
                isDisabled={isLoading}
                titleText={'Front Side'}
                descriptionText={formState.inputValidities.frontImageName}
              />
            </View>
            <View style={styles.VerificationButtonContainer}>
              {!documentComment
                ? !errorText ? null : <Text style={styles.ErrorCommentText}>{errorText}</Text>
                : <Text style={styles.ErrorCommentText}>{documentComment}</Text>
              }
              <CustomTouchableOpacity
                disabled={ButtonDisabler}
                onPress={onSubmit}
                style={ ButtonDisabler ? styles.NextButtonDisabledContainer : styles.NextButtonContainer}
              >
                {isLoading
                  ? <ActivityIndicator size={'small'} />
                  : <Text style={ButtonDisabler ? styles.VerificationDisabledButtonTitle : styles.VerificationButtonTitle}>
                    {buttonText}
                </Text>}
              </CustomTouchableOpacity>
            </View>
          </CardView>
        )}
      </View>
      {documentStatus === KycDocStatus.PENDING && <Text style={styles.NoteText}>Our team will manually verify within 24 hours</Text>}
      <KycFooter/>
    </ScrollView>
  )
})
