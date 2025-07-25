import { observer } from 'mobx-react-lite'
import React, { useCallback, useState, useRef, useEffect } from 'react'

import { getImage } from '@assets'
import {
  CustomButton,
  CustomImage,
  CustomPicker,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  DocumentPickerResponse,
  getFileLocalUri,
  deleteLocallySavedFile,
  ImagePickerResponse
} from '@components'
import { config } from '@config'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { deeplinkNavigate, Device, REDIRECTION_TYPE, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { Linking, TouchableWithoutFeedback, View } from 'react-native'

import { PickDocumentDialog } from '../pick-document-dialog/pick-document-dialog'
import { makeStyles } from './hard-banned-state.styles'

export enum ADDITIONAL_DOCS {
  ELECTRICITY_BILL = 'Electricity Bill',
  GAS_CONNECTION_COPY = 'Gas Connection Copy',
  WATER_BILL = 'Water Bill',
  BROADBAND_POSTPAID_BILL = 'Broadband/Postpaid Bill',
  NOTARIZED_AFFIDAVIT = 'Notarized Affidavit',
  NOTARIZED_AFFIDAVIT_RENT = 'Notarized Affidavit + Rent Agreement (1 file)',
}

const additionalDocTypes = [
  {
    label: ADDITIONAL_DOCS.BROADBAND_POSTPAID_BILL,
    value: 'broadband'
  },
  {
    label: ADDITIONAL_DOCS.ELECTRICITY_BILL,
    value: 'electricity_bill'
  },
  {
    label: ADDITIONAL_DOCS.GAS_CONNECTION_COPY,
    value: 'gas_connection'
  },
  {
    label: ADDITIONAL_DOCS.NOTARIZED_AFFIDAVIT,
    value: 'affidavit'
  },
  {
    label: ADDITIONAL_DOCS.WATER_BILL,
    value: 'water_bill'
  },
  {
    label: ADDITIONAL_DOCS.NOTARIZED_AFFIDAVIT_RENT,
    value: 'affidavit_rent_agreement'
  }
]

const DISABLE_SELECT_OPTIONS = true

const maxFileSize = 10
const screenId = 'banned-state'

const sampleAffidavitUrl = `${config.STATIC_ASSETS_BASE_URL}/assets/kyc/sample-affidavit.docx`

export const HardBannedState: React.FC = observer(() => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()
  const { processHardBannedStateDetails, kycActiveWorkflow, reKycStatus, reKycWorkflow, reKycCount } = store.UserStore
  const { userId } = store.AuthStore

  const workFlow = reKycStatus ? reKycWorkflow : kycActiveWorkflow

  const DEFAULT_OPTION = { label: 'Select the Document', value: 'default' }
  const items = additionalDocTypes

  const [selectedOption, setSelectedOption] = useState(DISABLE_SELECT_OPTIONS ? additionalDocTypes[5] : DEFAULT_OPTION)

  const [selectedIndexPicker, setSelectedIndexPicker] = useState(0)
  const [showSelectList, setShowSelectList] = useState(false)

  const [pickedFile, setPickedFile] = useState<DocumentPickerResponse | null>(null)
  const [fileError, setFileError] = useState('')

  const [isPickDocumentVisible, setIsPickDocumentVisible] = useState(false)
  const [isLoading, setLoading] = useState(false)
  const localSavedFileUri = useRef('')

  const deleteLocalSavedFile = (): void => {
    if (localSavedFileUri.current) {
      deleteLocallySavedFile(localSavedFileUri.current)
      localSavedFileUri.current = ''
    }
  }

  const resetState = (): void => {
    deleteLocalSavedFile()
    setPickedFile(null)
    setFileError('')
  }

  const onValueChange = useCallback((index) => {
    const itemObj = items?.[index] || {}
    setSelectedOption(itemObj)
    resetState()
    trackEventCleverTap(TRACK_EVENTS.KYC_DOCUMENT_SELECTED_NEW, store?.AuthStore, {
      document_type: itemObj.label,
      kyc_type: reKycStatus ? 'rekyc' : 'new',
      rekyc_count: reKycCount
    })
  }, [])

  const isDefaultSelected = selectedOption.label === DEFAULT_OPTION.label

  const downloadSample = async (): Promise<void> => {
    trackEventCleverTap(TRACK_EVENTS.KYC_DOWNLOAD_SAMPLE_CLICKED, store?.AuthStore, {
      kyc_type: reKycStatus ? 'rekyc' : 'new',
      rekyc_count: reKycCount
    })
    const supported = await Linking.canOpenURL(sampleAffidavitUrl)
    if (supported) {
      deeplinkNavigate({
        redirectionType: REDIRECTION_TYPE.WEBLINK,
        redirectionParams: { redirectionUrl: sampleAffidavitUrl, browserRedirection: 'external' }
      })
    }
  }

  const getFileType = (file: DocumentPickerResponse): string => (file.type ? file.type.split('/').pop() : file.name.split('.').pop()).toLowerCase()

  const pickFileHandler = async (file, saveFileLocally = false): void => {
    setFileError('')
    deleteLocalSavedFile()
    setIsPickDocumentVisible(false)
    const fileSize = (file.size * 0.000001).toFixed(2)
    const permittedTypes = ['jpg', 'jpeg', 'png', 'heic', 'pdf']
    const fileType = getFileType(file)
    if (Number(fileSize) > maxFileSize) {
      setFileError(`File size is greater than ${maxFileSize} MB`)
    } else if (!permittedTypes.includes(fileType)) {
      setFileError('File type is not supported')
    } else if (saveFileLocally) {
      const copyResult = await getFileLocalUri(file)
      if (copyResult?.localUri) {
        file.uri = copyResult.localUri
        localSavedFileUri.current = copyResult.localUri
      }
    }
    setPickedFile(file)
  }

  const imageHandler = (response: ImagePickerResponse): void => {
    trackEventCleverTap(TRACK_EVENTS.KYC_ALT_UPLOAD_BUTTON_CLICKED, store?.AuthStore, {
      kyc_type: reKycStatus ? 'rekyc' : 'new',
      rekyc_count: reKycCount
    })
    if (!response.didCancel && response.assets?.length) {
      const imageData = response.assets[0]
      const imageResponse = { ...imageData, size: imageData.fileSize, name: imageData.fileName }
      pickFileHandler(imageResponse)
    }
  }

  const fileHandler = (response: [DocumentPickerResponse]) => {
    trackEventCleverTap(TRACK_EVENTS.KYC_ALT_UPLOAD_BUTTON_CLICKED, store?.AuthStore, {
      kyc_type: reKycStatus ? 'rekyc' : 'new',
      rekyc_count: reKycCount
    })
    if (response.length) {
      const file = response[0]
      pickFileHandler(file, Device.isAndroid)
    }
  }

  const onSubmitHandler = async (): Promise<void> => {
    trackEventCleverTap(TRACK_EVENTS.KYC_ALT_DOC_CONFIRMED_CLICKED, store?.AuthStore, {
      kyc_type: reKycStatus ? 'rekyc' : 'new',
      rekyc_count: reKycCount
    })
    setLoading(true)
    const fileType = getFileType(pickedFile)
    const docType = selectedOption.value
    const fileName = `${userId}_${docType}_${new Date().getTime()}.${fileType}`
    const payload = {
      urlPayload: { front_file_name: fileName },
      frontImagePayload: { uri: pickedFile.uri },
      verifyPayload: { support_doc_type: selectedOption.value, workflow: workFlow }
    }
    const status = await processHardBannedStateDetails(screenId, payload)
    if (status) {
      resetState()
    }
    setLoading(false)
  }
  const disableSubmitButton = isDefaultSelected || !pickedFile || !!fileError

  const handleSelectOpen = (): void => setShowSelectList(true)

  const openDocPicker = (type: string): void => {
    if (type) {
      trackEventCleverTap(TRACK_EVENTS.KYC_UPLOAD_BUTTON_AGAIN_CLICKED, store?.AuthStore, {
        kyc_type: reKycStatus ? 'rekyc' : 'new',
        rekyc_count: reKycCount
      })
    }
    setIsPickDocumentVisible(true)
  }

  const onPickerValueChange = (value, itemIndex): void => {
    if (showSelectList) {
      onValueChange(itemIndex)
      setSelectedIndexPicker(itemIndex)
    }
    Device.isAndroid && setShowSelectList(false)
  }

  useEffect(() => () => deleteLocalSavedFile(), [])

  return (
    <>
      <CustomView style={styles.BannedState}>
        <CustomText style={styles.BannedStateTitle}>{'Upload Additional Document'}</CustomText>
        <CustomText style={styles.BannedStateSubtitle}>
          {'The submitted document(s) have details belonging to a restricted state. To proceed further, you must provide additional documents.'}
        </CustomText>

        <TouchableWithoutFeedback onPress={handleSelectOpen}>
          <View style={[styles.PickerTextStyle, isDefaultSelected && styles.PlaceholderPickerStyle]}>
            <CustomText style={[styles.InputAndroidPicker, styles.InputBannedPicker]}>
              {selectedOption?.label || DEFAULT_OPTION.label}
            </CustomText>
            {!DISABLE_SELECT_OPTIONS && <CustomImage source={getImage('image_kyc_arrow_down')} style={styles.ArrowIcon} />}
          </View>
        </TouchableWithoutFeedback>

        {!isDefaultSelected && (
          <>
            {pickedFile
              ? (
                <CustomView style={[styles.UploadStyle, styles.PickedFileStyle]}>
                  <CustomText numberOfLines={1} style={styles.UploadFileText} ellipsizeMode="middle">
                    {pickedFile.name}
                  </CustomText>
                  <CustomTouchableOpacity onPress={() => {openDocPicker('again')}}>
                    <CustomText style={styles.UploadAgainText}>Upload again</CustomText>
                  </CustomTouchableOpacity>
                </CustomView>
              )
              : (
                <CustomTouchableOpacity style={styles.UploadStyle} onPress={() => {openDocPicker('first')}}>
                  <CustomImage source={getImage('image_kyc_upload_icon')} style={styles.UploadIcon} />
                  <CustomText style={styles.UploadText}>Upload</CustomText>
                </CustomTouchableOpacity>
              )}

            {fileError && <CustomText style={styles.ErrorText}>{fileError}</CustomText>}

            <CustomView style={styles.SupportedStyle}>
              <CustomImage source={getImage('image_kyc_info_icon')} style={styles.SupportedInfoIcon} />
              <CustomText style={styles.SupportedText}>Supported file types - .pdf, .jpg, .jpeg, .png, .heic.</CustomText>
            </CustomView>

            <CustomView style={styles.SupportedStyle}>
              <CustomImage source={getImage('image_kyc_info_icon')} style={styles.SupportedInfoIcon} />
              <CustomText style={styles.SupportedText}>{`Maximum upload size is ${maxFileSize} MB`}</CustomText>
            </CustomView>

            {(selectedOption.label === ADDITIONAL_DOCS.NOTARIZED_AFFIDAVIT ||
              selectedOption.label === ADDITIONAL_DOCS.NOTARIZED_AFFIDAVIT_RENT) && (
              <CustomTouchableOpacity onPress={downloadSample} style={styles.SampleStyle}>
                <CustomImage source={getImage('image_kyc_download_icon')} style={styles.SampleIcon} />
                <CustomText style={styles.SampleText}>Download Sample Affidavit</CustomText>
              </CustomTouchableOpacity>
            )}
          </>
        )}

        <CustomView style={[styles.BottomAction, styles.Flex1]}>
          <CustomButton
            onPress={onSubmitHandler}
            title={'Confirm'}
            type="solid"
            style={styles.ProceedButton}
            titleStyle={styles.ProceedButtonText}
            disabled={disableSubmitButton}
            loaderColor={colors.palette.white}
            disabledContainerStyle={styles.ButtonDisabledContainer}
            isLoading={isLoading}
          />
        </CustomView>
      </CustomView>
      <CustomPicker
        items={items}
        done={'Done'}
        pickerStyles={styles.pickerStyles}
        prompt={'Select Additional Document'}
        isVisible={DISABLE_SELECT_OPTIONS ? false : showSelectList}
        selectedValue={selectedOption?.value}
        onValueChange={onPickerValueChange}
        onBackdropPress={() => setShowSelectList(false)}
        showPickerText={true}
        onPress={() => {
          onValueChange(selectedIndexPicker)
          setShowSelectList(false)
        }}
        text={selectedOption?.label || DEFAULT_OPTION.label}
      />
      <PickDocumentDialog
        isVisible={isPickDocumentVisible}
        imageHandler={imageHandler}
        fileHandler={fileHandler}
        onClose={() => setIsPickDocumentVisible(false)}
      />
    </>
  )
})
