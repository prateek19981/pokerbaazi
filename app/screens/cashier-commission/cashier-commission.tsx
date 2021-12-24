import React, { useCallback, useEffect, useRef, useState } from 'react'
import { InteractionManager, Keyboard, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import debounce from 'lodash/debounce'

import { BetterInput, CardView, LoadProgress, OtpModal, ScreenHeader } from '@components'
import { addCommasToNumber, convertNumberToCommasKLC } from '@utils'
import { useStores } from '@models'
import { config } from '@config'

import { TdsDialog } from '../cashier-withdraw-funds/components/tds-dialog/tds-dialog'
import { styles } from './cashier-commission.styles'
import { DIALOG_STATE } from '@constants'
import TDSIcon from './assets/tds-icon.svg'

export interface CashierCommissionProps {
  route?: any
}

const screenId = 'Cashier.Commission'

export const CashierCommission: React.FunctionComponent<CashierCommissionProps> = observer((props) => {
  const store = useStores()
  const isTransferring = useRef(null)
  const navigation = useNavigation()
  const [isLoading, setLoading] = useState(true)
  const [withdrawalAmount, setWithdrawalAmount] = useState('')
  const { fetchData = true } = props?.route?.params || {}

  const {
    kycRemainingSteps,
    personalInformation
  } = store.UserStore
  const { CashierStore } = store
  const {
    getCashierData
  } = store.CashierStore

  const {
    postWithdrawAmount,
    updateAmountToWithDraw,
    withdrawMoney,
    withdrawDone,
    toggleWithdrawDoneStatus,
    isPostWithdrawAmountLoading,
    isWithdrawAmountLoading,
    isTDSDialogOpen,
    toggleTDSDialog,
    tdsStore,
    toggleTransferSuccessModal,
    isAmountTransferred,
    toggleTransferConfirmDialog,
    isTransferConfirmDialogOpen
  } = store.WithDrawStore
  const {
    toggleShowCashierRAFPopUp,
  } = store.WalletTransactionStore
  const { showDialog } = store.ToasterStore
  const { isOTPDialogOpen, requestOtp, sendingOTP, toggleOTPDialog, otpError } = store.OtpStore

  const {
    taxableAmount = 0,
    nonTaxableAmount = 0,
    tds = 0,
    fee = 0,
  } = tdsStore

  useFocusEffect(useCallback(() => {
    (async () => {
      if (fetchData) {
        setLoading(true)
        await store.UserStore.getCashierRelatedData(screenId)
        await store.CashierStore.getCashierData(screenId, true)
      }
      setLoading(false)
    })()
  }, []))

  const updateCashierData = () => {
    getCashierData(screenId)
  }

  const openTransferConfirmDialog = () => {
    toggleTransferConfirmDialog(false)
    showDialog({
      id: screenId,
      status: DIALOG_STATE.FAILURE,
      header: 'accountApi.commissionTransferConfirmHeader',
      message: 'accountApi.commissionTransferConfirmMessage',
      note: null,
      buttons: [
        {
          actionText: 'OKAY',
          action: () => {
            withdrawMoney(screenId, '', true, isTransferring.current)
          },
        },
        {
          actionText: 'CANCEL',
          action: () => {},
          style: { button: styles.CancelKYCButton, text: styles.CancelKYCText },
        },
      ]
    })
  }

  const withdrawAmount = debounce(async () => {
    await updateAmountToWithDraw(withdrawalAmount)
    await postWithdrawAmount(screenId, true, isTransferring.current)
  }, 500)

  const onTransaction = async (isWithdraw = false) => {
    Keyboard.dismiss()
    if (isWithdraw && withdrawalAmount && kycRemainingSteps.kycRemainingStep) {
      showDialog({
        id: screenId,
        status: DIALOG_STATE.FAILURE,
        header: 'accountApi.kycPendingHeader',
        message: 'accountApi.kycPendingMessage',
        note: null,
        buttons: [
          {
            actionText: 'PROCEED',
            action: () => { navigation.navigate('DrawerKycWrapper') },
          },
          {
            actionText: 'CANCEL',
            action: () => {},
            style: { button: styles.CancelKYCButton, text: styles.CancelKYCText },
          },
        ]
      })
      return
    }
    isTransferring.current = !isWithdraw
    withdrawAmount()
  }

  const onOTPSubmit = (otp) => {
    otp && withdrawMoney(screenId, otp, true, isTransferring.current)
  }

  const otpRequest = () => {
    const payload = { 'send_for': 'withdraw' }
    !sendingOTP && requestOtp(screenId, payload)
  }

  useEffect(() => {
    if (isTransferConfirmDialogOpen) {
      openTransferConfirmDialog()
    }
  }, [isTransferConfirmDialogOpen])

  const onWithdrawDone = () => {
    const task = InteractionManager.runAfterInteractions(() => {
      setWithdrawalAmount('')
      updateCashierData()
      toggleShowCashierRAFPopUp(true)
      navigation.navigate('CashierTransactions', { screen: 'Commission' })
      toggleWithdrawDoneStatus(false)
    })
    return () => { task.cancel() }
  }

  useEffect(() => {
    if (isAmountTransferred) {
      // on success of transfer
      updateCashierData()
      setWithdrawalAmount('')
      toggleTransferSuccessModal(false, true)
      showDialog({
        id: screenId,
        status: DIALOG_STATE.NONE,
        header: 'accountApi.transferAmountSuccessHeader',
        message: 'accountApi.transferAmountSuccessMessage',
      })
    }
  }, [isAmountTransferred])

  useEffect(() => {
    if (withdrawDone) {
      onWithdrawDone()
    }
  }, [withdrawDone])

  const onTdsProceed = () => {
    toggleTDSDialog(false)
    otpRequest()
  }

  const goToTdsPolicy = () => {
    navigation.navigate('BrowserView', { uri: config.STATIC_SCREENS.TDS_POLICY, title: 'TDS policy' })
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Commission'} />
      {(isPostWithdrawAmountLoading || sendingOTP || isWithdrawAmountLoading) && (
        <View style={styles.AbsoluteCenter}>
          <LoadProgress visible={true}/>
        </View>
      )}
      {isLoading ? (<View style={styles.Loader}><LoadProgress visible={true} /></View>)
        : <ScrollView keyboardShouldPersistTaps={'handled'}>
          <View style={styles.ContentContainer}>
            <View style={styles.CommissionBalanceContainer}>
              <Text style={styles.CommissionBalanceLabel}>Commission Balance</Text>
              <Text style={styles.CommissionBalanceText}>₹{convertNumberToCommasKLC(CashierStore.commission, false, true)}</Text>
            </View>
            <CardView style={styles.CommissionInputCard}>
              <BetterInput
                placeholder={'Amount'}
                descriptiveText={'You can either withdraw all with 5% tds or transfer to poker wallet'}
                maxLength={Math.max(String(CashierStore.commission).length, 6)}
                returnKeyType={'done'}
                keyboardType={'number-pad'}
                style={styles.CommissionInput}
                placeholderStyle={styles.CommsionInputPlaceholder}
                containerStyle={styles.CommissionInputContainer}
                value={withdrawalAmount.replace(/\s/g, '')}
                placeholderY={22}
                leftIcon={<Text style={styles.RupeePrefixStaticText}>{'\u20B9'}</Text>}
                onChangeText={text => {
                  if (/^\d*$/.test(text)) {
                    setWithdrawalAmount(text)
                  }
                }}
                onSubmitEditing={() => {
                  Keyboard.dismiss()
                }}
              />
              <View style={styles.CommissionButtonContainer}>
                <TouchableOpacity
                  onPress={async () => await onTransaction()}
                  activeOpacity={config.BUTTON_ACTIVE_OPACITY}
                  style={styles.TransferButton}
                >
                  <Text style={styles.ButtonText}>TRANSFER</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={async () => await onTransaction(true)}
                  activeOpacity={config.BUTTON_ACTIVE_OPACITY}
                  style={styles.WithdrawButton}
                >
                  <Text style={styles.ButtonText}>WITHDRAW</Text>
                </TouchableOpacity>
              </View>
            </CardView>
            <CardView style={styles.KycStatusContainer}>
              <View style={ styles.BalanceDetails }>
                <Text style={styles.KycStatusLabel}>KYC Status</Text>
                <Text style={[styles.KycStatusText, !kycRemainingSteps.kycRemainingStep ? styles.KYCTextGreenColor : styles.KYCTextRedColor]}>{!kycRemainingSteps.kycRemainingStep ? 'Approved' : 'Pending'}</Text>
              </View>
            </CardView>
            <CardView isTouchable={true} style={styles.TdsCardContainer} onPress={goToTdsPolicy}>
              <View style={styles.TdsCard}>
                <View style={styles.TdsPolicyLabelContainer}>
                  <TDSIcon/>
                  <View style={styles.TdsPolicyTextContainer}>
                    <Text style={styles.TdsPolicyText}>TDS Policy</Text>
                    <Text style={styles.TdsPolicySubText}>View our TDS policy</Text>
                  </View>
                </View>
                <View style={styles.ArrowContainer}>
                  <View style={styles.Arrow} />
                </View>
              </View>
            </CardView>
          </View>
        </ScrollView>}
      <OtpModal
        enabled={isOTPDialogOpen[screenId]}
        phoneNo={String(personalInformation.mobile)}
        email={personalInformation.email}
        onOTPSubmit={onOTPSubmit}
        onResend={otpRequest}
        onClose={() => { toggleOTPDialog(screenId, false) }}
        isIncorrectOtp={otpError}
      />
      <TdsDialog
        show={isTDSDialogOpen}
        onClose={() => { toggleTDSDialog(false) }}
        header={'TDS Alert!'}
        data={[
          { info: 'Total Withdrawal', value: addCommasToNumber(+withdrawalAmount) },
          { info: 'Amount Eligible Without Tax', value: addCommasToNumber(nonTaxableAmount) },
          { info: 'Taxable Amount', value: addCommasToNumber(taxableAmount) },
          { info: 'Fee', value: addCommasToNumber(fee) },
          { info: 'TDS - TDS applicable on winnings', value: addCommasToNumber(tds) },
          { info: '', value: taxableAmount > 0 ? `(5% of ${addCommasToNumber(taxableAmount)})` : '' }
        ]}
        buttons={[{ actionText: 'PROCEED', action: onTdsProceed, style: { button: {}, text: {} } }]}
      />
    </View>
  )
})
