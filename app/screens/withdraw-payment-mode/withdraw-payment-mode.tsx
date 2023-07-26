import React, { useEffect, useRef, useState } from 'react'
import { Keyboard, View } from 'react-native'
import { makeStyles } from './withdraw-payment-mode.styles'
import { useTheme } from '@theme'
import {
  CustomButton,
  CustomGradient,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  Divider,
  Icon,
  LinkUpiTile,
  ScreenHeader,
} from '@components'
import { observer } from 'mobx-react-lite'

import EditIcon from './assets/edit-icon.svg'
import RedCross from './assets/red-cross.svg'
import Verified from './assets/verified.svg'
import { useStores } from '@models'
import { DIALOG_STATE, KycDocStatus, KycPaymentMethods, KycScreenComponentKey, SNACKBAR_STATUS } from '@constants'
import { Device, TRACK_EVENTS, getAppInstanceId, trackEventCleverTap } from '@utils'

import { cashierConfig } from '../../models/app-static-config/static-cashier-config'

interface CashierWithdrawPaymentModeProps {
  navigation: any
  route: {
    params: {
      upiDisabled: boolean
    }
  }
}

const screenId = 'PaymentModeChange'

export const CashierWithdrawPaymentMode: React.FunctionComponent<CashierWithdrawPaymentModeProps> = observer((props) => {
  const { navigation } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const [isUpiCollapsed, setisUpiCollapsed] = useState(true)
  const [isBankCollapsed, setisBankCollapsed] = useState(true)
  const [upiError, setUpiError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [buttonDisabled, setButtonDisabled] = useState(true)
  const store = useStores()
  const { kycInfo } = store.UserStore

  const bankAccountRef = useRef(null)
  const { upiStatus, documentStatus, upi, defaultMethod, accountNumber, bankName, ifscCode } =
    kycInfo[KycScreenComponentKey.BANK]

  const verifiedUpi = upiStatus === KycDocStatus.SUCCESS ? upi : ''
  const verifiedBankAccount = documentStatus === KycDocStatus.SUCCESS ? accountNumber : ''
  const [upiValue, setUpiValue] = useState(verifiedUpi)

  const [selectedMode, setSelectedMode] = useState(defaultMethod)

  const { showWithdrawUpiBadge, withdrawalsUptoMessage, noBankAddedMessage } = store.AppStaticConfigStore?.cashierConfig || {}
  const { personalInformation } = store.UserStore
  const { firstName, lastName } = personalInformation

  const unsavedChanges = useRef(false)

  const upiDisabled = props.route.params?.upiDisabled || false

  const openDialog = (header, message, note = '', status = DIALOG_STATE.NONE, buttons = []) => {
    store.ToasterStore.showDialog({ id: screenId, status, header, message, note, buttons }, { translate: true })
  }

  const NewMode = ({ testId, selected, onPress, onCancelPress, title, subtitle, editable, showIntroducing }) => {
    const checkedIcon = selected ? 'radio-checked' : 'radio-unchecked'
    return (
      <CustomTouchableOpacity testID={testId} onPress={!editable ? onPress : null} activeOpacity={1} style={styles.ModeContainer}>
        <View style={styles.UpiMainRow}>
          <Icon name={checkedIcon} style={styles.CheckedIcon} />

          <CustomView style={styles.NewModeCenterContainer}>
            <CustomView style={styles.RowDirection}>
              <CustomText style={styles.NewModeTitle}>{title}</CustomText>
              {showIntroducing && (
                <CustomGradient colors={['#4AA4F8', '#2E669B']} style={styles.IntroducingContainer}>
                  <CustomText style={styles.IntroducingText}>Introducing UPI withdrawals</CustomText>
                </CustomGradient>
              )}
            </CustomView>
            {subtitle && <CustomText style={styles.NewModeSubtitle}>{subtitle}</CustomText>}
          </CustomView>

          {editable && (
            <CustomTouchableOpacity onPress={onCancelPress} style={styles.CancelContainer}>
              <RedCross />
              <CustomText style={styles.CancelText}>{'  '}Cancel</CustomText>
            </CustomTouchableOpacity>
          )}
        </View>
      </CustomTouchableOpacity>
    )
  }

  const DefaultMode = ({ testId, selected, onPress, onEditPress, onCancelPress, title, subtitle, editable, defaultMode, disabled }) => {
    const checkedIcon = selected ? 'radio-checked' : 'radio-unchecked'
    const isDisabled = isLoading || disabled
    return (
      <CustomView testID={testId} style={!isDisabled ? styles.ModeContainer : styles.DisabledModeContainer}>
        <View style={styles.UpiMainRow}>
          <CustomTouchableOpacity onPress={!isDisabled ? onPress : null} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Icon name={checkedIcon} style={selected ? styles.CheckedIcon : styles.UncheckedIcon} />
          </CustomTouchableOpacity>

          <CustomView style={styles.TitlesContainer}>
            <CustomText style={styles.ModeTitle}>
              {title}
              {'  '}
              {defaultMode && (
                <CustomView style={styles.DefaultTag}>
                  <CustomText style={styles.DefaultTagText}>DEFAULT</CustomText>
                </CustomView>
              )}
            </CustomText>
            {subtitle && (
              <CustomView style={styles.RowDirection}>
                <CustomText style={styles.ModeSubtitle}>{subtitle} </CustomText>
                <Verified />
              </CustomView>
            )}
          </CustomView>
          {!editable && selected && (
            <CustomTouchableOpacity
              activeOpacity={isDisabled ? 1 : 0.8}
              onPress={!isDisabled ? onEditPress : null}
              style={styles.EditContainer}
            >
              <EditIcon fill={isDark ? colors.palette.white : colors.palette.black212} />
            </CustomTouchableOpacity>
          )}
          {editable && (
            <CustomTouchableOpacity onPress={onCancelPress} style={styles.CancelContainer}>
              <RedCross />
              <CustomText style={styles.CancelText}>{'  '}Cancel</CustomText>
            </CustomTouchableOpacity>
          )}
        </View>
      </CustomView>
    )
  }

  const Mode = ({ mode, ...rest }) => {
    return mode === 'default' ? <DefaultMode {...rest} /> : <NewMode {...rest} />
  }

  const onEditSubmit = async (payload) => {
    Keyboard.dismiss()
    setIsLoading(true)
    // trackEventCleverTap(TRACK_EVENTS.KYC_BANK_DETAILS_SUBMITTED, store.AuthStore, {
    //   status: documentStatus,
    // })
    const kycResponse = await store.UserStore.verifyUpi(screenId, payload)
    if (kycResponse) {
      await store.UserStore.getKycRemainingSteps()
      store.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.SUCCESS, error: kycResponse.message }, { translate: false })
      navigation.pop()
    }
    setIsLoading(false)
  }

  const onProceed = async () => {
    trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_CHANGED_BUTTON_CLICK, store.AuthStore, {
      payment_mode: selectedMode
    }, true, true)

    let payload
    if (selectedMode === KycPaymentMethods.BANK) {
      setIsLoading(true)
      payload = {
        doc_type: 'bank',
        acc_no: accountNumber,
        ifsc_code: ifscCode,
        bank_name: bankName,
        set_default: true,
        app_instance_id: await getAppInstanceId(),
        app_type: Device.appType,
      }
    } else {
      payload = {
        doc_type: 'upi',
        upi: upiValue.toLowerCase() || verifiedUpi,
        set_default: true,
        app_instance_id: await getAppInstanceId(),
        app_type: Device.appType,
      }
    }
    onEditSubmit(payload)
  }

  const resetUpi = () => {
    setUpiValue(verifiedUpi || '')
    setUpiError('')
  }

  const onCancelbankEdit = () => {
    unsavedChanges.current = false
    bankAccountRef.current.resetForm()
    // form was not clearing off when closing collapsable View (workAround as of now)
    setTimeout(() => setisBankCollapsed(!isBankCollapsed), 0)
    // setisUpiCollapsed(true)
    if (!accountNumber) {
      setSelectedMode(defaultMethod)
    }
    setButtonDisabled(false)
  }

  const onCancelUpiEdit = () => {
    if (!verifiedUpi) {
      setSelectedMode(defaultMethod)
    }
    resetUpi()
  }

  const UpiSubtitle = verifiedUpi || withdrawalsUptoMessage
  return (
    <CustomView style={styles.Container}>
      <ScreenHeader title={'Select Payment Mode'} />

      {/* <CustomText style={styles.Heading}>Select Default Payment Mode</CustomText> */}
      {/* { UPI } */}
      <CustomView style={styles.ContentContainer}>
        <CustomView style={styles.ParentContainer}>
          {!verifiedUpi ? (
            <LinkUpiTile
              containerStyle={styles.LinkUpiContainer}
              onActionPress={() => navigation.navigate('CashierEditPaymentMode', { selectedMode: KycPaymentMethods.UPI, editing: false })}
            />
          ) : (
            <Mode
              testId={`withdraw-payment-mode-upi-${verifiedUpi ? 'default' : 'add'}`}
              mode={verifiedUpi ? 'default' : 'new'}
              title={firstName + ' ' + lastName}
              subtitle={!isUpiCollapsed ? '' : UpiSubtitle}
              borderColor={colors.palette.black212 + '1A'}
              onPress={() => {
                if (verifiedUpi) {
                  setSelectedMode(KycPaymentMethods.UPI)
                } else {
                  // setSelectedMode(KycPaymentMethods.UPI)
                  navigation.navigate('CashierEditPaymentMode', { selectedMode: KycPaymentMethods.UPI, editing: false })
                }
                setButtonDisabled(false)
              }}
              onEditPress={() => {
                navigation.navigate('CashierEditPaymentMode', { selectedMode })
              }}
              onCancelPress={() => {
                if (verifiedUpi !== upiValue) {
                  openDialog('accountApi.bankModeCancel', 'accountApi.bankModeCancelMessage', null, DIALOG_STATE.FAILURE, [
                    {
                      actionText: 'Yes',
                      action: onCancelUpiEdit,
                    },
                    {
                      actionText: 'No',
                    },
                  ])
                } else {
                  onCancelUpiEdit()
                }
              }}
              editable={!isUpiCollapsed}
              disabled={upiDisabled}
              selected={selectedMode === KycPaymentMethods.UPI}
              defaultMode={defaultMethod === KycPaymentMethods.UPI}
              showIntroducing={isUpiCollapsed && showWithdrawUpiBadge && !verifiedUpi}
            />
          )}
        </CustomView>
        <Divider style={styles.Divider} />

        {/* { Bank } */}
        <CustomView style={styles.ParentContainer}>
          <Mode
            testId={`withdraw-payment-mode-bank-${verifiedBankAccount ? 'default' : 'add'}`}
            mode={verifiedBankAccount ? 'default' : 'new'}
            title={!isBankCollapsed ? `${accountNumber ? 'Edit' : 'Enter'} Bank Details` : bankName || '+ Add Bank Account Details'}
            subtitle={!isBankCollapsed ? '' : accountNumber || noBankAddedMessage}
            borderColor={colors.palette.black212 + '1A'}
            onPress={() => {
              if (accountNumber) {
                setSelectedMode(KycPaymentMethods.BANK)
              } else {
                // setSelectedMode(KycPaymentMethods.BANK)
                navigation.navigate('CashierEditPaymentMode', { selectedMode: KycPaymentMethods.BANK, editing: false })
              }
              setButtonDisabled(false)
              resetUpi()
            }}
            onEditPress={() => {
              navigation.navigate('CashierEditPaymentMode', { selectedMode })
            }}
            onCancelPress={() => {
              if (unsavedChanges.current) {
                openDialog('accountApi.bankModeCancel', 'accountApi.bankModeCancelMessage', null, DIALOG_STATE.FAILURE, [
                  {
                    actionText: 'Yes',
                    action: onCancelbankEdit,
                  },
                  {
                    actionText: 'No',
                  },
                ])
              } else {
                onCancelbankEdit()
              }
            }}
            editable={!isBankCollapsed}
            selected={selectedMode === KycPaymentMethods.BANK}
            defaultMode={defaultMethod === KycPaymentMethods.BANK}
          />
        </CustomView>
      </CustomView>

      {defaultMethod !== selectedMode && (
        <CustomButton
          testID={'withdraw-payment-mode-change-default-button'}
          onPress={onProceed}
          title={'Proceed to Withdraw'}
          type="solid"
          isLoading={isLoading}
          style={styles.WithdrawButton}
          titleStyle={styles.WithdrawButtonText}
          disabled={isLoading || buttonDisabled}
          disabledContainerStyle={styles.ButtonDisabledContainer}
        />
      )}
    </CustomView>
  )
})
