import * as React from 'react'
import { useEffect, useReducer, useRef, useState } from 'react'
import {
  Alert,
  Image,
  InteractionManager,
  Keyboard,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  KeyboardAvoidingView
} from 'react-native'

import { Button } from 'react-native-elements'
import { useFocusEffect } from '@react-navigation/native'
import RNPickerSelect from 'react-native-picker-select'
import { launchImageLibrary } from 'react-native-image-picker'
import Constants from 'expo-constants'
import * as Permissions from 'expo-permissions'

import { styles } from './address-proof.styles'
import { BetterInput, CardView, LoadProgress, useToaster } from '@components'
import { colors, fonts, Icon } from '@theme'
import { validate } from '@utils'

import { useStores } from '@models'

import IdCard from './assets/id-card.svg'
import UnderProcess from '../pan/assets/under-process.svg'
import { observer } from 'mobx-react-lite'

export interface AddressProofScreenProps {
  isUnderline?: boolean
}

const DEFAULT_OPTION = { label: 'Select', value: '' }

const ScreenID = 'KycPB'

const REQUIRED_MESSAGE = 'Field is required'
const CODE_LENGTH = { min: 10, max: 18 }

const accountConstraints = {
  documentType: {
    length: {
      minimum: 1,
      message: '^Invalid document type',
    },
  },
  documentNumber: {
    length: {
      minimum: CODE_LENGTH.min,
      maximum: CODE_LENGTH.max,
      message: '^Invalid document number',
    },
  },
  frontImageName: {
    length: {
      minimum: 1,
      message: '^No front image loaded!',
    },
  },
  backImageName: {
    length: {
      minimum: 1,
      message: '^No back image loaded!',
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

export const AddressProof: React.FunctionComponent<AddressProofScreenProps> = observer(props => {
  const {
    isUnderline = true,
  } = props
  const [documentNumber, setDocumentNumber] = useState('')
  const [frontImageSource, setFrontImageSource] = useState(null)
  const [frontFileSize, setFrontFileSize] = useState(null)
  const [backFileSize, setbackFileSize] = useState(null)
  const [backImageSource, setBackImageSource] = useState(null)
  const [isLoadingProfileDetails, setIsLoadingProfileDetails] = useState(true)
  const [isLoading, setIsLoading] = useState(false)

  const rootStore = useStores()

  const { userNickname } = rootStore.AuthDetails
  const replacedName = userNickname.replace(/[^a-z0-9]/gi, '_')

  const [formState, dispatch] = useReducer(formReducer, {
    inputValues: {
      documentType: '',
      documentNumber: '',
      frontImageName: '',
      backImageName: ''
    },
    inputValidities: {
      documentType: '',
      documentNumber: '',
      frontImageName: '',
      backImageName: ''
    },
  })

  const {
    getKycRemainingSteps, getProfileDetails, kycRemainingSteps, documentNo, addressProof, postUploadDetails, putUploadDocs, postDocDetails, processKycDetails
  } = rootStore.UserStore

  /**
   * Will show messages for given key thrown by API call
   * */
  useToaster(ScreenID, rootStore.UserStore)

  const pickerItems = kycRemainingSteps.addressDocuments

  const getDetails = async () => {
    await getProfileDetails(ScreenID, ['address_proof'])
  }

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        setIsLoadingProfileDetails(true)
        const { kycRemainingStep } = await getKycRemainingSteps(ScreenID)
        if (kycRemainingStep === 2) await getDetails()
        setIsLoadingProfileDetails(false)
      })()
    })
    return () => {
      task.cancel()
    }
  }, [])

  const getPermissionAsync = async () => {
    if (Constants.platform.ios) {
      const { status } = await Permissions.askAsync(Permissions.CAMERA_ROLL)
      if (status !== 'granted') {
        Alert.alert('Sorry, we need camera roll permissions to make this work!')
      }
    }
  }

  useFocusEffect(
    React.useCallback(() => {
      const task = InteractionManager.runAfterInteractions(() => {
        getPermissionAsync().catch(err => console.warn(err))
      })

      return () => task.cancel()
    }, []),
  )

  const textChangeHandler = (inputIdentifier, text) => {
    if (inputIdentifier === 'documentType') {
      dispatch({ type: FORM_INPUT_UPDATE, value: text, input: inputIdentifier, errorMsg: '' })
    } else {
      if (!/[^a-z0-9]/gi.test(text)) {
        dispatch({ type: FORM_INPUT_UPDATE, value: text.toUpperCase(), input: inputIdentifier, errorMsg: '' })
      }
    }
  }

  const pickImage = async type => {
    launchImageLibrary({
      mediaType: 'photo',
      quality: 1
    }, (response) => {
      if (!response.didCancel) {
        if (type === 'front') {
          setFrontImageSource(response.uri)
          setFrontFileSize((response.fileSize * 0.000001).toFixed(2))
          textChangeHandler('frontImageName', 'front')
        } else {
          setBackImageSource(response.uri)
          setbackFileSize((response.fileSize * 0.000001).toFixed(2))
          textChangeHandler('backImageName', 'back')
        }
      } else if (response.errorCode) {
        console.log(response.errorMessage)
      }
    })
  }

  const onSubmit = async () => {
    Keyboard.dismiss()
    const errors = validate(accountConstraints, { documentType: formState.inputValues.documentType, documentNumber: formState.inputValues.documentNumber, frontImageName: formState.inputValues.frontImageName, backImageName: formState.inputValues.backImageName })

    if (errors && (errors.documentType || errors.documentNumber || errors.frontImageName || errors.backImageName)) {
      for (const error in errors) {
        dispatch({ type: FORM_INPUT_UPDATE, value: formState.inputValues[error], errorMsg: errors[error][0], input: error })
      }
      return
    }

    if (frontFileSize > 5 || backFileSize > 5 || (formState.inputValues.documentType === 'aadhaar' && (!/^\d{12}$/.test(formState.inputValues.documentNumber)))) {
      if (frontFileSize > 5) {
        dispatch({ type: FORM_INPUT_UPDATE, value: formState.inputValues['frontImageName'], errorMsg: 'File size is greater than 5 MB', input: 'frontImageName' })
      }
      if (backFileSize > 5) {
        dispatch({ type: FORM_INPUT_UPDATE, value: formState.inputValues['backImageName'], errorMsg: 'File size is greater than 5 MB', input: 'backImageName' })
      }
      if ((formState.inputValues.documentType === 'aadhaar') && (!/^\d{12}$/.test(formState.inputValues.documentNumber))) {
        dispatch({ type: FORM_INPUT_UPDATE, value: formState.inputValues['documentNumber'], errorMsg: 'Inavlid aadhar number', input: 'documentNumber' })
      }
      return
    }

    const permittedTypes = ['jpg', 'jpeg', 'png']
    const frontImageType = frontImageSource.split('.').pop().toLowerCase()
    const backImageType = backImageSource.split('.').pop().toLowerCase()

    if ((!permittedTypes.includes(frontImageType)) || (!permittedTypes.includes(backImageType))) {
      if (!permittedTypes.includes(frontImageType)) {
        dispatch({ type: FORM_INPUT_UPDATE, value: formState.inputValues['frontImageName'], errorMsg: 'File type is not supported', input: 'frontImageName' })
      }
      if (!permittedTypes.includes(backImageType)) {
        dispatch({ type: FORM_INPUT_UPDATE, value: formState.inputValues['backImageName'], errorMsg: 'File type is not supported', input: 'backImageName' })
      }
      return
    }

    const frontImage = replacedName + '_front_' + formState.inputValues.documentType + '_' + (+new Date()) + '.' + frontImageSource.split('.').pop()
    const backImage = replacedName + '_back_' + formState.inputValues.documentType + '_' + (+new Date()) + '.' + backImageSource.split('.').pop()

    const payload = {
      urlPayload: {
        'front_file_name': frontImage,
        'back_file_name': backImage
      },
      frontImagePayload: {
        uri: frontImageSource,
      },
      backImagePayload: {
        uri: backImageSource,
      },
      verifyPayload: {
        'doc_type': 'address',
        'doc_sub_type': formState.inputValues.documentType,
        'doc_no': formState.inputValues.documentNumber,
        'front_file_name': frontImage,
        'back_file_name': backImage
      }
    }

    setIsLoading(true)
    await processKycDetails(ScreenID, payload)
    setIsLoading(false)

    // const urlPayload = {
    //   'front_file_name': frontImage,
    //   'back_file_name': backImage
    // }
    // const uploadUrls = await postUploadDetails(ScreenID, urlPayload)
    //
    // const frontImagePayload = {
    //   uri: frontImageSource,
    //   uploadUrl: uploadUrls.frontUrl
    // }
    // await putUploadDocs(ScreenID, frontImagePayload)
    //
    // const backImagePayload = {
    //   uri: backImageSource,
    //   uploadUrl: uploadUrls.backUrl
    // }
    // await putUploadDocs(ScreenID, backImagePayload)

    // const verifyPayload = {
    //   'doc_type': 'address',
    //   'doc_sub_type': formState.inputValues.documentType,
    //   'doc_no': formState.inputValues.documentNumber,
    //   'front_file_name': frontImage,
    //   'back_file_name': backImage
    // }
    // await postDocDetails(ScreenID, verifyPayload)

    // const { kycRemainingStep } = await getKycRemainingSteps(ScreenID)

  }

  let content = (
    <CardView style={styles.CardViewContainer}>
      <View style={styles.AddressProofContainer}>
        <IdCard style={styles.AddressProofLogo} />
        <Text style={styles.AddressProofDescription}>Upload your address proof</Text>
      </View>
      <View style={styles.DocumentTypeContainer}>
        <Text style={styles.DocumentTypeText}>
          Document Type
        </Text>
        <View>
          <RNPickerSelect
            disabled={isLoading}
            style={{
              viewContainer: styles.ViewContainer,
              placeholder: styles.PlaceholderText,
              inputAndroid: styles.InputAndroidPicker,
              inputAndroidContainer: styles.InputAndroidContainer
            }}
            fixAndroidTouchableBug={true}
            value={formState.inputValues.documentType}
            placeholder={DEFAULT_OPTION}
            onValueChange={textChangeHandler.bind(null, 'documentType')}
            items={pickerItems}
            useNativeAndroidPickerStyle={false}
            touchableWrapperProps={{
              style: Platform.OS === 'ios' ? {} : styles.BottomBorder
            }}
          />
        </View>
        {formState.inputValidities.documentType ? <Text style={ styles.DocumentTypeText }>{formState.inputValidities.documentType}</Text> : <Text style={ styles.DocumentTypeText }>
          Select a document type
        </Text>}
      </View>

      <BetterInput
        placeholder={'Document Number'}
        placeholderStyle={ styles.Placeholder }
        descriptiveText={'Unique Document Number'}
        isError={formState.inputValidities.documentNumber}
        errorText={formState.inputValidities.documentNumber}
        maxLength={18}
        returnKeyType={'done'}
        keyboardType={'default'}
        value={formState.inputValues.documentNumber}
        onChangeText={textChangeHandler.bind(null, 'documentNumber')}
        editable={!isLoading}
        onSubmitEditing={() => {
          Keyboard.dismiss()
        }}
      />
      <View style={styles.UploadDocumentContainer}>
        <View style={ styles.UploadFrontDocument }>
          <TouchableOpacity
            style={[
              styles.UploadDocumentButton,
              !frontImageSource && styles.UploadDocumentButtonBorder,
            ]}
            onPress={() => pickImage('front')}
            activeOpacity={0.75}
            disabled={isLoading}
          >
            {frontImageSource ? (
              <Image source={{ uri: frontImageSource }} style={styles.UploadDocumentUploadedImage} />
            ) : (
              <>
                <Icon name={'addition-rounded'} size={24} color={colors.palette.blue04} />
                <Text style={styles.UploadDocumentButtonTitle}>Front Side</Text>
              </>
            )}
          </TouchableOpacity>
          <Text style={styles.ErrorText}>{formState.inputValidities.frontImageName}</Text>
        </View>
        <View style={styles.UploadBackDocument}>
          <TouchableOpacity
            style={[
              styles.UploadDocumentButton,
              !backImageSource && styles.UploadDocumentButtonBorder
            ]}
            onPress={() => pickImage('back')}
            activeOpacity={0.75}
            disabled={isLoading}
          >
            {backImageSource ? (
              <Image source={{ uri: backImageSource }} style={styles.UploadDocumentUploadedImage} />
            ) : (
              <>
                <Icon name={'addition-rounded'} size={24} color={colors.palette.blue04} />
                <Text style={styles.UploadDocumentButtonTitle}>Back Side</Text>
              </>
            )}
          </TouchableOpacity>
          <Text style={ styles.ErrorText }>{formState.inputValidities.backImageName}</Text>
        </View>
      </View>
      <View style={styles.ImageValidationNoteContainer}>
        <Text style={styles.ImageValidationNoteNote}>
          Note:{' '}
          <Text style={styles.ImageValidationNoteDescription}>Image formats supported are JPG,PNG & JPEG.
            Maximum size supported is 5MB</Text>
        </Text>
      </View>
      <View style={styles.VerificationButtonContainer}>
        <Button
          title='VERIFY'
          type='solid'
          raised={true}
          disabled={!formState.inputValues.documentType || !formState.inputValues.documentNumber || !formState.inputValues.frontImageName || !formState.inputValues.backImageName || isLoading}
          buttonStyle={styles.NextButtonContainer}
          titleStyle={styles.VerificationButtonTitle}
          onPress={onSubmit}
          loading={isLoading}
        />
      </View>
    </CardView>
  )

  if (kycRemainingSteps.kycRemainingStep === 3 && kycRemainingSteps.kycStepStatus.toLowerCase() === 'review') {
    content = (
      <CardView style={styles.UnderProcessCardView}>
        <View style={styles.UnderProcessCardContainer}>
          <View style={styles.CardIconText}>
            <IdCard />
            <View style={styles.CardTextContainer}>
              <Text style={styles.CardTextOne}>Your address proof is being verified</Text>
              <Text style={styles.CardTextTwo}>Document No: {kycRemainingSteps.documentNo}</Text>
            </View>
          </View>
          <UnderProcess />
        </View>
      </CardView>
    )
  }

  if (kycRemainingSteps.kycRemainingStep !== 3) {
    content = (
      <CardView style={[styles.UnderProcessCardView, { borderColor: colors.palette.green22 }]}>
        <View style={styles.UnderProcessCardContainer}>
          <View style={styles.CardIconText}>
            <IdCard />
            <View style={styles.CardTextContainer}>
              <Text style={styles.CardTextOne}>Your address proof is verified</Text>
              <Text style={styles.CardTextTwo}>Document No: {addressProof.documents.documentNumber}</Text>
            </View>
          </View>
          <Icon name={'checkbox-checked'} size={30} color={colors.palette.green22} />
        </View>
      </CardView>
    )
  }

  return (
    <KeyboardAvoidingView style={styles.Container}>
      {isLoadingProfileDetails ? (<View style={styles.Loader}><LoadProgress visible={true} /></View>)
        : <ScrollView keyboardShouldPersistTaps={'handled'}>{content}</ScrollView>}
    </KeyboardAvoidingView>
  )
})
