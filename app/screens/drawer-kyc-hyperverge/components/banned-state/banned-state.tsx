import React, { useCallback, useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'

import { config } from '@config'
import {
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  CustomScrollView,
  CustomLinearGradient,
  CustomPicker,
  CustomImage,
  CustomButton,
  DocumentPickerResponse,
  ImagePickerResponse,
} from '@components'
import { useTheme } from '@theme'

import { makeStyles } from './banned-state.styles'
import { DATE_FORMAT, Device, formatDate, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { Linking, TouchableWithoutFeedback, View } from 'react-native'
import { BannedStateDialog } from '../banned-state-dialog/banned-state-dialog'
import { useStores } from '@models'
import { PickDocumentDialog } from '../pick-document-dialog/pick-document-dialog'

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
    value: 'broadband',
  },
  {
    label: ADDITIONAL_DOCS.ELECTRICITY_BILL,
    value: 'electricity_bill',
  },
  {
    label: ADDITIONAL_DOCS.GAS_CONNECTION_COPY,
    value: 'gas_connection',
  },
  {
    label: ADDITIONAL_DOCS.NOTARIZED_AFFIDAVIT,
    value: 'affidavit',
  },
  {
    label: ADDITIONAL_DOCS.WATER_BILL,
    value: 'water_bill',
  },
  {
    label: ADDITIONAL_DOCS.NOTARIZED_AFFIDAVIT_RENT,
    value: 'affidavit_rent_agreement',
  },
]
interface BannedStateProps {
  isHardBannedState: boolean
}

const maxFileSize = 10
const screenId = 'banned-state'

const sampleAffidavitUrl = `${config.STATIC_ASSETS_BASE_URL}/assets/kyc/sample-affidavit.docx`

