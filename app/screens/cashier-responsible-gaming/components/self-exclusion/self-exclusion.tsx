import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomFastText, CustomPicker, CustomText, CustomTouchableOpacity, DatePicker, LoadProgress, OtpModal, PickerText, ScreenHeader } from '@components'
import { useStores } from '@models'
import { colors, useTheme } from '@theme'
import { addWithDate, DATE_FORMAT, Device, formatDate, openResponsibleGamingTermsAndConditions } from '@utils'
import { DIALOG_STATE, RESPONSIBLE_GAMING_URL_CONSTANTS } from '@constants'

import { makeStyles } from './self-exclusion.styles'

const CUSTOM = 'c'
export const selfExclusionScreenId = 'SelfExclusion'

const DEFAULT_OPTION = { label: 'Duration', value: '', color: colors.palette.grey57 }
const DELETE_ACCOUNT_OPTION = { label: 'Forever', value: 'f', color: colors.palette.grey57 }

const dateFormatToShown = (date) => formatDate(date, DATE_FORMAT.DD_MMMM_YYYY)

interface SelfExclusionProps {
  route?: any
}

export const SelfExclusion = observer((props: SelfExclusionProps) => {

  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { route } = props

  const buttonText = route?.params?.deleteAccount ? 'GET OTP & DELETE ACCOUNT' : 'GET OTP & SELF EXCLUDE'
  const [isDatePicked, setIsDatePicked] = useState(false)
  const [showDatePicker, setShowDatePicker] = useState(false)
  const [show, setShow] = useState(false)
  const [isLoading, setLoading] = useState(false)

  const { pokerBreakOptionList, selectedOption, selfExclusionDate, deleteAccount, isPokerBreakRequestInProgress } = store.ResponsibleGamingStore.PokerBreakStore
  const { isOTPDialogOpen, otpError } = store.OtpStore

  const isMaxDays = (date) => {
    if (selectedOption.value != CUSTOM) return false
    const updatedDate = new Date(date)
    const currentDate = new Date()
    updatedDate.setHours(0, 0, 0, 0)
    currentDate.setHours(0, 0, 0, 0)

    const differenceInDays = (updatedDate.getTime() - currentDate.getTime()) / (1000 * 60 * 60 * 24)

    return differenceInDays > 90
  }

  const { sendingOTP } = store.OtpStore
  const { personalInformation } = store.UserStore
  const items = pokerBreakOptionList.map(({ label, value }) => ({ label, value }))

  const onCloseSelectPicker = () => {
    setShowDatePicker(selectedOption.value === CUSTOM)
    setIsDatePicked(selectedOption.value === CUSTOM)
  }

  const onValueChange = useCallback((itemValue, index) => {
    const { label, value } = items?.[index] || {}
    setIsDatePicked(label === CUSTOM)
    label && store.ResponsibleGamingStore.PokerBreakStore.updateSelectedOption({ label, value })
    Device.isAndroid && setShowDatePicker(value === CUSTOM)
  }, [items])

  useEffect(() => {
    store.ResponsibleGamingStore.PokerBreakStore.updateSelectedOption(DEFAULT_OPTION)
    store.ResponsibleGamingStore.PokerBreakStore.updateDeleteAccountState(route?.params?.deleteAccount)

    return () => {
      store.ResponsibleGamingStore.PokerBreakStore.updateSelectedOption(DEFAULT_OPTION)
    }
  }, [])

  const onDatePicked = useRef(() => {
    setShowDatePicker(false)
    setIsDatePicked(true)
  }).current

  const onBackDropOrCancelDatePicker = useRef(() => {
    setShowDatePicker(false)
    setIsDatePicked(false)
    store.ResponsibleGamingStore.PokerBreakStore.updateSelectedOption(DEFAULT_OPTION)
  }).current

  const otpRequest = async () => {
    setLoading(true)
    const sentTo = personalInformation.email ? 'both' : 'mobile'
    const payload = { 'send_for': 'poker-break', 'send_to': sentTo }
    !sendingOTP && await store.OtpStore.requestOtp(selfExclusionScreenId, payload)
    setLoading(false)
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
          action: () => otpRequest(),
          style: { button: styles.CancelButton, text: styles.CancelText },
        },
        {
          actionText: 'CANCEL',
        },

      ],
    })
  }

  const dateTillExclusion = useMemo(() => {
    let tillDate = ''
    if (selectedOption.value.includes('-')) {
      const [amount, unit] = selectedOption.label.split(' ')
      tillDate = addWithDate(null, amount, unit, DATE_FORMAT.YYYY_MM_DD)
    } else if (isDatePicked) {
      tillDate = dateFormatToShown(selfExclusionDate)
    }
    return tillDate
  }, [selectedOption, selfExclusionDate])

  const isButtonDisabled = !selectedOption.value || (selectedOption.value === CUSTOM && !dateTillExclusion || isMaxDays(selfExclusionDate))

  useEffect(() => {
    store.ResponsibleGamingStore.PokerBreakStore.updateSelectedOption(deleteAccount ? DELETE_ACCOUNT_OPTION : DEFAULT_OPTION)
    if (deleteAccount) {
      store.ResponsibleGamingStore.PokerBreakStore.getPokerBreakData()
    }
    return () => {
      store.ResponsibleGamingStore.PokerBreakStore.updateSelectedOption(DEFAULT_OPTION)
    }
  }, [deleteAccount])

  return (
    <View style={styles.Container}>
      {deleteAccount ? <ScreenHeader title={'Delete Account'} /> : null}
      <CardView style={styles.CardView}>
        {!deleteAccount ? (
          <PickerText
            text={selectedOption.value === CUSTOM && isDatePicked ? dateTillExclusion || 'Custom' : selectedOption.label || DEFAULT_OPTION.label}
            style={{
              pickerView: {},
              pickerText: styles.InputAndroidPicker
            }}
            onPress={() => setShow(true)}
          />
        )
          : null}
        <CustomFastText style={isMaxDays(selfExclusionDate) ? styles.DescriptionRedText : styles.DescriptionText}>
          { dateTillExclusion ? isMaxDays(selfExclusionDate)  ? 'Date must be less than 90 days' : `You will be restricted from playing till ${dateTillExclusion}` : ''}
        </CustomFastText>
        <DatePicker
          date={selfExclusionDate || new Date()}
          showPicker={showDatePicker}
          onDateChange={store.ResponsibleGamingStore.PokerBreakStore.updateSelfExclusionDate}
          onDone={onDatePicked}
          minDate={new Date()}
          onBackDropOrCancel={onBackDropOrCancelDatePicker}
        />
        <CustomTouchableOpacity onPress={onSubmit} disabled={isButtonDisabled} style={isButtonDisabled ? styles.ButtonDisabled : styles.Button}>
          <CustomFastText style={styles.ButtonText}>{buttonText}</CustomFastText>
        </CustomTouchableOpacity>
        <CustomText style={styles.FooterText}>
          {`By clicking ${deleteAccount ? 'delete account, I' : 'self exclude, I confirm my self-exclusion and'} agree to`}
          <CustomText
            style={styles.TermsText}
            onPress={() => openResponsibleGamingTermsAndConditions(RESPONSIBLE_GAMING_URL_CONSTANTS.pokerBreak)}
            suppressHighlighting={true}
          >
            {' '}
            PokerBaazi’s Terms & Conditions{' '}
          </CustomText>
          of Responsible Gaming
        </CustomText>
      </CardView>
      {!deleteAccount ? (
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
      ) : (
        <OtpModal
          enabled={isOTPDialogOpen[selfExclusionScreenId]}
          phoneNo={String(personalInformation.mobile)}
          email={personalInformation.email}
          onOTPSubmit={store.ResponsibleGamingStore.PokerBreakStore.onOTPSubmit}
          onResend={otpRequest}
          onClose={() => store.OtpStore.toggleOTPDialog(selfExclusionScreenId, false)}
          isIncorrectOtp={otpError}
          isLoading={isPokerBreakRequestInProgress}
        />
      )}
      {isLoading ? <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter} /> : null}
    </View>
  )
})
