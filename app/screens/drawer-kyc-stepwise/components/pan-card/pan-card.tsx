import React, { useReducer, useState } from 'react'
import { Keyboard, Platform, Text, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { styles } from './pan-card.styles'
import { BetterInput, Button, CardView, RNDateTimePickerModal } from '@components'
import { ImagePicker } from '../image-picker/image-picker'
import { SnackbarStatus } from '@constants'
import { useStores } from '@models'
import {
  formErrors,
  formReducer,
  panCardDefaultForm,
  panNumberConstraints,
  uploadDocConstraints,
} from '../../kyc-constants'
import PanCardIcon from '../../../drawer-kyc-pb/components/pan/assets/pan-card.svg'
import { validate } from '@utils'
import { SuccessInfo } from '../success-info/success-info'

const screenId = 'KycPanCard'
interface PanCardProps {}

export const PanCard: React.FunctionComponent<PanCardProps> = observer(() => {
  const rootStore = useStores()
  const { initKyc, uploadDocImage } = rootStore.UserStore
  const { userNickname } = rootStore.AuthStore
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

  const onSubmit = async () => {
    if (!hasValidValues()) return null
    if (!isValidImage()) return null

    setIsLoading(true)

    let frontImageName = ''
    if (frontImage.uri) {
      frontImageName = replacedName + '_front_' + formState.inputValues.documentType + '_' + (+new Date()) + '.' + frontImage.uri.split('.').pop()

      const uploadPayload = {
        names: {
          'front_file_name': frontImageName,
        },
        uri: {
          frontImage: frontImage.uri,
        }
      }

      const isImagesUploaded = await uploadDocImage(screenId, uploadPayload)
      if (!isImagesUploaded) {
        setIsLoading(false)
        return null
      }
    }

    await initKyc(screenId, {
      'doc_type': 'pan',
      'doc_no': formState.inputValues.panNumber,
      'front_file_name': frontImageName
    })

    setIsLoading(false)
  }

  const onCancelImagePicker = () => {
    rootStore.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'accountApi.completeYourKyc' })
  }

  const textChangeHandler = (inputIdentifier, text) => {
    if (!/[^a-z0-9]/gi.test(text)) {
      dispatch({ value: text.toUpperCase(), input: inputIdentifier, errorMsg: '' })
    }
  }

  const successScreen = () => {
    return (
      <SuccessInfo
        title={'PAN Card Details'}
        data={[
          { label: 'PAN Card', value: 'CFRTF6234W' },
        ]}
      />
    )
  }

  return (
    <View style={styles.Container}>
      <CardView style={styles.CardViewContainer}>
        <View style={styles.PanTextContainer}>
          <PanCardIcon style={styles.PanLogo}/>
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
          onSubmitEditing={() => Keyboard.dismiss()}
          keyboardType={Platform.OS === 'ios' ? 'default' : 'visible-password'}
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
          <Button
            title='SUBMIT'
            type='solid'
            raised={true}
            disabled={
              !formState.inputValues.panNumber ||
              !formState.inputValues.frontImageName ||
              isLoading}
            buttonStyle={styles.NextButtonContainer}
            titleStyle={styles.VerificationButtonTitle}
            onPress={onSubmit}
            loading={isLoading}
          />
        </View>
      </CardView>
    </View>
  )
})
