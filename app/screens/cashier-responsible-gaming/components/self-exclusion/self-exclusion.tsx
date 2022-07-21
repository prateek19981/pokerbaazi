import React, { FunctionComponent, useCallback, useEffect, useState } from 'react'
import { Alert, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomPicker, CustomTouchableOpacity, DatePicker, PickerText, ScreenHeader, OtpModal } from '@components'
import { useStores } from '@models'
import { colors, useTheme } from '@theme'
import { addWithDate, DATE_FORMAT, Device, formatDate } from '@utils'

import { makeStyles } from './self-exclusion.styles'
import { DIALOG_STATE } from '@constants'

const CUSTOM = 'c'
const screenId = 'SelfExclusion'

const DEFAULT_OPTION = { label: 'Duration', value: '', color: colors.palette.grey57 }
const DELETE_ACCOUNT_OPTION = { label: 'Forever', value: 'f', color: colors.palette.grey57 }

const dateFormatToShown = (date) => formatDate(date, DATE_FORMAT.DD_MMMM_YYYY)
const dateFormatToSave = (date) => formatDate(date, DATE_FORMAT.YYYY_MM_DD)

interface SelfExclusionProps {
  route?: any
}

export const SelfExclusion: FunctionComponent<SelfExclusionProps> = observer((props) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { route } = props
  const deleteAccount = route?.params?.deleteAccount || false
  const buttonText = deleteAccount ? 'DELETE ACCOUNT' : 'GET OTP & SELF EXCLUDE'

  const [date, setDate] = useState(null)
  const [isDatePicked, setIsDatePicked] = useState(false)
  const [showDatePicker, setShowDatePicker] = useState(false)
  const [show, setShow] = useState(false)
  const [isButtonClickable, setIsButtonClickable] = useState(false)

  const rootStore = useStores()
  const {
    pokerBreakOptionList,
    selectedOption,
    updateSelectedOption,
    postPokerBreakData,
    isSelfExcluded,
    updateSelfExclusionStatus,
    isOtpVerified,
  } = rootStore.ResponsibleGamingStore.PokerBreakStore

  const isButtonDisabled = !selectedOption.value || (selectedOption.value === CUSTOM && !date)

  const authDetails = rootStore.AuthStore
  const { isOTPDialogOpen, sendingOTP, otpError, isOtpRequesting } = rootStore.OtpStore
  const { personalInformation } = rootStore.UserStore

  const items = pokerBreakOptionList.map(({ label, value }) => ({ label, value }))

  const onCloseSelectPicker = () => {
    setShowDatePicker(selectedOption.value === CUSTOM)
  }

  const onValueChange = useCallback((itemValue, index) => {
    const { label, value } = items?.[index] || {}
    setIsDatePicked(label === CUSTOM)
    label && updateSelectedOption({ label, value })
    Device.isAndroid && setShowDatePicker(value === CUSTOM)
    setIsButtonClickable(true)
  }, [items])

  useEffect(() => {
    updateSelectedOption(DEFAULT_OPTION)
    return () => {
      updateSelectedOption(DEFAULT_OPTION)
    }
  }, [])

  const onDatePicked = () => {
    setShowDatePicker(false)
    setIsDatePicked(true)
    setIsButtonClickable(true)
  }

  const onBackDropOrCancelDatePicker = () => {
    setShowDatePicker(false)
    updateSelectedOption(DEFAULT_OPTION)
    setIsButtonClickable(true)
  }

  const otpRequest = () => {
    let sentTo
    personalInformation.email ? sentTo = 'both' : sentTo = 'mobile'
    const payload = { 'send_for': 'poker-break', 'send_to': sentTo }
    !sendingOTP && rootStore.OtpStore.requestOtp(screenId, payload)
  }
  const showSuccessPopup = () => {
    rootStore.ToasterStore.showDialog({
      id: 'screenId',
      status: DIALOG_STATE.SUCCESS,
      message: 'responsibleGaming.successPokerBreakMessage',
      note: null,
      buttons: [
        {
          actionText: 'OKAY',
          action: () => {
            updateSelfExclusionStatus(false)
            authDetails.logout()
          },
        },
      ],
    })
  }

  const onSubmit = () => {
    rootStore.ToasterStore.showDialog({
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
    if (otp) {
      if (deleteAccount) {
        Alert.alert(
          "Hold on!",
          "Are you sure you want to delete your account?", [
            {
              text: "YES",
              style: "destructive",
              onPress: () => postPokerBreakData('SelfExclusion', dateFormatToSave(date), otp)
            },
            {
              text: "Cancel",
              onPress: () => null,
              style: "cancel"
            }
          ]
        )
      } else {
        postPokerBreakData('SelfExclusion', dateFormatToSave(date), otp)
      }
    }
    // otp && postPokerBreakData('SelfExclusion', dateFormatToSave(date), otp)
  }

  useEffect(() => {
    if (isSelfExcluded) {
      showSuccessPopup()
    }
  }, [isSelfExcluded])

  useEffect(() => {
    isOtpVerified && rootStore.ResponsibleGamingStore.PokerBreakStore.postPokerBreakData(screenId, dateFormatToSave(date))
  }, [isOtpVerified])

  useEffect(() => {
    if (isOtpRequesting[screenId]) {
      otpRequest()
    }
  }, [isOtpRequesting[screenId]])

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
    rootStore.ResponsibleGamingStore.PokerBreakStore.updateSelectedOption(deleteAccount ? DELETE_ACCOUNT_OPTION : DEFAULT_OPTION)
    if (deleteAccount) {
      const { getPokerBreakData } = rootStore.ResponsibleGamingStore.PokerBreakStore
      getPokerBreakData(screenId)
    }
    return () => {
      rootStore.ResponsibleGamingStore.PokerBreakStore.updateSelectedOption(DEFAULT_OPTION)
    }
  }, [deleteAccount])

  return (
    <View style={styles.Container}>
      { deleteAccount ? <ScreenHeader title={'Delete Account'} /> : null }

      <CardView style={styles.CardView}>
        {
          !deleteAccount ? (
            <PickerText
              text={(selectedOption.value === CUSTOM && isDatePicked) ? dateTillExclusion() : selectedOption.label || DEFAULT_OPTION.label}
              style={{
                pickerView: styles.InputAndroidContainer,
                pickerText: styles.InputAndroidPicker,
              }}
              onPress={() => setShow(true)}
            />
          ) : null
        }
        <Text style={styles.DescriptionText}>{valueToBeTexted()}</Text>
        <DatePicker
          date={date || new Date()}
          showPicker={showDatePicker}
          onDateChange={setDate}
          onDone={onDatePicked}
          minDate={new Date()}
          onBackDropOrCancel={onBackDropOrCancelDatePicker}
        />
        <CustomTouchableOpacity onPress={onSubmit} disabled={isButtonDisabled} style={isButtonDisabled ? styles.ButtonDisabled : styles.Button}>
          <Text style={styles.ButtonText}>{buttonText}</Text>
        </CustomTouchableOpacity>
        <Text style={styles.FooterText}>
        {`By clicking ${deleteAccount ? `delete account, I` : `self exclude, I confirm my self-exclusion and`} agree to`}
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
        onClose={() => rootStore.OtpStore.toggleOTPDialog(screenId, false)}
        isIncorrectOtp={otpError}
      />
      {
        !deleteAccount ? (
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
        ) : null}
    </View>
  )
})
