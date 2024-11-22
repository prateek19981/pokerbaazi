import React, { useCallback, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import {
  CustomButton,
  CustomImage,
  CustomLinearGradient,
  CustomPicker,
  CustomScrollView,
  CustomText,
  CustomTouchableOpacity,
  CustomView
} from '@components'
import { useTheme } from '@theme'

import { makeStyles } from './soft-banned-state.styles'
import { DATE_FORMAT, Device, formatDate, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { TouchableWithoutFeedback, View } from 'react-native'
import { useStores } from '@models'
import { getImage } from '@assets'

const screenId = 'banned-state'

export const SoftBannedState: React.FC = observer(() => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()
  const { kycDocDetails, processSoftBannedStateDetails, states, kycActiveWorkflow, reKycDocDetails, reKycStatus, reKycWorkflow, reKycCount } = store.UserStore
  const { address } = reKycStatus ? reKycDocDetails : kycDocDetails
  const workFlow = reKycStatus ? reKycWorkflow : kycActiveWorkflow
  const DEFAULT_OPTION = { label: 'Select State', value: 'default' }
  const items = states

  const [selectedOption, setSelectedOption] = useState(DEFAULT_OPTION)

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
    .replaceAll('[Customer\'s Selected State]', `${selectedOption.label}`)
    .replaceAll('[Customer\'s Name]', address.name)

  const [selectedIndexPicker, setSelectedIndexPicker] = useState(0)
  const [showSelectList, setShowSelectList] = useState(false)
  const [isChecked, setIsChecked] = useState(false)
  const [isScrolledFullContent, setIsScrolledFullContent] = useState(false)
  const [isLoading, setLoading] = useState(false)
  const consentHeight = useRef(null)
  const consentContentHeight = useRef(null)

  const resetState = (): void => {
    setIsChecked(false)
    setIsScrolledFullContent(false)
  }

  const onValueChange = useCallback((index) => {
    const itemObj = items?.[index] || {}
    setSelectedOption(itemObj)
    resetState()
    trackEventCleverTap(TRACK_EVENTS.KYC_ALTERNATIVE_STATE_SELECTED, store?.AuthStore, {
      alternative_state: itemObj.label,
      kyc_type: reKycStatus ? 'rekyc' : 'new',
      rekyc_count: reKycCount
    })
  }, [])

  const isDefaultSelected = selectedOption.label === DEFAULT_OPTION.label

  const onSubmitHandler = async (): Promise<void> => {
    trackEventCleverTap(TRACK_EVENTS.KYC_CONSENT_CONFIRM_CLICKED, store?.AuthStore, {
      kyc_type: reKycStatus ? 'rekyc' : 'new',
      rekyc_count: reKycCount
    })
    setLoading(true)
    const payload = { verifyPayload: { state: selectedOption.label, workflow: workFlow } }
    const status = await processSoftBannedStateDetails(screenId, payload)
    if (status) {
      resetState()
    }
    setLoading(false)
  }
  const disableSubmitButton = isDefaultSelected || !isChecked

  const checkIfScrollEnabled = (): void => {
    if (consentContentHeight.current && consentHeight.current && consentContentHeight.current === consentHeight.current) {
      setIsScrolledFullContent(true)
    }
  }

  const handleSelectOpen = (): void => setShowSelectList(true)
  const onPickerValueChange = (value, itemIndex): void => {
    if (showSelectList) {
      onValueChange(itemIndex)
      setSelectedIndexPicker(itemIndex)
    }
    Device.isAndroid && setShowSelectList(false)
  }

  const onScrollLayout = (event): void => {
    const { height } = event.nativeEvent.layout
    consentHeight.current = Math.round(height)
    checkIfScrollEnabled()
  }

  const onScrollContentChange = (contentWidth, scrollHeight): void => {
    consentContentHeight.current = Math.round(scrollHeight)
    checkIfScrollEnabled()
  }

  const handleOnScroll = ({ nativeEvent }): void => {
    const paddingToBottom = 20
    const isCloseToBottom = ({ layoutMeasurement, contentOffset, contentSize }): boolean => layoutMeasurement.height + contentOffset.y >= contentSize.height - paddingToBottom
    if (!isScrolledFullContent && isCloseToBottom(nativeEvent)) {
      setIsScrolledFullContent(true)
    }
  }

  const onSelectCheckbox = (): void => {
    trackEventCleverTap(TRACK_EVENTS.KYC_CONSENT_CHECKBOX_CHECKED, store?.AuthStore, {
      kyc_type: reKycStatus ? 'rekyc' : 'new',
      rekyc_count: reKycCount
    })
    setIsChecked(!isChecked)
  }

  return (
    <>
      <CustomView style={styles.BannedState}>
        <CustomText style={styles.BannedStateTitle}>{'Select Alternative State'}</CustomText>
        <CustomText style={styles.BannedStateSubtitle}>
          {'The submitted document(s) have details belonging to a restricted state. However, you can provide us with your consent and proceed to experience our platform.'}
        </CustomText>

        <TouchableWithoutFeedback onPress={handleSelectOpen}>
          <View style={[styles.PickerTextStyle, isDefaultSelected && styles.PlaceholderPickerStyle]}>
            <CustomText style={[styles.InputAndroidPicker, isDefaultSelected && styles.PlaceholderStyle]}>
              {selectedOption?.label || DEFAULT_OPTION.label}
            </CustomText>
            <CustomImage source={getImage('image_kyc_arrow_down')} style={styles.ArrowIcon} />
          </View>
        </TouchableWithoutFeedback>

        {!isDefaultSelected && (
          <>
            <CustomView style={styles.ConsentContainer}>
              <CustomView style={styles.ConsentBox}>
                <CustomScrollView
                  contentContainerStyle={styles.ConsentScroll}
                  scrollEventThrottle={16}
                  onLayout={onScrollLayout}
                  onContentSizeChange={onScrollContentChange}
                  bounces={false}
                  onScroll={handleOnScroll}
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
                  onPress={onSelectCheckbox}
                >
                  <CustomImage
                    source={getImage(isChecked ? 'image_kyc_checked_icon' : 'image_kyc_unchecked_icon')}
                    style={[styles.CheckboxIcon, isChecked && styles.CheckedIcon]}
                  />
                  <CustomText style={styles.CheckboxText}>I assure that the information I have supplied is correct.</CustomText>
                </CustomTouchableOpacity>
              </CustomView>
            </CustomView>
          </>
        )}

        <CustomView style={[styles.BottomAction, isDefaultSelected && styles.Flex1]}>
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
        prompt={'Select Alternative State'}
        isVisible={showSelectList}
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
    </>
  )
})
