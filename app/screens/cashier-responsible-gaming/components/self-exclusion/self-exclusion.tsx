import React, { FunctionComponent, useCallback, useEffect, useState } from 'react'
import { Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomPicker, CustomTouchableOpacity, DatePicker, PickerText, OtpModal } from '@components'
import { useStores } from '@models'
import { colors, useTheme } from '@theme'
import { addWithDate, DATE_FORMAT, Device, formatDate } from '@utils'

import { makeStyles } from './self-exclusion.styles'
import { DIALOG_STATE } from '@constants'

const CUSTOM = 'c'

const DEFAULT_OPTION = { label: 'Duration', value: 'default', color: colors.palette.grey57 }

const dateFormatToShown = (date) => formatDate(date, DATE_FORMAT.DD_MMMM_YYYY)
const dateFormatToSave = (date) => formatDate(date, DATE_FORMAT.YYYY_MM_DD)

interface SelfExclusionProps {}

const screenId = 'SelfExclusion'

export const SelfExclusion: FunctionComponent<SelfExclusionProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const {
    pokerBreakOptionList,
    selectedOption,
    isSelfExcluded,
    isOtpVerified,
  } = store.ResponsibleGamingStore.PokerBreakStore
  const authDetails = store.AuthStore
  const { isOTPDialogOpen, sendingOTP, otpError, isOtpRequesting } = store.OtpStore
  const { personalInformation } = store.UserStore
  const items = pokerBreakOptionList.map(({ label, value }) => ({ label, value }))

  const [date, setDate] = useState(new Date())
  const [isDatePicked, setIsDatePicked] = useState(false)
  const [showDatePicker, setShowDatePicker] = useState(false)
  const [show, setShow] = useState(false)
  const [isButtonClickable, setIsButtonClickable] = useState(false)

  const onCloseSelectPicker = () => {
    setShowDatePicker(selectedOption.value === CUSTOM)
  }

  const onValueChange = useCallback((itemValue, index) => {
    const { label, value } = items?.[index] || {}
    setIsDatePicked(label === CUSTOM)
    label && store.ResponsibleGamingStore.PokerBreakStore.updateSelectedOption({ label, value })
    Device.isAndroid && setShowDatePicker(value === CUSTOM)
    setIsButtonClickable(true)
  }, [items])

  const onDatePicked = () => {
    setShowDatePicker(false)
    setIsDatePicked(true)
    setIsButtonClickable(true)
  }

  const onBackDropOrCancelDatePicker = () => {
    setShowDatePicker(false)
    store.ResponsibleGamingStore.PokerBreakStore.updateSelectedOption(DEFAULT_OPTION)
    setIsButtonClickable(true)
  }

  const otpRequest = () => {
    let sentTo
    personalInformation.email ? sentTo = 'both' : sentTo = 'mobile'
    const payload = { 'send_for': 'poker-break', 'send_to': sentTo }
    !sendingOTP && store.OtpStore.requestOtp(screenId, payload)
  }
  const showSuccessPopup = () => {
    store.ToasterStore.showDialog({
      id: 'screenId',
      status: DIALOG_STATE.SUCCESS,
      message: 'responsibleGaming.successPokerBreakMessage',
      note: null,
      buttons: [
        {
          actionText: 'OKAY',
          action: () => {
            store.ResponsibleGamingStore.PokerBreakStore.updateSelfExclusionStatus(false)
            authDetails.logout()
          },
        },
      ],
    })
  }

  const onSubmit = () => {
    store.ToasterStore.showDialog({
      id: 'screenId',
      status: DIALOG_STATE.REQUESTED,
      header: 'responsibleGaming.confirmPokerBreakHeader',
      message: 'responsibleGaming.confirmPokerBreakMessage',
      note: null,
      buttons: [
        {
          actionText: 'I AGREE, GET OTP',
          action: () => isButtonClickable && otpRequest(),
        },
        {
          actionText: 'CANCEL',
          style: { button: styles.CancelButton, text: styles.CancelText },
        },

      ],
    })
    // store.ResponsibleGamingStore.PokerBreakStore.postPokerBreakData('SelfExclusion', dateFormatToSave(date))
  }

  const onOTPSubmit = (otp) => {
    otp && store.ResponsibleGamingStore.PokerBreakStore.postPokerBreakData('SelfExclusion', dateFormatToSave(date), otp)
  }

  const dateTillExclusion = () => {
    let tillDate = ''
    if (selectedOption.value.includes('-')) {
      const [amount, unit] = selectedOption.label.split(' ')
      tillDate = addWithDate(null, amount, unit, DATE_FORMAT.YYYY_MM_DD)
    } else if (isDatePicked) {
      tillDate = dateFormatToShown(date)
    }
    return tillDate
  }

  const valueToBeTexted = () => {
    const tillDate = dateTillExclusion()
    return tillDate ? `You will be restricted from playing till ${tillDate}` : ''
  }

  useEffect(() => {
    if (isSelfExcluded) {
      showSuccessPopup()
    }
  }, [isSelfExcluded])

  useEffect(() => {
    isOtpVerified && store.ResponsibleGamingStore.PokerBreakStore.postPokerBreakData(screenId, dateFormatToSave(date))
  }, [isOtpVerified])

  useEffect(() => {
    if (isOtpRequesting[screenId]) {
      otpRequest()
    }
  }, [isOtpRequesting[screenId]])

  useEffect(() => {
    store.ResponsibleGamingStore.PokerBreakStore.updateSelectedOption(DEFAULT_OPTION)
    return () => {
      store.ResponsibleGamingStore.PokerBreakStore.updateSelectedOption(DEFAULT_OPTION)
    }
  }, [])

  return (
    <View style={styles.Container}>
      <CardView style={styles.CardView}>
        <PickerText
          text={(selectedOption.value === CUSTOM && isDatePicked) ? dateTillExclusion() : selectedOption.label || DEFAULT_OPTION.label}
          style={{
            pickerView: styles.InputAndroidContainer,
            pickerText: styles.InputAndroidPicker,
          }}
          onPress={() => setShow(true)} />
        <Text style={styles.DescriptionText}>{valueToBeTexted()}</Text>
        <DatePicker
          date={date}
          showPicker={showDatePicker}
          onDateChange={setDate}
          onDone={onDatePicked}
          minDate={new Date()}
          onBackDropOrCancel={onBackDropOrCancelDatePicker}
        />
        <CustomTouchableOpacity onPress={onSubmit} style={isButtonClickable ? styles.Button : styles.ButtonDisabled}>
          <Text style={styles.ButtonText}>GET OTP & SELF EXCLUDE</Text>
        </CustomTouchableOpacity>
        <Text style={styles.FooterText}>
          By clicking self exclude, I confirm my self-exclusion and agree to
          <Text style={styles.TermsText}> PokerBaazi’s Terms & Conditions </Text>
          of Responsible Gaming
        </Text>
      </CardView>
      <OtpModal
        enabled={isOTPDialogOpen[screenId]}
        phoneNo={String(personalInformation.mobile)}
        email={personalInformation.email}
        onOTPSubmit={onOTPSubmit}
        onResend={otpRequest}
        onClose={() => store.OtpStore.toggleOTPDialog(screenId, false)}
        isIncorrectOtp={otpError}
      />
      <>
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
          showPickerText={true}
          onPress={() => {
            onCloseSelectPicker()
            setShow(false)
          }}
          text={selectedOption.label}
        />
      </>
    </View>
  )
})
