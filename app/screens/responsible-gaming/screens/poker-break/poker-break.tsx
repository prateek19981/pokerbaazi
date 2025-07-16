import { observer } from 'mobx-react-lite'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { TouchableWithoutFeedback, View } from 'react-native'

import { getImage } from '@assets'
import {
  CustomFastText,
  CustomImage,
  CustomPicker,
  CustomText,
  CustomTouchableOpacity,
  Icon,
  LoadProgress,
  RNDateTimePickerModal,
  ScreenHeader
} from '@components'
import { CUSTOM, POKER_BREAK_DEFAULT_OPTION, RESPONSIBLE_GAMING_URL_CONSTANTS } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { colors } from '@theme'
import { addWithDate, DATE_FORMAT, Device, formatDate, openResponsibleGamingTermsAndConditions, TIME_HANDS, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { PokerBreakRevertNudge } from '../../components/poker-break-revert-nudge'
import PokerBreakConfirmModal from '../../components/poker-break-confirm-modal/poker-break-confirm-modal'
import RgInfoModal from '../../components/rg-info-modal/rg-info-modal'
import { makeStyles } from './poker-break.style'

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
  const [isInfoModalVisible, setIsInfoModalVisible] = useState(false)
  const [showConfirmModal, setShowConfirmModal] = useState(0)

  const {
    pokerBreakOptionList,
    selectedOption,
    selfExclusionDate,
    getPokerBreakData,
    updateSelectedOption,
    pokerBreakEndTime,
    updateSelfExclusionDate,
    isLoading,
    updateIsLoading,
    isRevertEnabled,
    pokerBreakStatus,
    pokerBreakCount,
    setRgStatus,
    fetchRegisteredTournaments
  } = store.ResponsibleGamingStore.PokerBreakStore
  const isRevertEnable = isRevertEnabled
  const isPokerBreak = pokerBreakStatus
  const items = pokerBreakOptionList.map(({ label, value }) => ({ label, value }))

  const onDatePicked = useRef((date) => {
    setShowDatePicker(false)
    setIsDatePicked(true)
    updateSelfExclusionDate(date)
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

  useEffect(() => {
    (async () => {
      updateIsLoading(true)
      await getPokerBreakData()
      updateSelectedOption(POKER_BREAK_DEFAULT_OPTION)
      updateIsLoading(false)
      return (): void => {
        updateSelectedOption(POKER_BREAK_DEFAULT_OPTION)
      }
    })()
  }, [getPokerBreakData, updateIsLoading, updateSelectedOption])

  const openTermsAndConditions = (): void => {
    trackEventCleverTap(TRACK_EVENTS.RG_TERMS_CONDITION_CLICKED, store.AuthStore, { source: 'rg-poker-break' })
    openResponsibleGamingTermsAndConditions(RESPONSIBLE_GAMING_URL_CONSTANTS.pokerBreak, navigation as never)
  }

  const dateTillExclusion = useMemo(() => {
    let tillDate = ''
    if (selectedOption.value.includes('_')) {
      const [amount, unit] = selectedOption.label.split(' ')
      tillDate = addWithDate(null, Number(amount), unit as TIME_HANDS, DATE_FORMAT.YYYY_MM_DD as never)
    } else if (isDatePicked) {
      tillDate = dateFormatToShown(selfExclusionDate)
    }
    return tillDate
  }, [selectedOption, selfExclusionDate, isDatePicked])

  const getDropDownText = (): string => {
    if (isPokerBreak) return 'Break Active'
    return selectedOption.value === CUSTOM && isDatePicked
      ? dateTillExclusion || 'Custom'
      : selectedOption.label || POKER_BREAK_DEFAULT_OPTION.label
  }

  const isButtonDisabled = isPokerBreak || !selectedOption.value || (selectedOption.value === CUSTOM && !dateTillExclusion)

  const handleProceedPress = useCallback(async () => {
    try {
      updateIsLoading(true)

      let customDate = ''
      if (selectedOption.value === CUSTOM && selfExclusionDate) {
        customDate = formatDate(selfExclusionDate, DATE_FORMAT.YYYY_MM_DD)
      }

      const result = await fetchRegisteredTournaments(selectedOption.value, customDate)

      if (result.success) {
        if (result?.tournaments && result?.tournaments?.length > 0) {
          navigation.navigate('PokerBreakRegisteredTournaments')
        } else {
          setShowConfirmModal(1)
        }
      } else {
        console.error('Failed to fetch registered tournaments:', result.error)
      }
    } catch (error) {
      console.error('Error in handleProceedPress:', error)
    } finally {
      updateIsLoading(false)
    }
  }, [selectedOption, selfExclusionDate, fetchRegisteredTournaments, updateIsLoading, navigation])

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
                onPress={handleProceedPress}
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
                  {' PokerBaazi\'s Terms & conditions '}
                </CustomText>
                of responsible gaming
              </CustomText>
            </View>
            {isPokerBreak && (
              <PokerBreakRevertNudge
                isRevertEnable={isRevertEnable}
                pokerBreakCount={pokerBreakCount}
                onRevertPress={() => {
                  navigation.navigate('DeclarationBreakRevert')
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
        <RNDateTimePickerModal
          type='date'
          date={new Date()}
          customCancelButtonIOS={() => null}
          pickerContainerStyleIOS={styles.PickerContainer}
          modalStyleIOS={styles.PickerModal}
          isVisible={!!showDatePicker}
          mode='date'
          headerTextIOS={'Select Date'}
          display={Device.isIOS ? 'inline' : 'default'}
          minimumDate={minDate}
          maximumDate={maxDate}
          onConfirm={onDatePicked}
          onCancel={onBackDropOrCancelDatePicker}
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
      <PokerBreakConfirmModal setShowConfirmModal={setShowConfirmModal} showConfirmModal={showConfirmModal} isHomeScreen />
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
