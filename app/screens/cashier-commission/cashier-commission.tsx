import React, { useCallback, useEffect, useRef, useState } from 'react'
import { InteractionManager, Keyboard, ScrollView, View } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { BetterInput, CardView, CustomText, CustomTouchableOpacity, LinearProgress, LoadProgress, OtpModal, ScreenHeader } from '@components'
import { addCommasToNumber, convertNumberToCommasKLC, DATE_FORMAT, Device, transformDateTime } from '@utils'
import { DIALOG_STATE } from '@constants'
import { useStores } from '@models'
import { config } from '@config'
import { useTheme } from '@theme'
import { translate } from '@translate'

import { TdsDialog } from '../cashier-withdraw-funds/components/tds-dialog'
import TDSIcon from './assets/tds-icon.svg'

import { makeStyles } from './cashier-commission.styles'

export interface CashierCommissionProps {
  route?: any
}

const screenId = 'Cashier.Commission'

export const CashierCommission: React.FunctionComponent<CashierCommissionProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()

  const isTransferring = useRef(null)

  const [isLoading, setLoading] = useState(true)
  const [withdrawalAmount, setWithdrawalAmount] = useState('')

  const { fetchData = true } = props?.route?.params || {}

  const { kycRemainingSteps, personalInformation } = store.UserStore
  const { commission } = store.CashierStore
  const { isCommissionWithdrawEnabled, messages } = store.AppStaticConfigStore.cashierConfig || {}

  const {
    withdrawDone,
    isPostWithdrawAmountLoading,
    isWithdrawAmountLoading,
    isTDSDialogOpen,
    tdsDetails,
    isAmountTransferred,
    isTransferConfirmDialogOpen,
    perTransactionAmountLimitCommission,
    dailyTransactionAmountLimitCommission,
    dailyTransactionAmountLimitUsedCommission,
    withdrawProcessedBy,
  } = store.WithDrawStore

  const { isOTPDialogOpen, sendingOTP, otpError } = store.OtpStore

  const { taxableAmount = 0, nonTaxableAmount = 0, tds = 0, fee = 0, tdsPercent = 0 } = tdsDetails

  useEffect(() => {
    store.WithDrawStore.getWithdrawLimits()
  }, [])

  useFocusEffect(useCallback(() => {
    (async () => {
      if (fetchData) {
        setLoading(true)
        await store.UserStore.getCashierRelatedData()
        await store.CashierStore.getCashierData(true)
      }
      setLoading(false)
    })()
  }, []))

  const updateCashierData = () => {
    store.CashierStore.getCashierData()
  }

  const openTransferConfirmDialog = () => {
    store.WithDrawStore.toggleTransferConfirmDialog(false)
    store.ToasterStore.showDialog({
      status: DIALOG_STATE.FAILURE,
      header: 'accountApi.commissionTransferConfirmHeader',
      message: 'accountApi.commissionTransferConfirmMessage',
      note: null,
      buttons: [
        {
          actionText: 'OKAY',
          action: () => store.WithDrawStore.withdrawMoney(screenId, '', true, isTransferring.current),
        },
        {
          actionText: 'CANCEL',
          action: () => {},
          style: { button: styles.CancelKYCButton, text: styles.CancelKYCText },
        },
      ],
    })
  }

  const withdrawAmount = async () => {
    await store.WithDrawStore.postWithdrawAmount(withdrawalAmount, true, isTransferring.current)
  }

  const renderPopUpForTransactionLimitExceed = () => {
    return (
      <View style={styles.PopUpContent}>
        <CustomTouchableOpacity style={styles.PendingStatusContainer}>
          <View style={styles.PendingTextStatusContainer}>
            <CustomText style={styles.LeftTextStatus}>Pending</CustomText>
          </View>
        </CustomTouchableOpacity>
        <View style={styles.DetailsView}>
          <View style={styles.ArrowView}>
            <View style={styles.TopOuterCircle}>
              <View style={styles.TopInnerCircle} />
            </View>
            <View style={styles.DashLine} />
            <View style={styles.BottomOuterCircle}>
              <View style={styles.BottomInnerCircle} />
            </View>
          </View>
          <View style={styles.PopUpRightContent}>
            <CustomText style={styles.PopUpText1}>Transaction Limit Exceeded</CustomText>
            <CustomText style={styles.PopUpText2}>Withdrawals more
              than {'\u20B9'}{convertNumberToCommasKLC(perTransactionAmountLimitCommission, false, true)} cannot be
              instant</CustomText>
            <View style={styles.PopUpProcessingView}>
              <CustomText style={styles.ProcessingByText}>Processing By</CustomText>
              <CustomText style={styles.ProcessingTimeText}>{transformDateTime(withdrawProcessedBy, DATE_FORMAT.DD_MM_YYYY_hh_mm_A, DATE_FORMAT.lll) }</CustomText>
            </View>
          </View>
        </View>
      </View>
    )
  }

  const renderPopUpForDailyLimitExhaust = () => {
    return (
      <View style={styles.PopUpContent}>
        <CustomTouchableOpacity style={styles.PendingStatusContainer}>
          <View style={styles.PendingTextStatusContainer}>
            <CustomText style={styles.LeftTextStatus}>Pending</CustomText>
          </View>
        </CustomTouchableOpacity>
        <View style={styles.DetailsView}>
          <View style={styles.ArrowView}>
            <View style={styles.TopOuterCircle}>
              <View style={styles.TopInnerCircle} />
            </View>
            <View style={styles.DashLine} />
            <View style={styles.BottomOuterCircle}>
              <View style={styles.BottomInnerCircle} />
            </View>
          </View>
          <View style={styles.PopUpRightContent}>
            <CustomText style={styles.PopUpText1}>Daily Limit Exhausted</CustomText>
            <CustomText style={styles.PopUpText2}>You can withdraw up
              to {'\u20B9'}{convertNumberToCommasKLC(dailyTransactionAmountLimitCommission, false, true)} instantly
              every day</CustomText>
            <View style={styles.PopUpProcessingView}>
              <CustomText style={styles.ProcessingByText}>Processing By</CustomText>
              <CustomText style={styles.ProcessingTimeText}>{transformDateTime(withdrawProcessedBy, DATE_FORMAT.DD_MM_YYYY_hh_mm_A, DATE_FORMAT.lll)}</CustomText>
            </View>
          </View>
        </View>
      </View>
    )
  }
  const onTransaction = async (isWithdraw = false) => {
    Keyboard.dismiss()
    if (isWithdraw && withdrawalAmount && kycRemainingSteps.kycRemainingStep) {
      store.ToasterStore.showDialog({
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
        ],
      })
      return
    }
    if (isWithdraw && withdrawalAmount && Number(withdrawalAmount) > perTransactionAmountLimitCommission) {
      store.ToasterStore.showDialogWithView({
        status: DIALOG_STATE.REQUESTED,
        header: 'accountApi.dailyLimitExhaustHeading',
        style: styles.SupportMailText,
        buttons: [
          {
            actionText: 'CANCEL',
            action: () => {},
            style: { button: styles.LimitCancelKYCButton, text: styles.LimitCancelKYCText },
          },
          {
            actionText: 'PROCEED',
            action: () => {
              isTransferring.current = !isWithdraw
              withdrawAmount()
            },
            style: { button: styles.LimitProceedKYCButton },
          },
        ],
        renderCustomView: renderPopUpForTransactionLimitExceed,
      })
      return
    }
    if (isWithdraw && withdrawalAmount && dailyTransactionAmountLimitUsedCommission + Number(withdrawalAmount) > dailyTransactionAmountLimitCommission) {
      store.ToasterStore.showDialogWithView({
        status: DIALOG_STATE.REQUESTED,
        header: 'accountApi.dailyLimitExhaustHeading',
        style: styles.SupportMailText,
        buttons: [
          {
            actionText: 'CANCEL',
            action: () => {},
            style: { button: styles.LimitCancelKYCButton, text: styles.LimitCancelKYCText },
          },
          {
            actionText: 'PROCEED',
            action: () => {
              isTransferring.current = !isWithdraw
              withdrawAmount()
            },
            style: { button: styles.LimitProceedKYCButton },
          },
        ],
        renderCustomView: renderPopUpForDailyLimitExhaust,
      })
      return
    }
    isTransferring.current = !isWithdraw
    withdrawAmount()
  }

  const onOTPSubmit = (otp) => {
    otp && store.WithDrawStore.withdrawMoney(screenId, otp, true, isTransferring.current)
  }

  const otpRequest = () => {
    const payload = { 'send_for': 'withdraw' }
    !sendingOTP && store.OtpStore.requestOtp(screenId, payload)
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
      navigation.navigate('CashierTransactions', { screen: 'Commission' })
      store.WithDrawStore.toggleWithdrawDoneStatus(false)
    })
    return () => { task.cancel() }
  }

  useEffect(() => {
    if (isAmountTransferred) {
      // on success of transfer
      updateCashierData()
      setWithdrawalAmount('')
      store.WithDrawStore.toggleTransferSuccessModal(false, true)
      store.ToasterStore.showDialog({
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
    store.WithDrawStore.toggleTDSDialog(false)
    otpRequest()
  }

  const goToTdsPolicy = () => {
    navigation.navigate('BrowserView', { uri: config.TDS_POLICY, title: 'TDS policy' })
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Commission'} />
      {(isPostWithdrawAmountLoading || sendingOTP || isWithdrawAmountLoading) && (
        <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter}/>
      )}
      {isLoading ? (<LoadProgress visible={true} containerStyle={styles.Loader}/>)
        : <ScrollView keyboardShouldPersistTaps={'handled'}>
          <View style={styles.ContentContainer}>
            <View style={styles.CommissionBalanceContainer}>
              <CustomText style={styles.CommissionBalanceLabel}>Commission Balance</CustomText>
              <CustomText style={styles.CommissionBalanceText}>₹{convertNumberToCommasKLC(commission, false, true)}</CustomText>
            </View>
            <CardView style={styles.CommissionInputCard}>
              <BetterInput
                placeholder={'Amount'}
                descriptiveText={messages?.commissionEnterAmountDescription || ''}
                maxLength={Math.max(String(commission).length, 6)}
                returnKeyType={'done'}
                keyboardType={'number-pad'}
                style={styles.CommissionInput}
                placeholderStyle={styles.CommissionInputPlaceholder}
                containerStyle={styles.CommissionInputContainer}
                value={withdrawalAmount.replace(/\s/g, '')}
                placeholderY={22}
                leftIcon={<CustomText style={styles.RupeePrefixStaticText}>{'\u20B9'}</CustomText>}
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
                <CustomTouchableOpacity style={styles.TransferButton} onPress={() => onTransaction()}>
                  <CustomText style={styles.ButtonText}>{translate('cashier.transfer')}</CustomText>
                </CustomTouchableOpacity>
                {
                  isCommissionWithdrawEnabled ? (
                    <CustomTouchableOpacity style={styles.WithdrawButton} onPress={() => onTransaction(true)}>
                      <CustomText style={styles.ButtonText}>{translate('cashier.withdraw')}</CustomText>
                    </CustomTouchableOpacity>
                  ) : null
                }
              </View>
            </CardView>
            {
              isCommissionWithdrawEnabled ? (
                <CardView style={styles.WithdrawLimitContainer}>
                  <View style={styles.WithdrawLimitHeaderView}>
                    <CustomText style={styles.WithdrawLimitHeadingText}>Per Transaction Limit</CustomText>
                    <CustomText style={styles.WithdrawLimitText}>{convertNumberToCommasKLC(perTransactionAmountLimitCommission, false, true)}</CustomText>
                  </View>
                  <View style={styles.WithdrawLimitSlider}>
                    <LinearProgress
                      width={Device.screenWidth - 50}
                      progress={0}
                      startColor={colors.palette.green0F}
                      endColor={colors.palette.greyEB}
                      limit={0}
                    />
                  </View>
                  <View style={styles.WithdrawLimitDivider} />
                  <View style={styles.WithdrawLimitHeaderView}>
                    <CustomText style={styles.WithdrawLimitHeadingText}>Daily Limit</CustomText>
                    <CustomText style={styles.WithdrawLimitText}>{convertNumberToCommasKLC(dailyTransactionAmountLimitCommission, false, true)}</CustomText>
                  </View>
                  <View style={styles.WithdrawLimitSlider}>
                    <LinearProgress
                      width={Device.screenWidth - 50}
                      progress={(dailyTransactionAmountLimitUsedCommission === 0) ? 0 : (dailyTransactionAmountLimitUsedCommission / dailyTransactionAmountLimitCommission)}
                      startColor={colors.palette.green0F}
                      endColor={colors.palette.greyEB}
                      limit={dailyTransactionAmountLimitUsedCommission}
                    />
                  </View>
                </CardView>
              ) : null
            }
            {
              isCommissionWithdrawEnabled ? (
                <CardView style={styles.KycStatusContainer}>
                  <View style={styles.BalanceDetails}>
                    <CustomText style={styles.KycStatusLabel}>KYC Status</CustomText>
                    <CustomText style={[styles.KycStatusText, !kycRemainingSteps.kycRemainingStep ? styles.KYCTextGreenColor : styles.KYCTextRedColor]}>{!kycRemainingSteps.kycRemainingStep ? 'Approved' : 'Pending'}</CustomText>
                  </View>
                </CardView>
              ) : null
            }

            <CardView isTouchable={true} style={styles.TdsCardContainer} onPress={goToTdsPolicy}>
              <View style={styles.TdsCard}>
                <View style={styles.TdsPolicyLabelContainer}>
                  <TDSIcon />
                  <View style={styles.TdsPolicyTextContainer}>
                    <CustomText style={styles.TdsPolicyText}>TDS Policy</CustomText>
                    <CustomText style={styles.TdsPolicySubText}>View our TDS policy</CustomText>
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
        onClose={() => store.OtpStore.toggleOTPDialog(screenId, false)}
        isIncorrectOtp={otpError}
      />
      <TdsDialog
        show={isTDSDialogOpen}
        onClose={() => store.WithDrawStore.toggleTDSDialog(false) }
        header={'TDS Alert!'}
        data={[
          { info: 'Total Withdrawal', value: addCommasToNumber(+withdrawalAmount) },
          { info: 'Amount Eligible Without Tax', value: addCommasToNumber(nonTaxableAmount) },
          { info: 'Taxable Amount', value: addCommasToNumber(taxableAmount) },
          { info: 'Fee', value: addCommasToNumber(fee) },
          { info: 'TDS - TDS applicable on winnings', value: addCommasToNumber(tds) },
          { info: '', value: taxableAmount > 0 ? `(${tdsPercent}% of ${addCommasToNumber(taxableAmount)})` : '' },
        ]}
        buttons={[{ actionText: 'PROCEED', action: onTdsProceed, style: { button: {}, text: {} } }]}
      />
    </View>
  )
})
