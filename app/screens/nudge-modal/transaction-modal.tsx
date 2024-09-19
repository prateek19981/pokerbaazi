import React, { useEffect, useMemo, useRef, useState } from 'react'

import { useStores } from '@models'
import Clipboard from '@react-native-clipboard/clipboard'
import { useTheme } from '@theme'
import { View } from 'react-native'

import { Lotties, SVGS } from '@assets'
import {
  CardView,
  CustomFastText,
  CustomLinearGradient,
  CustomLottieView,
  CustomScrollView,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  Icon,
  StatusStepper,
  TransactionCtaModal
} from '@components'
import {
  DEPOSIT_TIMEOUT,
  PaymentNudgeConfig,
  PaymentStatus,
  TransactionType,
  WITHDRAW_MESSAGES,
  WithdrawalType,
  getTransactionStatusConfig,
  isInstantWithdrawDelayed,
  isTatBreached
} from '@constants'
import { useNavigation } from '@react-navigation/core'
import {
  DATE_FORMAT,
  Device,
  TRACK_EVENTS,
  formatDate,
  getDateDiffInMilliseconds,
  getMillis,
  trackCustomEventFirebase,
  trackEventCleverTap,
  transformDateTime
} from '@utils'

import moment from 'moment'
import { makeStyles } from './nudge-modal.styles'
import { RenderAmountDetails } from './render-amount-details'
export const SwipeDetailModal = ({ item, hide }) => {
  const store = useStores()
  const navigation = useNavigation()
  const { completedTxnNudgeModalData } = store.AppStateStore

  const { colors, isDark } = useTheme()

  const instantWithdrawMessages = store.AppStaticConfigStore.cashierConfig?.withdrawFlowMessages?.instant || WITHDRAW_MESSAGES
  const withdrawMessages = WITHDRAW_MESSAGES

  const styles = makeStyles(colors, isDark)
  const [showRevertModal, setShowRevertModal] = useState(false)
  const [isVisibleRevertModal, setIsVisibleRevertModal] = useState(false)

  const showBlur = Device.isIOS
  const revertData = useRef({ type: '', transactionId: '', transactionType: '' }).current
  const screenId = 'TransactionNudgeSheet'

  const onModalHide = () => {
    hide()
    setTimeout(() => {
      if (completedTxnNudgeModalData?.length > 0) {
        const txnidArray = completedTxnNudgeModalData.map((item) => item.txnid)

        store.CashierStore.removeTransactionIds(txnidArray)
        store.CashierStore.removeTransactionData(txnidArray)
        store.AppStateStore.setCompletedTxnNudgeModalData([])
      }

      store.AppStateStore.setNudgeModalData([])
    }, 300)
  }

  const closeRevertModal = () => {
    setIsVisibleRevertModal(false)
    setTimeout(() => {
      setShowRevertModal(false)
    }, 250)
  }
  const isNormalWithdrawTatBreached = () => {

    const txnDate = new Date(item?.feeRefundTime)
    const timeRemaining = txnDate.getTime() - Date.now()
    return timeRemaining <= 0
  }
  const getInfoMessage = () => {

    if (isPending && withdrawalType === WithdrawalType.INSTANT) {
      return item.isFraud
        ? withdrawMessages.instant.fraudProcessing
        : item?.discountAppliedOnFeeAmount > 0
          ? item?.isRefunded
            ? isTatBreached(item?.createdDate) ? withdrawMessages.instant.tatBreached : instantWithdrawMessages.feeRefunded
            : instantWithdrawMessages.fee
          : isInstantWithdrawDelayed(item?.feeRefundTime) ? withdrawMessages.instant.noFeeAfter10min : instantWithdrawMessages.noFee
    } else if (isPending && withdrawalType === WithdrawalType.NORMAL) {
      return item?.paymentStatus === PaymentStatus.PENDING
        ? item.isFraud
          ? withdrawMessages.standard.fraudProcessing
          : isNormalWithdrawTatBreached()
            ? withdrawMessages.standard.placedTatBreached
            : withdrawMessages.standard.placed.replace('hh_mm_A_DD_MMM_YY', formatDate(item?.feeRefundTime, DATE_FORMAT.hh_mm_A_DD_MMM_YY))
        : isTatBreached(item?.updatedDate)
          ? withdrawMessages.standard.initiatedTatBreached
          : withdrawMessages.standard.initiated
    } else if (transactionType === TransactionType.WITHDRAWALS && paymentStatus === PaymentStatus.REJECTED) {
      if (withdrawalType === WithdrawalType.INSTANT) {
        return withdrawMessages.instant.failed
      } else {
        return item?.previousStatus === PaymentStatus.PENDING ? withdrawMessages.standard.rejected : withdrawMessages.standard.reversedFromBank
      }
    }
    return isPending &&
    withdrawalType === WithdrawalType.INSTANT &&
    (item?.discountAppliedOnFeeAmount === 0 || item?.isRefunded)
      ? nudgePaymentStatus.descWithoutFee
      : transactionType === TransactionType.WITHDRAWALS &&
        paymentStatus === PaymentStatus.REJECTED &&
        item?.previousStatus === PaymentStatus.PENDING
        ? nudgePaymentStatus.rejectedDesc
        : showDepositTxnId
          ? nudgePaymentStatus.descWithID
          : nudgePaymentStatus.title === 'Withdrawal In Progress'
            ? instantWithdrawMessages.fee
            : nudgePaymentStatus.desc
  }

  const onClickRevert = (item) => {
    closeRevertModal()
    onModalHide()
    revertData.type = 'cash'
    revertData.transactionId = item?.txnid
    revertData.transactionType = item?.transactionType
    trackCustomEventFirebase(TRACK_EVENTS.WITHDRAW_REVERT_REQUESTED, store.AuthStore, {
      clicked_item_text: 'REVERT',
      withdraw_transaction_id: String(revertData.transactionId)
    })
    store.WalletTransactionStore.revertTransaction(screenId, revertData.transactionType, revertData.transactionId, revertData.type, '')
  }

  const RevertButton = (
    <CardView style={[styles.BottomCTAContainer, styles.PaddingReset]}>
      {
        <CustomView style={styles.RevertContainer}>
          <CustomLinearGradient colors={[colors.palette.blueEE, colors.palette.blueF4F]} style={styles.RevertMessageContainer}>
            <CustomText style={styles.RevertMsgText}>{'Full amount will be refunded on revert'}</CustomText>
          </CustomLinearGradient>
          <CustomTouchableOpacity
            style={styles.RepeatButton}
            onPress={() => {
              setIsVisibleRevertModal(true)
              setShowRevertModal(true)
            }}
          >
            <SVGS.RepeatIcon />
            <CustomText style={styles.RepeatText}>{'Revert'}</CustomText>
          </CustomTouchableOpacity>
        </CustomView>
      }
    </CardView>
  )

  const ViewDetailButton = (item) => (
    <CardView style={styles.DetailCTAContainer}>
      {
        <CustomTouchableOpacity
          style={styles.DetailButton}
          onPress={() => {
            navigateToDetail(item)
          }}
        >
          <CustomText style={styles.DetailText}>{'View Details'}</CustomText>
        </CustomTouchableOpacity>
      }
    </CardView>
  )

  const standardTimeout = (processedDate, currentDate): boolean => processedDate <= currentDate

  const navigateToDetail = (item) => {
    const statusConfig = getTransactionStatusConfig(
      item?.transactionType,
      item?.paymentStatus,
      item?.transactionType === TransactionType.DEPOSIT ? 'Deposit' : 'Withdraw'
    )
    const transaction = { ...item }
    transaction.subTypeKey = item?.transactionType === TransactionType.DEPOSIT ? 'Deposit' : 'Withdraw'
    transaction.date = item?.createdDate
    transaction.transId = item?.txnid
    transaction.balance = item?.amount
    transaction.txnType = item?.transactionType
    transaction.status = transaction?.paymentStatus?.toUpperCase()
    transaction.withdrawType = item?.processType
    transaction.feeDeducted = item?.discountAppliedOnFeeAmount

    navigation.navigate('CashierTransactionDetails', {
      transaction,
      transactionType: transaction?.transactionType as TransactionType,
      statusConfig,
      status: transaction?.paymentStatus?.toUpperCase(),
      amount: transaction?.amount,
      onRevert: () => onClickRevert(item),
      feeRefundTime: item?.feeRefundTime
    })
  }

  const paymentStatus = item?.paymentStatus?.toLowerCase()
  const isReverted = paymentStatus === PaymentStatus.REVERTED

  const isPending = paymentStatus === PaymentStatus.PENDING || paymentStatus === PaymentStatus.IN_PROCESS
  const isFailed =
    paymentStatus === PaymentStatus.FAILED ||
    paymentStatus === PaymentStatus.REJECTED ||
    paymentStatus === PaymentStatus.REFUND_INITIATED ||
    paymentStatus === PaymentStatus.REFUND_SUCCESS
  const isSuccess = paymentStatus === PaymentStatus.SUCCESS
  const transactionType = item?.transactionType
  const withdrawalType = item?.processType
  const date = item?.createdDate
  const updatedDate = item?.updatedDate
  const [isCopied, setCopied] = useState(false)
  const timer = useRef(null)
  const transactionDate = transformDateTime(date, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss, DATE_FORMAT.DD_MMM_YYYY)
  const transactionTime = transformDateTime(date, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss, DATE_FORMAT.hh_mm_A)
  const transactionDateAndTime = `${transactionDate} ${transactionTime}`

  const transactionUpdatedDate = transformDateTime(updatedDate, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss, DATE_FORMAT.DD_MMM_YYYY)
  const transactionUpdatedTime = transformDateTime(updatedDate, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss, DATE_FORMAT.hh_mm_A)
  const transactionUpdatedDateAndTime = `${transactionUpdatedDate} ${transactionUpdatedTime}`

  const processedStandardDate = moment(date).endOf('day').add(17, 'hours')
  const transactionTimeout = standardTimeout(processedStandardDate, new Date())

  const nudgePaymentStatus = {
    ...PaymentNudgeConfig[`${paymentStatus}_${transactionType}_${withdrawalType}`]
    // desc: PaymentNudgeConfig[paymentStatus]?.desc?.replace('__AMOUNT__', convertNumberToCommasKLC(pendingTransaction.amount)),
  }

  const paymentButtonsDebounce = store.AppStaticConfigStore.cashierConfig?.paymentButtonsDebounce || 1000

  const stopTimer = () => {
    clearInterval(timer.current)
    timer.current = null
  }
  const copiedTimer = useRef(null)
  const [currentTimestamp, setCurrentTimeStamp] = useState(Date.now())
  useEffect(() => {
    if (
      (isPending && withdrawalType === WithdrawalType.INSTANT && !item?.isRefunded) ||
      (isPending && transactionType === TransactionType.DEPOSIT)
    ) {
      timer.current = setInterval(() => {
        setCurrentTimeStamp(Date.now())
      }, 1000)
    } else {
      stopTimer()
    }

    return () => {
      stopTimer()
    }
  }, [])
  const depositTimeout = store.AppStaticConfigStore?.cashierConfig?.depositTimeout || DEPOSIT_TIMEOUT

  const { time, transactionTimedOut, totalSecondsRemaining } = useMemo(() => {
    const timestamp = Math.max(Date.now(), currentTimestamp - 1000)
    const startedTime = Number(getMillis(item?.createdDate))
    const remainingTime =
      item?.transactionType === TransactionType.DEPOSIT
        ? depositTimeout - (timestamp - startedTime)
        : item?.transactionType === TransactionType.WITHDRAWALS
          ? getDateDiffInMilliseconds(timestamp, item?.feeRefundTime)
          : 0
    const totalSecondsRemaining = Math.max(Math.round(remainingTime / 1000), 0)
    const seconds = Math.max(totalSecondsRemaining % 60, 0)
    const minutes = Math.max(Math.floor(totalSecondsRemaining / 60), 0)
    const time = `${String(minutes).padStart(2, '0')} : ${String(seconds).padStart(2, '0')}`
    const transactionTimedOut = totalSecondsRemaining <= 0
    return { time, transactionTimedOut, totalSecondsRemaining }
  }, [item, currentTimestamp])

  useEffect(() => {
    if (transactionTimedOut && item?.transactionType === TransactionType.DEPOSIT && isPending) {
      store.CashierStore.forceFailPayment(item.txnid)
    }
  }, [transactionTimedOut])

  const showTimerComponent =
    (isPending && withdrawalType === WithdrawalType.INSTANT && +item?.discountAppliedOnFeeAmount && !item?.isRefunded && totalSecondsRemaining > 0) ||
    (isPending && transactionType === TransactionType.DEPOSIT)

  const onCopyTransactionIdPress = () => {
    trackEventCleverTap(TRACK_EVENTS.REF_COPIED, store?.AuthStore, {
      source: transactionType
    })
    if (copiedTimer.current) {
      clearTimeout(copiedTimer.current)
    }
    Clipboard.setString(String(item?.paymentGatewayTxnId))
    setCopied(true)
    copiedTimer.current = setTimeout(() => {
      setCopied(false)
    }, 3000)
  }

  const showDepositTxnId = isFailed && transactionType === TransactionType.DEPOSIT && item?.paymentGatewayTxnId
  return (
    <CustomTouchableOpacity onPress={onModalHide} activeOpacity={1} style={styles.parentView}>
      <CustomTouchableOpacity activeOpacity={1} style={[styles.Container, showBlur && styles.ContainerBlur]}>
        <View style={styles.ModalContainer}>
          <CustomScrollView>
            <View onStartShouldSetResponder={() => true}>
              <View style={styles.Header}>
                <View style={styles.Nudge} />
              </View>
              {isReverted
                ? (
                  <SVGS.WithdrawFeeRefundNew style={styles.RevertedIcon} />
                )
                : (
                  <CustomLottieView
                    style={isSuccess ? styles.SuccessLottieView : styles.LottieView}
                    source={
                      isSuccess ? Lotties.CashierPaymentSuccess : isFailed ? Lotties.CashierPaymentFailed : Lotties.CashierPaymentPending
                    }
                    loop={true}
                    autoPlay={true}
                  />
                )}
              <CustomFastText style={styles.PaymentStatusText}>
                {transactionType === TransactionType.WITHDRAWALS &&
                paymentStatus === PaymentStatus.REJECTED &&
                item?.previousStatus === PaymentStatus.PENDING
                  ? nudgePaymentStatus.rejectedTitle
                  : nudgePaymentStatus.title}
              </CustomFastText>
              <CustomFastText style={styles.PaymentDateText}>{transactionDateAndTime}</CustomFastText>
              {transactionType === TransactionType.WITHDRAWALS && withdrawalType !== WithdrawalType.INSTANT && !isReverted
                ? (
                  <StatusStepper
                    transactionTimeout={transactionTimeout}
                    previousStatus={item?.previousStatus}
                    paymentStatus={item?.paymentStatus}
                    processedDate={item?.feeRefundTime}
                  />
                )
                : null}
              {(isPending && withdrawalType === WithdrawalType.INSTANT) ||
              (withdrawalType === WithdrawalType.NORMAL && isPending) ||
              (isPending && transactionType === TransactionType.DEPOSIT) ||
              isFailed ||
              isReverted
                ? (
                  <View
                    style={[
                      styles.pendingMsgParentContainer,
                      isFailed
                        ? { backgroundColor: colors.palette.red213 }
                        : isReverted
                          ? { backgroundColor: colors.palette.green195 }
                          : { backgroundColor: colors.palette.orange242 }
                    ]}
                  >
                    <View style={[styles.AlignStart, showTimerComponent ? styles.Width75 : styles.Width100]}>
                      {showDepositTxnId && (
                        <View style={styles.DepositIdContainer}>
                          <CustomText style={styles.FailedTxnID}>Transaction ID: {item?.paymentGatewayTxnId}</CustomText>
                          <CustomTouchableOpacity activeOpacity={1} onPress={onCopyTransactionIdPress} style={styles.CopyButtonContainer}>
                            <SVGS.CopyIcon color={isCopied ? colors.palette.primaryColor : colors.palette.gre7A7} />
                            {isCopied && <CustomText style={styles.CopiedText}>{'COPIED '}</CustomText>}
                          </CustomTouchableOpacity>
                        </View>
                      )}
                      {showDepositTxnId && (
                        <View style={styles.DashContainer}>
                          {Array(40)
                            .fill(0)
                            .map((_, i) => (
                              <View key={`dash-${i}`} style={styles.Dash} />
                            ))}
                        </View>
                      )}

                      <CustomText style={[styles.pendingMsgText, showTimerComponent ? styles.LeftAlignText : {}]}>
                        {getInfoMessage()}

                        {isReverted ? '\n' + transactionUpdatedDateAndTime : ''}
                      </CustomText>
                    </View>
                    {showTimerComponent && (
                      <CustomView style={styles.Timer}>
                        <CustomText style={styles.TimerText}>{time}</CustomText>
                      </CustomView>
                    )}
                  </View>
                )
                : null}
              <RenderAmountDetails
                transaction={item}
                isReverted={isReverted}
                isFailed={isFailed}
                isSuccess={isSuccess}
                isPending={isPending}
              />
              {transactionType === TransactionType.WITHDRAWALS &&
                withdrawalType === WithdrawalType.NORMAL &&
                paymentStatus === PaymentStatus.PENDING &&
                !item.isFraud && (
                <View>
                  <CustomTouchableOpacity onPress={() => navigateToDetail(item)} style={styles.ViewDetailContainer}>
                    <CustomText style={styles.ViewDetailText}>View Details</CustomText>
                    <Icon name={'more-arrow'} size={12} color={colors.palette.black80} />
                  </CustomTouchableOpacity>
                </View>
              )}
            </View>
          </CustomScrollView>

          {transactionType === TransactionType.WITHDRAWALS &&
          withdrawalType === WithdrawalType.NORMAL &&
          paymentStatus === PaymentStatus.PENDING &&
          !item.isFraud
            ? RevertButton
            : ViewDetailButton(item)}

          {showRevertModal && (
            <TransactionCtaModal
              tag={'CashierTransactionRevertDialogue'}
              isVisible={isVisibleRevertModal}
              closeModal={closeRevertModal}
              message={'Do you really want to revert this transaction?'}
              onCancel={closeRevertModal}
              cancelText={'No'}
              onProceed={() => {
                onClickRevert(item)
              }}
              proceedText={'Yes'}
              debounceDelay={paymentButtonsDebounce}
            />
          )}
        </View>
      </CustomTouchableOpacity>
    </CustomTouchableOpacity>
  )
}
