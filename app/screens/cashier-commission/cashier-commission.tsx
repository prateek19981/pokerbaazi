import React, { useCallback, useEffect, useRef, useState } from 'react'
import { FlatList, InteractionManager, Keyboard, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import debounce from 'lodash/debounce'

import { BetterInput, CardView, LinearProgress, LoadProgress, OtpModal, ScreenHeader } from '@components'
import { addCommasToNumber, convertNumberToCommasKLC, Device } from '@utils'
import { useStores } from '@models'
import { config } from '@config'

import { TdsDialog } from '../cashier-withdraw-funds/components/tds-dialog/tds-dialog'
import { styles } from './cashier-commission.styles'
import { DIALOG_STATE } from '@constants'
import TDSIcon from './assets/tds-icon.svg'
import { colors } from '@theme'
import SliderDragArrow from '../cashier-withdraw-funds/assets/slider-drag-arrow.svg'
import moment from 'moment'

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
    isTransferConfirmDialogOpen,
    perTransactionAmountLimitCommission,
    dailyTransactionAmountLimitCommission,
    dailyTransactionAmountLimitUsedCommission,
    withdrawLimits,
  } = store.WithDrawStore
  const {
    toggleShowCashierRAFPopUp,
  } = store.WalletTransactionStore
  const { showDialog, showDialogWithView } = store.ToasterStore
  const { isOTPDialogOpen, requestOtp, sendingOTP, toggleOTPDialog, otpError } = store.OtpStore

  const {
    taxableAmount = 0,
    nonTaxableAmount = 0,
    tds = 0,
    fee = 0,
  } = tdsStore

  useEffect(useCallback(() => {
    (async () => {
      await store.WithDrawStore.getWithdrawLimits(screenId)
    })()
  }, []))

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
    if (withdrawalAmount && withdrawalAmount > perTransactionAmountLimitCommission) {
      showDialogWithView({
        id: screenId,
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
        renderableView: renderPopUpForTransactionLimitExceed,
      })
      return
    }
    if (withdrawalAmount && dailyTransactionAmountLimitUsedCommission + withdrawalAmount >= dailyTransactionAmountLimitCommission) {
      showDialogWithView({
        id: screenId,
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
        renderableView: renderPopUpForDailyLimitExhaust,
      })
      return
    }
    if (withdrawalAmount) {
      showDialogWithView({
        id: screenId,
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
        renderableView: renderPopUpForGatewayFee,
      })
      return
    }
    isTransferring.current = !isWithdraw
    withdrawAmount()
  }
  const renderLimitItem = (item) => {
    return (
      <View style={styles.PopUpRowView}>
        <View style={styles.PopUpFirstColumnBoxView}>
          <Text style={styles.PopUpFirstColumnText}>{item.item.coinsGeneratedMin > 0 ? item.item.coinsGeneratedMin + '-' : 'Upto '}{item.item.coinsGeneratedMax}</Text>
        </View>
        <View style={styles.PopUpSecondColumn}>
          <Text style={styles.PopUpSecondColumnText}>{item.item.limit}</Text>
        </View>
      </View>
    )
  }
  const renderPopUpForDailyLimitExhaust = () => {
    const tomorrow = moment(new Date()).add(1, 'day').format('ll')
    return (
      <View style={styles.PopUpContent}>
        <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY}
          disabled={false}
          style={styles.PendingStatusContainer}
        >
          <View style={styles.PendingTextStatusContainer}>
            <Text style={styles.LeftTextStatus}>Pending</Text>
          </View>
        </TouchableOpacity>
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
            <Text style={styles.PopUpText1}>Daily Limit Exhausted</Text>
            <Text style={styles.PopUpText2}>You can withdraw up to {'\u20B9'}{convertNumberToCommasKLC(dailyTransactionAmountLimitCommission, false, true)} instantly every day</Text>

            <View style={styles.TableView}>
              <View style={styles.PopUpRowView}>
                <View style={styles.PopUpFirstColumnHeader}>
                  <Text style={styles.PopUpHeaderText}>Coins Generated</Text>
                </View>
                <View style={styles.PopUpSecondColumnHeader}>
                  <Text style={styles.PopUpHeaderText}>Limit</Text>
                </View>
              </View>
              {withdrawLimits && (
                <FlatList data={withdrawLimits}
                  renderItem={renderLimitItem}
                  showsVerticalScrollIndicator={false}
                  accessible={false} />
              )}
            </View>
            <View style={styles.PopUpProcessingView}>
              <Text style={styles.ProcessingByText}>Processing By</Text>
              <Text style={styles.ProcessingTimeText}>{tomorrow} 11:59 PM</Text>
            </View>
          </View>
        </View>
      </View>
    )
  }
  const renderPopUpForTransactionLimitExceed = () => {
    const tomorrow = moment(new Date()).add(1, 'day').format('ll')
    return (
      <View style={styles.PopUpContent}>
        <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY}
          disabled={false}
          style={styles.PendingStatusContainer}
        >
          <View style={styles.PendingTextStatusContainer}>
            <Text style={styles.LeftTextStatus}>Pending</Text>
          </View>
        </TouchableOpacity>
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
            <Text style={styles.PopUpText1}>Transaction Limit Exceeded</Text>
            <Text style={styles.PopUpText2}>Withdrawals more
              than {'\u20B9'}{convertNumberToCommasKLC(perTransactionAmountLimitCommission, false, true)} cannot be instant</Text>

            <View style={styles.TableView}>
              <View style={styles.PopUpRowView}>
                <View style={styles.PopUpFirstColumnHeader}>
                  <Text style={styles.PopUpHeaderText}>Coins Generated</Text>
                </View>
                <View style={styles.PopUpSecondColumnHeader}>
                  <Text style={styles.PopUpHeaderText}>Limit</Text>
                </View>
              </View>
              {withdrawLimits && (
                <FlatList data={withdrawLimits}
                  renderItem={renderLimitItem}
                  showsVerticalScrollIndicator={false}
                  accessible={false} />
              )}
            </View>
            <View style={styles.PopUpProcessingView}>
              <Text style={styles.ProcessingByText}>Processing By</Text>
              <Text style={styles.ProcessingTimeText}>{tomorrow} 11:59 PM</Text>
            </View>
          </View>
        </View>
      </View>
    )
  }
  const renderPopUpForGatewayFee = () => {
    const tomorrow = moment(new Date()).add(1, 'day').format('ll')
    return (
      <View style={styles.PopUpContent}>
        <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY}
          disabled={false}
          style={styles.PendingStatusContainer}
          // onPress={onPendingPress}
        >
          <View style={styles.PendingTextStatusContainer}>
            <Text style={styles.LeftTextStatus}>Pending</Text>
          </View>
        </TouchableOpacity>
        <View style={styles.DetailsView}>
          <View style={styles.ArrowView}>
            <View style={styles.TopOuterCircle}>
              <View style={styles.TopInnerCircle} />
            </View>
            <View style={styles.DashLine2} />
            <View style={styles.BottomOuterCircle}>
              <View style={styles.BottomInnerCircle} />
            </View>
          </View>
          <View style={styles.FeePopUpRightContainer}>
            <Text style={styles.PopUpText1}>4% Gateway Fee Applicable</Text>
            <Text style={styles.PopUpText2}>Withdrawal made from deposited amount without playing</Text>
            <View style={styles.PopUpProcessingView}>
              <Text style={styles.ProcessingByText}>Processing By</Text>
              <Text style={styles.ProcessingTimeText}>{tomorrow} 11:59 PM</Text>
            </View>
          </View>
        </View>
      </View>
    )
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
            <CardView style={styles.WithdrawLimitContainer}>
              <View style={styles.WithdrawLimitHeaderView}>
                <Text style={styles.WithdrawLimitHeadingText}>Per Transaction Limit</Text>
                <Text style={styles.WithdrawLimitText}>{convertNumberToCommasKLC(perTransactionAmountLimitCommission, false, true)}</Text>
              </View>
              <View style={styles.WithdrawLimitSlider}>
                <LinearProgress
                  width={Device.screenWidth - 50}
                  progress={0}
                  startColor={colors.palette.green0F}
                  endColor={colors.palette.greyEB}
                  limit={0}
                />
                <SliderDragArrow />
              </View>
              <View style={styles.WithdrawLimitDivider} />
              <View style={styles.WithdrawLimitHeaderView}>
                <Text style={styles.WithdrawLimitHeadingText}>Daily Limit</Text>
                <Text style={styles.WithdrawLimitText}>{convertNumberToCommasKLC(dailyTransactionAmountLimitCommission, false, true)}</Text>
              </View>
              <View style={styles.WithdrawLimitSlider}>
                <LinearProgress
                  width={Device.screenWidth - 50}
                  progress={(dailyTransactionAmountLimitUsedCommission === 0) ? 0 : (dailyTransactionAmountLimitUsedCommission / dailyTransactionAmountLimitCommission)}
                  startColor={colors.palette.green0F}
                  endColor={colors.palette.greyEB}
                  limit={dailyTransactionAmountLimitCommission}
                />
                <SliderDragArrow />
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
