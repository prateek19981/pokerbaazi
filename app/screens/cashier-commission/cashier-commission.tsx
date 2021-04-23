import React, { useCallback, useEffect, useRef, useState } from 'react'
import { View, Text, ScrollView, Image, Keyboard, TouchableOpacity, InteractionManager } from 'react-native'
import { observer } from "mobx-react-lite"
import { useNavigation } from "@react-navigation/native"
import { Icon, colors } from "@theme"
import { styles } from './cashier-commission.styles'
import { BetterInput, CardView, LoadProgress, OtpModal, ScreenHeader, useToaster } from '@components'

import TDSIcon from './assets/tds-icon.svg'

import { useStores } from '@models'
import { addCommasToNumber, convertNumberToCommasKLC } from '@utils'

import { URL } from '../static-screen-urls'
import { TdsDialog } from '../cashier-withdraw-funds/components/tds-dialog/tds-dialog'
import { DialogStateEnum } from '../../models/constants'

export interface CashierCommissionProps {}

const ScreenID = 'Cashier.Commission'
const BUTTON_ACTIVE_OPACITY = 0.6

export const CashierCommission: React.FunctionComponent<CashierCommissionProps> = observer((props) => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  const store = useStores()
  const isTransferring = useRef(null)

  // Pull in navigation via hook
  const navigation = useNavigation()

  const [isLoading, setIsLoading] = useState(false)
  const [withdrawalAmount, setWithdrawalAmount] = useState('')

  const {
    getKycRemainingSteps,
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
    isOTPDialogOpen,
    requestOtp,
    withdrawMoney,
    sendingOTP,
    toggleOTPDialog,
    withdrawDone,
    toggleWithdrawDoneStatus,
    isPostWithdrawAmoutLoading,
    isWithdrawAmoutLoading,
    otpError,
    openTranferConfirmDialog,
    isTDSDialogOpen,
    toggleTDSDialog,
    tdsStore,
    toggleTransferSuccessModal,
    isAmountTransfered,
    showDialog,
    toggleTranferConfirmDialog
  } = store.WithDrawStore
  const {
    tdsRequired = false,
    amount = 0,
    taxableAmount = 0,
    nonTaxableAmount = 0,
    tds = 0,
    fee = 0,
  } = tdsStore

  useToaster(ScreenID, store.WithDrawStore)

  const updateCashierData = () => {
    getCashierData(ScreenID)
  }

  const openTransferConfirmDialog = () => {
    toggleTranferConfirmDialog(false)
    showDialog(
      ScreenID, DialogStateEnum.FAILURE,
      'accountApi.commisionTransaferConfirmHeader',
      'accountApi.commisionTransaferConfirmMessage',
      null,
      [
        {
          actionText: 'OKAY',
          action: () => {
            withdrawMoney(ScreenID, '', true, isTransferring.current)
          },
        },
        {
          actionText: 'CANCEL',
          action: () => {},
          style: { button: styles.CancelKYCButton, text: styles.CancelKYCText },
        },
      ])
  }

  const onTransaction = async (isWithdraw = false) => {
    Keyboard.dismiss()
    isTransferring.current = !isWithdraw
    await updateAmountToWithDraw(withdrawalAmount)
    await postWithdrawAmount(ScreenID, true, isTransferring.current)
  }

  const onOTPSubmit = (otp) => {
    otp && withdrawMoney(ScreenID, otp, true, isTransferring.current)
  }

  const otpRequest = () => {
    !sendingOTP && requestOtp(ScreenID)
  }

  useEffect(() => {
    if (openTranferConfirmDialog) {
      openTransferConfirmDialog()
    }
  }, [openTranferConfirmDialog])

  const onWithdrawDone = () => {
    const task = InteractionManager.runAfterInteractions(() => {
      setWithdrawalAmount('')
      updateCashierData()
      navigation.navigate('CashierTransactions', { screen: 'Commission' })
      toggleWithdrawDoneStatus(false)
    })
    return () => { task.cancel() }
  }

  useEffect(() => {
    if (isAmountTransfered) {
      // on success of transfer
      updateCashierData()
      setWithdrawalAmount('')
      toggleTransferSuccessModal(false, true)
      showDialog(ScreenID, DialogStateEnum.NONE, 'accountApi.transferAmountSuccessHeader', 'accountApi.transferAmountSuccessMessage')
    }
  }, [isAmountTransfered])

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
    navigation.navigate('BrowserView', { uri: URL.TDS_POLICY, title: 'TDS policy' })
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Commission'} />
      {(isPostWithdrawAmoutLoading || sendingOTP || isWithdrawAmoutLoading) && (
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
                  onPress={() => { onTransaction() }}
                  activeOpacity={BUTTON_ACTIVE_OPACITY}
                  style={{ ...styles.Button, ...styles.TransferButton }}
                >
                  <Text style={styles.ButtonText}>TRANSFER</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => { onTransaction(true) }}
                  activeOpacity={BUTTON_ACTIVE_OPACITY}
                  style={[styles.Button, styles.WithdrawButton]}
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
                    <Text style={styles.TdsPolicySubText}>Set your deposit limits</Text>
                  </View>
                </View>
                <View style={styles.ArrowContainer}>
                  <View style={styles.Arrow} />
                </View>
              </View>
            </CardView>
          </View>
        </ScrollView>}
      {isOTPDialogOpen[ScreenID] && <OtpModal
        enabled={isOTPDialogOpen[ScreenID]}
        phoneNo={String(personalInformation.mobile)}
        email={personalInformation.email}
        onOTPSubmit={onOTPSubmit}
        onResend={otpRequest}
        onClose={() => { toggleOTPDialog(ScreenID, false) }}
        isIncorrectOtp={otpError}
      />}
      <TdsDialog
        show={isTDSDialogOpen}
        onClose={() => { toggleTDSDialog(false) }}
        header={'TDS Alert!'}
        data={[
          { info: 'Total Withdrawal', value: addCommasToNumber(+withdrawalAmount) },
          { info: 'Amount Eligible Without Tax', value: addCommasToNumber(nonTaxableAmount) },
          { info: 'Taxable Amount', value: addCommasToNumber(taxableAmount) },
          { info: 'Fee', value: addCommasToNumber(fee) },
          { info: 'TDS - On withdrawing more than 10,000 of winnings', value: addCommasToNumber(tds) },
          { info: '', value: taxableAmount > 0 ? `(5% of ${addCommasToNumber(taxableAmount)})` : '' }
        ]}
        buttons={[{ actionText: 'PROCEED', action: onTdsProceed, style: { button: {}, text: {} } }]}
      />
    </View>
  )
})
