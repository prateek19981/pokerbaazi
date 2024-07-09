import React, { useRef, useState } from 'react'
import { Keyboard } from 'react-native'
import { makeStyles } from './withdraw-payment-mode.styles'
import { useTheme } from '@theme'
import { CustomButton, CustomText, CustomView, Divider, LinkUpiTile, ScreenHeader } from '@components'
import { observer } from 'mobx-react-lite'
import { SVGS } from '@assets'
import { useStores } from '@models'
import { ACCOUNT_STATUS, DIALOG_STATE, KYC_PAYMENT_METHODS } from '@constants'
import { Device, getAppInstanceId, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { DefaultMode } from './components/default-mode'
import { NewMode } from './components/new-mode'
import { config } from '@config'
import { CashierWithdrawPaymentModeProps, ModeTypeProps } from './withdraw-payment-mode.props'

const screenId = 'PaymentModeChange'

export const CashierWithdrawPaymentMode: React.FunctionComponent<CashierWithdrawPaymentModeProps> = observer((props) => {
  const { navigation } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const [isUpiCollapsed] = useState(true)
  const [isBankCollapsed, setisBankCollapsed] = useState(true)
  const [, setUpiError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [buttonDisabled, setButtonDisabled] = useState(true)
  const store = useStores()
  const { account } = store.UserStore

  const bankAccountRef = useRef(null)
  const {
    upiStatus,
    bankStatus: documentStatus,
    upi,
    defaultMethod,
    accountNumber,
    bankName,
    ifscCode,
    bankUpdate,
    upiUpdate,
    invalidBank,
    upiAccountHolderName,
  } = account

  const verifiedUpi = [ACCOUNT_STATUS.SUCCESS, ACCOUNT_STATUS.PENDING].includes(upiStatus) ? upi : ''
  const verifiedBankAccount = [ACCOUNT_STATUS.SUCCESS, ACCOUNT_STATUS.PENDING].includes(documentStatus) ? accountNumber : ''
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

  const Mode = ({ mode, ...rest }: ModeTypeProps) => {
    return mode === 'default' ? <DefaultMode isLoading={isLoading} {...rest} /> : <NewMode {...rest} />
  }

  const onEditSubmit = async (payload) => {
    Keyboard.dismiss()
    setIsLoading(true)
    const kycResponse = await store.UserStore.verifyUpi(screenId, payload)
    if (kycResponse) {
      navigation.goBack()
    }
    setIsLoading(false)
  }

  const onProceed = async () => {
    trackEventCleverTap(
      TRACK_EVENTS.PAYMENT_MODE_CHANGED_BUTTON_CLICK,
      store.AuthStore,
      {
        payment_mode: selectedMode,
      },
      true,
      true,
    )

    let payload
    if (selectedMode === KYC_PAYMENT_METHODS.BANK) {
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

  const isUpiUnderVerification = ACCOUNT_STATUS.PENDING === upiStatus
  const isBankUnderVerification = ACCOUNT_STATUS.PENDING === documentStatus
  const isUpiUpdatePending = upiStatus === ACCOUNT_STATUS.SUCCESS && upiUpdate.upiStatus === ACCOUNT_STATUS.PENDING
  const isBankUpdatePending = documentStatus === ACCOUNT_STATUS.SUCCESS && bankUpdate.bankStatus === ACCOUNT_STATUS.PENDING

  const UpiSubtitle = verifiedUpi || withdrawalsUptoMessage
  const bankModeTitle = verifiedBankAccount ? (bankName ? bankName + ' ' : '') : '+ Add Bank Account Details'
  const onUpiPress = () => {
    if (isUpiUnderVerification) {
      store.ToasterStore.showDialog({
        status: DIALOG_STATE.REQUESTED,
        header: 'cashier.upiStatusPending',
        message: 'cashier.upiStatusPendingDescription',
        buttons: [{ actionText: 'Okay', action: () => null }],
        dynamicValues: { message: { __SUPPORT_MAIL__: config.SUPPORT_CONFIG.EMAIL_ID } },
      })
    } else if (verifiedUpi) {
      setSelectedMode(KYC_PAYMENT_METHODS.UPI)
    } else {
      navigation.navigate('CashierEditPaymentMode', { selectedMode: KYC_PAYMENT_METHODS.UPI, editing: false })
    }
    setButtonDisabled(false)
  }
  const onUpiEditPress = () => {
    if (isUpiUpdatePending) {
      store.ToasterStore.showDialog({
        status: DIALOG_STATE.REQUESTED,
        header: 'cashier.upiUpdateStatusPending',
        message: 'cashier.upiUpdateStatusPendingDescription',
        buttons: [{ actionText: 'Okay', action: () => null }],
        dynamicValues: { message: { __SUPPORT_MAIL__: config.SUPPORT_CONFIG.EMAIL_ID } },
      })
    } else {
      navigation.navigate('CashierEditPaymentMode', { selectedMode })
    }
  }
  const onUpiCancel = () => {
    if (verifiedUpi !== upiValue) {
      openDialog('accountApi.bankModeCancel', 'accountApi.bankModeCancelMessage', null, DIALOG_STATE.FAILURE, [
        { actionText: 'Yes', action: onCancelUpiEdit },
        { actionText: 'No' },
      ])
    } else {
      onCancelUpiEdit()
    }
  }
  const upiUpdatePress = () => {
    store.ToasterStore.showDialog({
      status: DIALOG_STATE.REQUESTED,
      header: 'cashier.upiStatusPending',
      message: 'cashier.upiStatusPendingDescription',
      buttons: [{ actionText: 'Okay', action: () => null }],
      dynamicValues: { message: { __SUPPORT_MAIL__: config.SUPPORT_CONFIG.EMAIL_ID } },
    })
  }
  const onBankPress = () => {
    if (isBankUnderVerification) {
      store.ToasterStore.showDialog({
        status: DIALOG_STATE.REQUESTED,
        header: 'cashier.bankStatusPending',
        message: 'cashier.bankStatusPendingDescription',
        buttons: [{ actionText: 'Okay', action: () => null }],
        dynamicValues: { message: { __SUPPORT_MAIL__: config.SUPPORT_CONFIG.EMAIL_ID } },
      })
    } else if (verifiedBankAccount) {
      setSelectedMode(KYC_PAYMENT_METHODS.BANK)
    } else {
      navigation.navigate('CashierEditPaymentMode', { selectedMode: KYC_PAYMENT_METHODS.BANK, editing: false })
    }
    setButtonDisabled(false)
    resetUpi()
  }
  const onBankEdit = () => {
    if (isBankUpdatePending) {
      store.ToasterStore.showDialog({
        status: DIALOG_STATE.REQUESTED,
        header: 'cashier.bankUpdateStatusPending',
        message: 'cashier.bankUpdateStatusPendingDescription',
        buttons: [{ actionText: 'Okay', action: () => null }],
        dynamicValues: { message: { __SUPPORT_MAIL__: config.SUPPORT_CONFIG.EMAIL_ID } },
      })
    } else {
      navigation.navigate('CashierEditPaymentMode', { selectedMode })
    }
  }

  const onBankCancel = () => {
    if (unsavedChanges.current) {
      openDialog('accountApi.bankModeCancel', 'accountApi.bankModeCancelMessage', null, DIALOG_STATE.FAILURE, [
        { actionText: 'Yes', action: onCancelbankEdit },
        { actionText: 'No' },
      ])
    } else {
      onCancelbankEdit()
    }
  }
  const updateBankPress = () => {
    store.ToasterStore.showDialog({
      status: DIALOG_STATE.REQUESTED,
      header: 'cashier.bankStatusPending',
      message: 'cashier.bankStatusPendingDescription',
      buttons: [{ actionText: 'Okay', action: () => null }],
      dynamicValues: { message: { __SUPPORT_MAIL__: config.SUPPORT_CONFIG.EMAIL_ID } },
    })
  }
  return (
    <CustomView style={styles.Container}>
      <ScreenHeader title={'Select Payment Mode'} />
      <CustomView style={styles.ContentContainer}>
        <CustomView style={styles.ParentContainer}>
          {!verifiedUpi ? (
            <LinkUpiTile
              containerStyle={styles.LinkUpiContainer}
              onActionPress={() => navigation.navigate('CashierEditPaymentMode', { selectedMode: KYC_PAYMENT_METHODS.UPI, editing: false })}
            />
          ) : (
            <Mode
              testId={`withdraw-payment-mode-upi-${verifiedUpi ? 'default' : 'add'}`}
              mode={verifiedUpi ? 'default' : 'new'}
              title={upiAccountHolderName || firstName + ' ' + lastName}
              subtitle={!isUpiCollapsed ? '' : UpiSubtitle}
              borderColor={colors.palette.black212 + '1A'}
              onPress={onUpiPress}
              onEditPress={onUpiEditPress}
              onCancelPress={onUpiCancel}
              disabled={upiDisabled}
              isUnderVerification={isUpiUnderVerification}
              selected={selectedMode === KYC_PAYMENT_METHODS.UPI}
              defaultMode={defaultMethod === KYC_PAYMENT_METHODS.UPI}
              showIntroducing={isUpiCollapsed && showWithdrawUpiBadge && !verifiedUpi}
            />
          )}
        </CustomView>
        <Divider style={styles.Divider} />
        {isUpiUpdatePending && (
          <>
            <CustomView style={styles.ParentContainer}>
              <Mode
                mode={'default'}
                title={upiUpdate.upiAccountHolderName || firstName + ' ' + lastName}
                subtitle={upiUpdate.upi}
                borderColor={colors.palette.black212 + '1A'}
                onPress={upiUpdatePress}
                onEditPress={() => {}}
                disabled={upiDisabled}
                isUnderVerification={true}
                selected={false}
                defaultMode={false}
                showIntroducing={false}
              />
            </CustomView>
            <Divider style={styles.Divider} />
          </>
        )}
        <CustomView style={styles.ParentContainer}>
          <Mode
            testId={`withdraw-payment-mode-bank-${verifiedBankAccount ? 'default' : 'add'}`}
            mode={verifiedBankAccount ? 'default' : 'new'}
            title={bankModeTitle}
            subtitle={verifiedBankAccount || noBankAddedMessage}
            borderColor={colors.palette.black212 + '1A'}
            onPress={onBankPress}
            onEditPress={onBankEdit}
            onCancelPress={onBankCancel}
            editable={!isBankCollapsed}
            selected={selectedMode === KYC_PAYMENT_METHODS.BANK}
            defaultMode={defaultMethod === KYC_PAYMENT_METHODS.BANK}
            isUnderVerification={isBankUnderVerification}
          />
        </CustomView>
        {invalidBank && selectedMode === KYC_PAYMENT_METHODS.BANK && (
          <CustomView style={styles.InvalidBankAccountContainer}>
            <SVGS.ErrorIcon />
            <CustomText style={styles.InvalidBankAccountText}>{'Invalid bank account! Change bank account to proceed'}</CustomText>
          </CustomView>
        )}
        {isBankUpdatePending && (
          <>
            <Divider style={styles.Divider} />
            <CustomView style={styles.ParentContainer}>
              <Mode
                mode={'default'}
                title={bankUpdate.bankName}
                subtitle={bankUpdate.accountNumber}
                borderColor={colors.palette.black212 + '1A'}
                onPress={updateBankPress}
                onEditPress={() => {}}
                editable={false}
                selected={false}
                defaultMode={false}
                isUnderVerification={true}
              />
            </CustomView>
          </>
        )}
      </CustomView>
      {defaultMethod !== selectedMode && !(selectedMode === KYC_PAYMENT_METHODS.BANK && invalidBank) && (
        <CustomButton
          testID={'withdraw-payment-mode-change-default-button'}
          onPress={onProceed}
          title={'PROCEED TO WITHDRAW'}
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
