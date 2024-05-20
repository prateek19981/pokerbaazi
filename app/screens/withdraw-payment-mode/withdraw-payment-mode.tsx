import React, { useRef, useState } from 'react'
import { Keyboard, View } from 'react-native'
import { makeStyles } from './withdraw-payment-mode.styles'
import { useTheme } from '@theme'
import {
  CustomButton,
  CustomLinearGradient,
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
import { ACCOUNT_STATUS, DIALOG_STATE, KYC_PAYMENT_METHODS } from '@constants'
import { Device, TRACK_EVENTS, getAppInstanceId, trackEventCleverTap } from '@utils'
import { UnderVerificationBadge } from '../../components/under-verification-badge'
import { config } from '@config'
import ErrorInfoIcon from '../cashier-withdraw-funds-v2/assets/error-info-icon.svg'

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
  const [isUpiCollapsed,] = useState(true)
  const [isBankCollapsed, setisBankCollapsed] = useState(true)
  const [, setUpiError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [buttonDisabled, setButtonDisabled] = useState(true)
  const store = useStores()
  const { account } = store.UserStore

  const bankAccountRef = useRef(null)
  const { upiStatus, bankStatus: documentStatus, upi, defaultMethod, accountNumber, bankName, ifscCode, bankUpdate, upiUpdate, invalidBank } = account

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
                <CustomLinearGradient colors={['#4AA4F8', '#2E669B']} style={styles.IntroducingContainer}>
                  <CustomText style={styles.IntroducingText}>Introducing UPI withdrawals</CustomText>
                </CustomLinearGradient>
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

  const DefaultMode = ({ testId, selected, onPress, onEditPress, onCancelPress, title, subtitle, editable, defaultMode, disabled, isUnderVerification }) => {
    const checkedIcon = selected ? 'radio-checked' : 'radio-unchecked'
    const isDisabled = isLoading || disabled
    return (
      <CustomTouchableOpacity testID={testId} style={!isDisabled ? styles.ModeContainer : styles.DisabledModeContainer} onPress={!isDisabled ? onPress : null} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
        <View style={styles.UpiMainRow}>
          <View>
            <Icon name={checkedIcon} style={selected ? styles.CheckedIcon : styles.UncheckedIcon} />
          </View>

          <CustomView style={styles.TitlesContainer}>
            <CustomView style={styles.ModeTitleContainer}>
              <CustomText style={styles.ModeTitle}>{title}</CustomText>
              {defaultMode && (
                <CustomView style={styles.DefaultTag}>
                  <CustomText style={styles.DefaultTagText}>DEFAULT</CustomText>
                </CustomView>
              )}
            </CustomView>
            {subtitle && (
              <CustomView style={styles.RowDirection}>
                <CustomText style={styles.ModeSubtitle}>{subtitle} </CustomText>
                <Verified />
              </CustomView>
            )}
          </CustomView>
          {isUnderVerification && (
            <UnderVerificationBadge />
          )}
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
      </CustomTouchableOpacity>
    )
  }

  const Mode = ({ mode, ...rest }) => {
    return mode === 'default' ? <DefaultMode {...rest} /> : <NewMode {...rest} />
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
    trackEventCleverTap(TRACK_EVENTS.PAYMENT_MODE_CHANGED_BUTTON_CLICK, store.AuthStore, {
      payment_mode: selectedMode
    }, true, true)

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

  const isUpiUnderVerification = ACCOUNT_STATUS.PENDING === upiStatus
  const isBankUnderVerification = ACCOUNT_STATUS.PENDING === documentStatus

  const isUpiUpdatePending = upiStatus === ACCOUNT_STATUS.SUCCESS && upiUpdate.upiStatus === ACCOUNT_STATUS.PENDING
  const isBankUpdatePending = documentStatus === ACCOUNT_STATUS.SUCCESS && bankUpdate.bankStatus === ACCOUNT_STATUS.PENDING

  const UpiSubtitle = verifiedUpi || withdrawalsUptoMessage
  const bankModeTitle = verifiedBankAccount ? bankName ? (bankName + ' ') : '' : '+ Add Bank Account Details'
  return (
    <CustomView style={styles.Container}>
      <ScreenHeader title={'Select Payment Mode'} />

      {/* { UPI } */}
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
              title={firstName + ' ' + lastName}
              subtitle={!isUpiCollapsed ? '' : UpiSubtitle}
              borderColor={colors.palette.black212 + '1A'}
              onPress={() => {
                if (isUpiUnderVerification) {
                  store.ToasterStore.showDialog({
                    status: DIALOG_STATE.REQUESTED,
                    header: 'cashier.upiStatusPending',
                    message: 'cashier.upiStatusPendingDescription',
                    buttons: [{ actionText: 'Okay', action: () => null }],
                    dynamicValues: { "message": { '__SUPPORT_MAIL__': config.SUPPORT_CONFIG.EMAIL_ID } },
                  })
                } else if (verifiedUpi) {
                  setSelectedMode(KYC_PAYMENT_METHODS.UPI)
                } else {
                  navigation.navigate('CashierEditPaymentMode', { selectedMode: KYC_PAYMENT_METHODS.UPI, editing: false })
                }
                setButtonDisabled(false)
              }}
              onEditPress={() => {
                if (isUpiUpdatePending) {
                  store.ToasterStore.showDialog({
                    status: DIALOG_STATE.REQUESTED,
                    header: 'cashier.upiUpdateStatusPending',
                    message: 'cashier.upiUpdateStatusPendingDescription',
                    buttons: [{ actionText: 'Okay', action: () => null }],
                    dynamicValues: { "message": { '__SUPPORT_MAIL__': config.SUPPORT_CONFIG.EMAIL_ID } },
                  })
                } else {
                  navigation.navigate('CashierEditPaymentMode', { selectedMode })
                }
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
                onPress={() => {
                  store.ToasterStore.showDialog({
                    status: DIALOG_STATE.REQUESTED,
                    header: 'cashier.upiStatusPending',
                    message: 'cashier.upiStatusPendingDescription',
                    buttons: [{ actionText: 'Okay', action: () => null }],
                    dynamicValues: { "message": { '__SUPPORT_MAIL__': config.SUPPORT_CONFIG.EMAIL_ID } },
                  })
                }}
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

        {/* { Bank } */}
        <CustomView style={styles.ParentContainer}>
          <Mode
            testId={`withdraw-payment-mode-bank-${verifiedBankAccount ? 'default' : 'add'}`}
            mode={verifiedBankAccount ? 'default' : 'new'}
            // title={verifiedBankAccount ? bankName : '+ Add Bank Account Details'}
            title={bankModeTitle}
            subtitle={verifiedBankAccount || noBankAddedMessage}
            borderColor={colors.palette.black212 + '1A'}
            onPress={() => {
              if (isBankUnderVerification) {
                store.ToasterStore.showDialog({
                  status: DIALOG_STATE.REQUESTED,
                  header: 'cashier.bankStatusPending',
                  message: 'cashier.bankStatusPendingDescription',
                  buttons: [{ actionText: 'Okay', action: () => null }],
                  dynamicValues: { "message": { '__SUPPORT_MAIL__': config.SUPPORT_CONFIG.EMAIL_ID } },
                })
              } else if (verifiedBankAccount) {
                setSelectedMode(KYC_PAYMENT_METHODS.BANK)
              } else {
                navigation.navigate('CashierEditPaymentMode', { selectedMode: KYC_PAYMENT_METHODS.BANK, editing: false })
              }
              setButtonDisabled(false)
              resetUpi()
            }}
            onEditPress={() => {
              if (isBankUpdatePending) {
                store.ToasterStore.showDialog({
                  status: DIALOG_STATE.REQUESTED,
                  header: 'cashier.bankUpdateStatusPending',
                  message: 'cashier.bankUpdateStatusPendingDescription',
                  buttons: [{ actionText: 'Okay', action: () => null }],
                  dynamicValues: { "message": { '__SUPPORT_MAIL__': config.SUPPORT_CONFIG.EMAIL_ID } },
                })
              } else {
                navigation.navigate('CashierEditPaymentMode', { selectedMode })
              }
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
            selected={selectedMode === KYC_PAYMENT_METHODS.BANK}
            defaultMode={defaultMethod === KYC_PAYMENT_METHODS.BANK}
            isUnderVerification={isBankUnderVerification}
          />
        </CustomView>
        {invalidBank && selectedMode === KYC_PAYMENT_METHODS.BANK && <CustomView style={styles.InvalidBankAccountContainer}>
          <ErrorInfoIcon />
          <CustomText style={styles.InvalidBankAccountText}>{'Invalid bank account! Change bank account to proceed'}</CustomText>
        </CustomView>}

        {isBankUpdatePending && (
          <>
            <Divider style={styles.Divider} />
            <CustomView style={styles.ParentContainer}>
              <Mode
                mode={'default'}
                title={bankUpdate.bankName}
                subtitle={bankUpdate.accountNumber}
                borderColor={colors.palette.black212 + '1A'}
                onPress={() => {
                  store.ToasterStore.showDialog({
                    status: DIALOG_STATE.REQUESTED,
                    header: 'cashier.bankStatusPending',
                    message: 'cashier.bankStatusPendingDescription',
                    buttons: [{ actionText: 'Okay', action: () => null }],
                    dynamicValues: { "message": { '__SUPPORT_MAIL__': config.SUPPORT_CONFIG.EMAIL_ID } },
                  })
                }}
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

      {(defaultMethod !== selectedMode) && !(selectedMode === KYC_PAYMENT_METHODS.BANK && invalidBank) && (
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
