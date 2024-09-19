import React, { useEffect, useMemo, useRef, useState } from 'react'
import { TouchableWithoutFeedback, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import {
  CustomFastText,
  CustomImage,
  CustomPicker,
  CustomText,
  CustomTouchableOpacity,
  DatePicker,
  Icon,
  LoadProgress,
  OtpDialogRg,
  ScreenHeader
} from '@components'
import { getImage } from '@assets'
import { useStores } from '@models'
import { colors } from '@theme'
import { addWithDate, DATE_FORMAT, Device, formatDate, openResponsibleGamingTermsAndConditions, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { RESPONSIBLE_GAMING_URL_CONSTANTS } from '@constants'
import { PokerBreakRevertNudge } from '../../components/poker-break-revert-nudge'
import { makeStyles } from './poker-break.style'
import RgInfoModal from '../../components/rg-info-modal/rg-info-modal'
import { POKER_BREAK_DEFAULT_OPTION, CUSTOM } from '@constants'
import { useNavigation } from '@react-navigation/native'

const dateFormatToShown = (date): string => formatDate(date, DATE_FORMAT.DD_MMMM_YYYY)

const minDate = new Date()
const maxDate = new Date(minDate)
maxDate.setDate(minDate.getDate() + 90)

export const PokerBreak = observer(() => {
  const store = useStores()
  const styles = makeStyles(colors)

  const navigation = useNavigation()

  const [isDatePicked, setIsDatePicked] = useState(false)
  const [showDatePicker, setShowDatePicker] = useState(false)
  const [show, setShow] = useState(false)
  const [showConfirmModal, setShowConfirmModal] = useState(0)
  const [isInfoModalVisible, setIsInfoModalVisible] = useState(false)

  const {
    pokerBreakOptionList,
    selectedOption,
    selfExclusionDate,
    getPokerBreakData,
    updateSelectedOption,
    pokerBreakEndTime,
    updateSelfExclusionDate,
    postPokerBreakData,
    isLoading,
    updateIsLoading,
    isRevertEnabled,
    pokerBreakStatus,
    setRgStatus
  } = store.ResponsibleGamingStore.PokerBreakStore
  const isRevertEnable = isRevertEnabled
  const isPokerBreak = pokerBreakStatus
  const items = pokerBreakOptionList.map(({ label, value }) => ({ label, value }))

  const onDatePicked = useRef(() => {
    setShowDatePicker(false)
    setIsDatePicked(true)
  }).current

  const onBackDropOrCancelDatePicker = useRef(() => {
    setShowDatePicker(false)
    setIsDatePicked(false)
    updateSelectedOption(POKER_BREAK_DEFAULT_OPTION)
  }).current

  const onCloseSelectPicker = (): void => {
    setShowDatePicker(selectedOption.value === CUSTOM)
    setIsDatePicked(selectedOption.value === CUSTOM)
  }

  const onValueChange = (itemValue, index): void => {
    const { label, value } = items?.[index] || {}
    setIsDatePicked(label === CUSTOM)
    label && updateSelectedOption({ label, value })
    Device.isAndroid && setShowDatePicker(value === CUSTOM)
  }

  const onSubmitOtp = async (otp: string): Promise<{ errorMessage?: string; error: boolean }> =>
    await postPokerBreakData(formatDate(selfExclusionDate, DATE_FORMAT.YYYY_MM_DD), otp, isPokerBreak)

  useEffect(() => {
    ;(async () => {
      updateIsLoading(true)
      await getPokerBreakData()
      updateSelectedOption(POKER_BREAK_DEFAULT_OPTION)
      updateIsLoading(false)
      return (): void => {
        updateSelectedOption(POKER_BREAK_DEFAULT_OPTION)
      }
    })()
  }, [])

  const openTermsAndConditions = (): void => {
    trackEventCleverTap(TRACK_EVENTS.RG_TERMS_CONDITION_CLICKED, store.AuthStore, { source: 'rg-poker-break' })
    openResponsibleGamingTermsAndConditions(RESPONSIBLE_GAMING_URL_CONSTANTS.pokerBreak, navigation)
  }

  const dateTillExclusion = useMemo(() => {
    let tillDate = ''
    if (selectedOption.value.includes('_')) {
      const [amount, unit] = selectedOption.label.split(' ')
      tillDate = addWithDate(null, amount, unit, DATE_FORMAT.YYYY_MM_DD)
    } else if (isDatePicked) {
      tillDate = dateFormatToShown(selfExclusionDate)
    }
    return tillDate
  }, [selectedOption, selfExclusionDate])

  const getDropDownText = (): string => {
    if (isPokerBreak) return 'Break Active'
    return selectedOption.value === CUSTOM && isDatePicked
      ? dateTillExclusion || 'Custom'
      : selectedOption.label || POKER_BREAK_DEFAULT_OPTION.label
  }

  const isButtonDisabled = isPokerBreak || !selectedOption.value || (selectedOption.value === CUSTOM && !dateTillExclusion)

  return (
    <View style={styles.Container}>
      <ScreenHeader
        title={'Poker Break'}
        rightComponent={
          <CustomTouchableOpacity
            onPress={() => {
              trackEventCleverTap(TRACK_EVENTS.RG_HEADER_INFO_ICON_CLICKED, store.AuthStore, { source: 'rg-poker-break' })
              setIsInfoModalVisible(true)
            }}
          >
            <CustomImage style={styles.HeaderIcon} source={getImage('rg_info_icon')} />
          </CustomTouchableOpacity>
        }
      />
      {isLoading
        ? (
          <LoadProgress visible />
        )
        : (
          <View>
            <View style={styles.CardView}>
              <CustomText style={styles.HeaderText}>Select Duration</CustomText>
              <TouchableWithoutFeedback
                onPress={() => {
                  if (!isPokerBreak) setShow(true)
                }}
              >
                <View style={[styles.PickerTextStyle, styles.PlaceholderPickerStyle]}>
                  <CustomText style={[styles.InputPicker, !isButtonDisabled && styles.selectedText]}>{getDropDownText()}</CustomText>
                  <Icon name={'table-arrow-down'} size={12} color={colors.palette.grey646} />
                </View>
              </TouchableWithoutFeedback>
              {dateTillExclusion && (
                <CustomFastText style={styles.DescriptionText}>
                  {`You will be restricted from playing till ${dateTillExclusion}`}
                </CustomFastText>
              )}
              <CustomTouchableOpacity
                disabled={isButtonDisabled}
                style={isButtonDisabled ? styles.ButtonDisabled : styles.Button}
                onPress={() => {
                  setShowConfirmModal(1)
                }}
              >
                <CustomFastText style={styles.ButtonText}>{'Get OTP & Self Exclude'}</CustomFastText>
              </CustomTouchableOpacity>
              <CustomText style={styles.FooterText}>
                {'By clicking Self Exclude, I confirm my self-exclusion and I acknowledge that I am 18 years of age or older and agree to'}
                <CustomText
                  style={styles.TermsText}
                  onPress={openTermsAndConditions}
                  suppressHighlighting={true}
                >
                  {' PokerBaazi’s Terms & conditions '}
                </CustomText>
                of responsible gaming
              </CustomText>
            </View>
            {isPokerBreak && (
              <PokerBreakRevertNudge
                isRevertEnable={isRevertEnable}
                onRevertPress={() => {
                  setShowConfirmModal(2)
                }}
                expiringOn={pokerBreakEndTime}
                timerEndHandler={() => {
                  setRgStatus(false, '')
                }}
              />
            )}
          </View>
        )}

      <>
        <DatePicker
          date={selfExclusionDate || new Date()}
          showPicker={showDatePicker}
          onDateChange={updateSelfExclusionDate}
          onDone={onDatePicked}
          minDate={minDate}
          maxDate={maxDate}
          onBackDropOrCancel={onBackDropOrCancelDatePicker}
        />
        <CustomPicker
          items={items || []}
          done={'Done'}
          prompt={'Select'}
          isVisible={show}
          selectedValue={selectedOption.value}
          onValueChange={(value, itemIndex) => {
            onValueChange(value, itemIndex)
            Device.isAndroid && setShow(false)
          }}
          onBackdropPress={() => setShow(false)}
          pickerStyles={styles.pickerStyles}
          showPickerText={true}
          onPress={() => {
            onCloseSelectPicker()
            setShow(false)
          }}
          text={selectedOption.label}
        />
      </>
      {showConfirmModal != 0 && <OtpDialogRg
        screenId='rg-poker-break'
        title={showConfirmModal === 2 ? 'Want to revert Poker Break?' : 'Want to enable Poker Break?'}
        isVisible={showConfirmModal != 0}
        onModalHide={() => setShowConfirmModal(0)}
        placeHolders={{
          heading: showConfirmModal === 2  ? 'Poker Break Removed Successfully' : 'Your Poker Break has been set successfully!',
          subHeading: ''
        }}
        submitOtp={onSubmitOtp}
        limitChangesComponent={
          <CustomText style={styles.DialogText}>
            {isPokerBreak
              ? 'I hereby agree to play responsibly, use the responsible gaming features and acknowledge the financial risks involved in poker. To proceed confirm via OTP.'
              : 'By enabling Poker Break, you’ll self-exclude yourself from gameplay on all PokerBaazi platforms for your selected duration. To proceed confirm via OTP.'}
          </CustomText>
        }
      />}
      <RgInfoModal
        headerImage={getImage('poker_break_info_icon')}
        title="Poker Break"
        subTitle="Poker Break is a feature that temporarily blocks your gameplay on PokerBaazi for your chosen duration."
        isVisible={isInfoModalVisible}
        onModalHide={() => setIsInfoModalVisible(false)}
      />
    </View>
  )
})