export const BannedState: React.FunctionComponent<BannedStateProps> = observer((props: BannedStateProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()
  const { kycDocDetails, processHardBannedStateDetails, processSoftBannedStateDetails, states, kycActiveWorkflow } = store.UserStore
  const { address } = kycDocDetails
  const { userId } = store.AuthStore

  const { isHardBannedState } = props

  const DEFAULT_OPTION = { label: isHardBannedState ? 'Select the Document' : 'Select State', value: 'default' }
  const items = isHardBannedState ? additionalDocTypes : states

  const [selectedOption, setSelectedOption] = useState(isHardBannedState ? additionalDocTypes[5] : DEFAULT_OPTION)

  const consentText = `Baazi Networks/Games Pvt Ltd.

[Date]
[Customer's Name]
[Customer's Selected State]


Dear Baazi Networks/Games Pvt Ltd.,

Re: Confirmation of Residential Status


I'm writing to confirm and acknowledge my present residency status in :

[Customer's Selected State]

As part of the regulatory requirements process, I confirm that my current home address is not in any of the currently prohibited states, which are Gujarat, Assam, Orissa, Nagaland, Andhra Pradesh, Tamil Nadu, and Telangana.

I assure you that the information I have supplied is correct, and I am aware that my ongoing access to your products/services is based on my compliance with this confirmation. I am aware of the company's Terms and Conditions and Privacy Policies.



Sincerely,

[Customer's Name]`
    .replaceAll('[Date]', formatDate(new Date(), DATE_FORMAT.DD_MM_YYYY_DASH))
    .replaceAll("[Customer's Selected State]", `${selectedOption.label}`)
    .replaceAll("[Customer's Name]", address.name)

  const [selectedIndexPicker, setSelectedIndexPicker] = useState(0)
  const [showSelectList, setShowSelectList] = useState(false)

  const [pickedFile, setPickedFile] = useState<DocumentPickerResponse | null>(null)
  const [fileError, setFileError] = useState('')

  const [isVisible, setIsVisible] = useState(false)
  const [isPickDocumentVisible, setIsPickDocumentVisible] = useState(false)
  const [isChecked, setIsChecked] = useState(false)
  const [isScrolledFullContent, setIsScrolledFullContent] = useState(false)
  const [isLoading, setLoading] = useState(false)
  const consentHeight = useRef(null)
  const consentContentHeight = useRef(null)

  const resetState = () => {
    setPickedFile(null)
    setFileError('')
    setIsChecked(false)
    setIsScrolledFullContent(false)
  }

  const onValueChange = useCallback((index) => {
    const itemObj: any = items?.[index] || {}
    setSelectedOption(itemObj)
    resetState()
    if (isHardBannedState) {
      trackEventCleverTap(TRACK_EVENTS.KYC_DOCUMENT_SELECTED_NEW, store?.AuthStore, {
        document_type: itemObj.label,
      })
    } else {
      trackEventCleverTap(TRACK_EVENTS.KYC_ALTERNATIVE_STATE_SELECTED, store?.AuthStore, {
        alternative_state: itemObj.label,
      })
    }
  }, [])

  const isDefaultSelected = selectedOption.label === DEFAULT_OPTION.label

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const downloadSample = async () => {
    trackEventCleverTap(TRACK_EVENTS.KYC_DOWNLOAD_SAMPLE_CLICKED, store?.AuthStore, {})
    const supported = await Linking.canOpenURL(sampleAffidavitUrl)
    if (supported) {
      Linking.openURL(sampleAffidavitUrl)
    }
  }

  const getFileType = (pickedFile: DocumentPickerResponse) => {
    return (pickedFile.type ? pickedFile.type.split('/').pop() : pickedFile.name.split('.').pop()).toLowerCase()
  }

  const pickFileHandler = (pickedFile) => {
    setFileError('')
    setIsPickDocumentVisible(false)
    const fileSize = (pickedFile.size * 0.000001).toFixed(2)
    setPickedFile(pickedFile)
    const permittedTypes = ['jpg', 'jpeg', 'png', 'heic', 'pdf']
    const fileType = getFileType(pickedFile)
    if (Number(fileSize) > maxFileSize) {
      setFileError(`File size is greater than ${maxFileSize} MB`)
    } else if (!permittedTypes.includes(fileType)) {
      setFileError(`File type is not supported`)
    }
  }

  const imageHandler = (response: ImagePickerResponse) => {
    console.log('imageHandler response', response)
    trackEventCleverTap(TRACK_EVENTS.KYC_ALT_UPLOAD_BUTTON_CLICKED, store?.AuthStore, {})
    if (!response.didCancel && response.assets?.length) {
      const imageData = response.assets[0]
      const imageResponse = {
        ...imageData,
        size: imageData.fileSize,
        name: imageData.fileName,
      }
      pickFileHandler(imageResponse)
    }
  }

  const fileHandler = (response: [DocumentPickerResponse]) => {
    console.log('file response', response)
    trackEventCleverTap(TRACK_EVENTS.KYC_ALT_UPLOAD_BUTTON_CLICKED, store?.AuthStore, {})
    if (response.length) {
      const pickedFile = response[0]
      pickFileHandler(pickedFile)
    }
  }

  const onSubmitHandler = async () => {
    trackEventCleverTap(
      isHardBannedState ? TRACK_EVENTS.KYC_ALT_DOC_CONFIRMED_CLICKED : TRACK_EVENTS.KYC_CONSENT_CONFIRM_CLICKED,
      store?.AuthStore,
      {},
    )
    setLoading(true)
    let payload = {}
    if (isHardBannedState) {
      const fileType = getFileType(pickedFile)
      const docType = selectedOption.value
      const fileName = `${userId}_${docType}_${new Date().getTime()}.${fileType}`
      payload = {
        urlPayload: {
          front_file_name: fileName,
        },
        frontImagePayload: {
          uri: pickedFile.uri,
        },
        verifyPayload: {
          support_doc_type: selectedOption.value,
          workflow: kycActiveWorkflow,
        },
      }
    } else {
      payload = {
        verifyPayload: {
          state: selectedOption.label,
          workflow: kycActiveWorkflow,
        },
      }
    }
    const status = await (isHardBannedState ? processHardBannedStateDetails : processSoftBannedStateDetails)(screenId, payload)
    if (status) {
      resetState()
    }
    setLoading(false)
  }
  const disableSubmitButton = isHardBannedState ? isDefaultSelected || !pickedFile || !!fileError : isDefaultSelected || !isChecked

  const checkIfScrollEnabled = () => {
    if (consentContentHeight.current && consentHeight.current && consentContentHeight.current === consentHeight.current) {
      setIsScrolledFullContent(true)
    }
  }
  return (
    <>
      <CustomView style={styles.BannedState}>
        <CustomText style={styles.BannedStateTitle}>
          {isHardBannedState ? `Upload Additional Document` : `Select Alternative State`}
        </CustomText>
        <CustomText style={styles.BannedStateSubtitle}>
          {isHardBannedState
            ? `The submitted document(s) have details belonging to a restricted state. To proceed further, you must provide additional documents.`
            : `The submitted document(s) have details belonging to a restricted state. However, you can provide us with your consent and proceed to experience our platform.`}
        </CustomText>

        <TouchableWithoutFeedback onPress={() => setShowSelectList(true)}>
          <View style={[styles.PickerTextStyle, isDefaultSelected && styles.PlaceholderPickerStyle]}>
            <CustomText
              style={[
                styles.InputAndroidPicker,
                isHardBannedState ? styles.InputBannedPicker : isDefaultSelected && styles.PlaceholderStyle,
              ]}
            >
              {selectedOption?.label || DEFAULT_OPTION.label}
            </CustomText>
            {!isHardBannedState && <CustomImage source={images['image_kyc_arrow_down']} style={styles.ArrowIcon} />}
          </View>
        </TouchableWithoutFeedback>

        {!isDefaultSelected && (
          <>
            {isHardBannedState ? (
              <>
                {pickedFile ? (
                  <CustomView style={[styles.UploadStyle, styles.PickedFileStyle]}>
                    <CustomText numberOfLines={1} style={styles.UploadFileText} ellipsizeMode="middle">
                      {pickedFile.name}
                    </CustomText>
                    <CustomTouchableOpacity
                      onPress={() => {
                        setIsPickDocumentVisible(true)
                      }}
                    >
                      <CustomText style={styles.UploadAgainText}>Upload again</CustomText>
                    </CustomTouchableOpacity>
                  </CustomView>
                ) : (
                  <CustomTouchableOpacity
                    style={styles.UploadStyle}
                    onPress={() => {
                      setIsPickDocumentVisible(true)
                    }}
                  >
                    <CustomImage source={images['image_kyc_upload_icon']} style={styles.UploadIcon} />
                    <CustomText style={styles.UploadText}>Upload</CustomText>
                  </CustomTouchableOpacity>
                )}

                {fileError && <CustomText style={styles.ErrorText}>{fileError}</CustomText>}

                <CustomView style={styles.SupportedStyle}>
                  <CustomImage source={images['image_kyc_info_icon']} style={styles.SupportedInfoIcon} />
                  <CustomText style={styles.SupportedText}>Supported file types - .pdf, .jpg, .jpeg, .png, .heic.</CustomText>
                </CustomView>

                <CustomView style={styles.SupportedStyle}>
                  <CustomImage source={images['image_kyc_info_icon']} style={styles.SupportedInfoIcon} />
                  <CustomText style={styles.SupportedText}>{`Maximum upload size is ${maxFileSize} MB`}</CustomText>
                </CustomView>
              </>
            ) : (
              <CustomView style={styles.ConsentContainer}>
                <CustomView style={styles.ConsentBox}>
                  <CustomScrollView
                    contentContainerStyle={styles.ConsentScroll}
                    scrollEventThrottle={16}
                    onLayout={(event) => {
                      const { height } = event.nativeEvent.layout
                      consentHeight.current = Math.round(height)
                      // console.log('event.nativeEvent.layout', event.nativeEvent.layout)
                      checkIfScrollEnabled()
                    }}
                    onContentSizeChange={(contentWidth, scrollHeight) => {
                      // console.log('scrollHeight', scrollHeight)
                      consentContentHeight.current = Math.round(scrollHeight)
                      checkIfScrollEnabled()
                    }}
                    bounces={false}
                    onScroll={({ nativeEvent }) => {
                      const paddingToBottom = 20
                      const isCloseToBottom = ({ layoutMeasurement, contentOffset, contentSize }) => {
                        return layoutMeasurement.height + contentOffset.y >= contentSize.height - paddingToBottom
                      }
                      if (!isScrolledFullContent && isCloseToBottom(nativeEvent)) {
                        setIsScrolledFullContent(true)
                      }
                    }}
                  >
                    <CustomText style={styles.ConsentText}>{consentText}</CustomText>
                  </CustomScrollView>
                  {!isScrolledFullContent && (
                    <CustomLinearGradient
                      start={{ x: 0, y: 0.9 }}
                      end={{ x: 0, y: 0.05 }}
                      style={styles.ScrollLinearGradient}
                      colors={[colors.palette.white, colors.palette.white00]}
                      pointerEvents={'none'}
                    />
                  )}

                  <CustomTouchableOpacity
                    style={[styles.CheckedRow, !isScrolledFullContent && styles.CheckedRowDisabled]}
                    disabled={!isScrolledFullContent}
                    onPress={() => {
                      trackEventCleverTap(TRACK_EVENTS.KYC_CONSENT_CHECKBOX_CHECKED, store?.AuthStore, {})
                      setIsChecked(!isChecked)
                    }}
                  >
                    <CustomImage
                      source={images[isChecked ? 'image_kyc_checked_icon' : 'image_kyc_unchecked_icon']}
                      style={[styles.CheckboxIcon, isChecked && styles.CheckedIcon]}
                    />
                    <CustomText style={styles.CheckboxText}>I assure that the information I have supplied is correct.</CustomText>
                  </CustomTouchableOpacity>
                </CustomView>
              </CustomView>
            )}

            {(selectedOption.label === ADDITIONAL_DOCS.NOTARIZED_AFFIDAVIT ||
              selectedOption.label === ADDITIONAL_DOCS.NOTARIZED_AFFIDAVIT_RENT) && (
              <CustomTouchableOpacity onPress={downloadSample} style={styles.SampleStyle}>
                <CustomImage source={images['image_kyc_download_icon']} style={styles.SampleIcon} />
                <CustomText style={styles.SampleText}>Download Sample Affidavit</CustomText>
              </CustomTouchableOpacity>
            )}
          </>
        )}

        <CustomView style={[styles.BottomAction, (isDefaultSelected || isHardBannedState) && styles.Flex1]}>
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
        prompt={isHardBannedState ? `Select Additional Document` : `Select Alternative State`}
        isVisible={!isHardBannedState && showSelectList}
        selectedValue={selectedOption?.value}
        onValueChange={(value, itemIndex) => {
          if (showSelectList) {
            onValueChange(itemIndex)
            setSelectedIndexPicker(itemIndex)
          }
          Device.isAndroid && setShowSelectList(false)
        }}
        onBackdropPress={() => setShowSelectList(false)}
        showPickerText={true}
        onPress={() => {
          onValueChange(selectedIndexPicker)
          setShowSelectList(false)
        }}
        text={selectedOption?.label || DEFAULT_OPTION.label}
      />
      <BannedStateDialog
        isVisible={isVisible}
        onClose={() => {
          trackEventCleverTap(
            isHardBannedState ? TRACK_EVENTS.KYC_UPLOAD_ALT_DOC_CLICKED : TRACK_EVENTS.KYC_GIVE_CONSENT_CLICKED,
            store?.AuthStore,
            {},
          )
          setIsVisible(false)
        }}
        isHardBannedState={isHardBannedState}
      />
      <PickDocumentDialog
        isVisible={isPickDocumentVisible}
        imageHandler={imageHandler}
        fileHandler={fileHandler}
        onClose={() => {
          setIsPickDocumentVisible(false)
        }}
      />
    </>
  )
})
