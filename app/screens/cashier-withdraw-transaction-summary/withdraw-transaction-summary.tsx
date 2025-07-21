import React, { useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { TransactionSummary } from './components/transaction-summary'
import {
  WITHDRAW_FINAL_TIMEOUT,
  WITHDRAW_STATUS_FINAL_POLLING_INTERVAL,
  WITHDRAW_STATUS_POLLING_INTERVAL,
  WITHDRAW_TIMEOUT,
  WithdrawPaymentStatus,
  WithdrawStatusConfig
} from '@constants'

import { REDIRECTION_TYPE, TRACK_EVENTS, deeplinkNavigate, secureMobileNo, trackEventCleverTap } from '@utils'
import { StackActions, useNavigation } from '@react-navigation/native'

type WithdrawStatusResponseType = {
  paymentStatus: string
  txn_id: number
  amount: number
  update_date: ''
  tds_amount: number
  fee_amount: number
  paid_amount: number
  utr: number
  rate_of_fee_applicable: number
  withdrawal_fee_amount: number
  is_withdrawal_fee_waived: boolean
  discount_applied_on_fee_amount: number
  is_first_time_withdrawal: boolean
  rate_of_discount_applicable: number
  process_type: string
  last_status_updated_in_secs: number
}

const withdrawStatusInitialData: WithdrawStatusResponseType = {
  paymentStatus: '',
  txn_id: 0,
  amount: 0,
  update_date: '',
  paid_amount: 0,
  tds_amount: 0,
  fee_amount: 0,
  utr: 0,
  rate_of_fee_applicable: 0,
  withdrawal_fee_amount: 0,
  is_withdrawal_fee_waived: false,
  discount_applied_on_fee_amount: 0,
  is_first_time_withdrawal: false,
  rate_of_discount_applicable: 0,
  process_type: '',
  last_status_updated_in_secs: 0
}

const withdrawPendingMessageNoFee =
  'Please allow us some time as your bank server is not responding.\n\nIf the amount does not get credited to your bank account in 10 minutes, please contact customer support.'

export const WithdrawTransactionSummary = observer(() => {
  const store = useStores()
  const { lastWithdrawTxnId, isInstantWithdraw, intAmount, tdsPercentage, tdsDetails, tdsBonusWithdrawCheck } = store.WithDrawStore
  const { isNewWithdrawApi } = store.AppStaticConfigStore.cashierConfig
  const { account: bankDetails, personalInformation } = store.UserStore

  const withdrawStatusPollingInterval =
    store.AppStaticConfigStore?.cashierConfig?.withdrawStatusPollingInterval || WITHDRAW_STATUS_POLLING_INTERVAL
  const withdrawTimeout = store.AppStaticConfigStore?.cashierConfig?.withdrawTimeout || WITHDRAW_TIMEOUT
  const withdrawStatusFinalPollingInterval =
    store.AppStaticConfigStore?.cashierConfig?.withdrawStatusFinalPollingInterval || WITHDRAW_STATUS_FINAL_POLLING_INTERVAL
  const withdrawFinalTimeout = store.AppStaticConfigStore?.cashierConfig?.withdrawFinalTimeout || WITHDRAW_FINAL_TIMEOUT

  const  randomIntFromInterval = (min, max): number => Math.floor(Math.random() * (max - min + 1) + min)
  const {
    withdrawFailedMessage = '',
    withdrawPendingMessage = '',
    withdrawProcessingMessage = '',
    withdrawPlacedHeadingTitle = '',
    withdrawPlacedHeadingSubtitle = '',
    didYouKnowFacts = []
  } = store.AppStaticConfigStore?.cashierConfig || {}

  const navigation = useNavigation()

  const { taxableAmount = 0, nonTaxableAmount = 0, tds = 0, instant, normal } = tdsDetails

  const [withdrawStatusData, setWithdrawStatusData] = useState(withdrawStatusInitialData)
  const [withdrawStatus, setWithdrawStatus] = useState(WithdrawStatusConfig[WithdrawPaymentStatus.PROCESSING])

  const timer = useRef(null)
  const funFactTimer = useRef(null)
  const counter = useRef(withdrawStatusPollingInterval)
  const [enablePullDownToRefresh, setEnablePullDownToRefresh] = useState(false)
  const [rndInt, setRndInt] = useState(randomIntFromInterval(0, didYouKnowFacts.length - 1))

  const withdrawTds = isNewWithdrawApi ? isInstantWithdraw ? instant.tds : normal.tds : tds

  const withdrawNonTaxableAmount = isNewWithdrawApi  ? isInstantWithdraw ? instant.nonTaxableAmount : normal.nonTaxableAmount : nonTaxableAmount
  const withdrawTaxableAmount = isNewWithdrawApi  ? isInstantWithdraw ? instant.taxableAmount : normal.taxableAmount : taxableAmount

  const fullName =
    personalInformation.firstName &&
    `${personalInformation.firstName !== 'none' ? personalInformation.firstName : ''} ${
      personalInformation.lastName !== 'none' ? personalInformation.lastName : ''
    }`

  const onRefresh = useRef(async () => {
    if (lastWithdrawTxnId) {
      const result: WithdrawStatusResponseType = await store.PaymentStore.getWithdrawPaymentStatus(lastWithdrawTxnId)
      result && setWithdrawStatusData(result)
    }
  }).current

  const startPaymentStatusPolling = useRef((pollingInterval, timeout, shouldStartFinalPollingInterval) => {
    if (timer.current) return null
    timer.current = setInterval(async () => {
      const result: WithdrawStatusResponseType = await store.PaymentStore.getWithdrawPaymentStatus(lastWithdrawTxnId)
      result && setWithdrawStatusData(result)
      counter.current += pollingInterval
      if (counter.current > timeout) {
        setWithdrawStatus(WithdrawStatusConfig[WithdrawPaymentStatus.PENDING])
        stopPaymentStatusPolling(shouldStartFinalPollingInterval)
      }
    }, pollingInterval)
  }).current

  const stopPaymentStatusPolling = useRef((shouldStartFinalPollingInterval = false) => {
    clearInterval(timer.current)
    clearInterval(funFactTimer.current)
    funFactTimer.current = null
    timer.current = null
    counter.current = 0
    if (shouldStartFinalPollingInterval) {
      startPaymentStatusPolling(withdrawStatusFinalPollingInterval, withdrawFinalTimeout, false)
    } else {
      setEnablePullDownToRefresh(true)
    }
  }).current

  const startFunFactTimer = useRef(() => {
    funFactTimer.current = setInterval(() => {
      setRndInt(randomIntFromInterval(0, didYouKnowFacts.length - 1))
    }, 4000)
  }).current

  useEffect(() => {
    (async () => {
      if (!isInstantWithdraw) {
        setWithdrawStatus(WithdrawStatusConfig[WithdrawPaymentStatus.WITHDRAW_PLACED])
      } else if (lastWithdrawTxnId) {
        const result: WithdrawStatusResponseType = await store.PaymentStore.getWithdrawPaymentStatus(lastWithdrawTxnId)
        result && setWithdrawStatusData(result)
        if (result?.paymentStatus === WithdrawPaymentStatus.FAILED || result?.paymentStatus === WithdrawPaymentStatus.REJECTED) {
          setWithdrawStatus(WithdrawStatusConfig[WithdrawPaymentStatus.FAILED])
        } else if (result?.paymentStatus === WithdrawPaymentStatus.SUCCESS) {
          setWithdrawStatus(WithdrawStatusConfig[WithdrawPaymentStatus.SUCCESS])
        } else {
          setWithdrawStatus(WithdrawStatusConfig[WithdrawPaymentStatus.PROCESSING])
          startPaymentStatusPolling(withdrawStatusPollingInterval, withdrawTimeout, true)
          startFunFactTimer()
        }
      }
    })()
    return stopPaymentStatusPolling
  }, [])

  useEffect(() => {
    if (
      withdrawStatusData.paymentStatus === WithdrawPaymentStatus.FAILED ||
      withdrawStatusData.paymentStatus === WithdrawPaymentStatus.REJECTED
    ) {
      setWithdrawStatus(WithdrawStatusConfig[WithdrawPaymentStatus.FAILED])
    } else if (withdrawStatusData.paymentStatus === WithdrawPaymentStatus.SUCCESS) {
      setWithdrawStatus(WithdrawStatusConfig[WithdrawPaymentStatus.SUCCESS])
    }
  }, [counter.current, withdrawStatusData])

  const getWithdrawDetails = () => {
    const breakupDetails = isInstantWithdraw ? instant : normal
    const applicableFeeRate = withdrawStatusData.rate_of_fee_applicable || breakupDetails.rateOfFee
    const applicableFeeAmount = withdrawStatusData.withdrawal_fee_amount || breakupDetails.feeAmount
    let finalFeeRate = withdrawStatusData.rate_of_discount_applicable || breakupDetails.discountRateApplicableOnFee
    let finalFeeAmount = withdrawStatusData.discount_applied_on_fee_amount || breakupDetails.discountAmountApplicableOnFee
    if (
      withdrawStatusData.is_withdrawal_fee_waived ||
      (withdrawStatusData.is_first_time_withdrawal && withdrawStatusData.process_type === 'instant')
    ) {
      finalFeeRate = 0
      finalFeeAmount = 0
    }
    return {
      applicableFeeRate,
      applicableFeeAmount,
      finalFeeRate,
      finalFeeAmount,
      amount: isInstantWithdraw ? instant?.amount : normal?.amount
    }
  }

  const sendEventsOnTap = (extraParams) => {
    trackEventCleverTap(TRACK_EVENTS.WITHDRAWAL_STATUS_BUTTONS_CLICKED, store.AuthStore, extraParams, true, true)
  }

  const onPressNeedHelp = () => {
    deeplinkNavigate({ redirectionType: REDIRECTION_TYPE.CHAT_BOT })
  }

  const onBackButtonPress = () => {
    navigation.dispatch(StackActions.popToTop())
  }

  const withdrawBreakupDetails = getWithdrawDetails()

  const WithdrawScreenMessages = {
    [WithdrawPaymentStatus.PENDING]: {
      desc: withdrawBreakupDetails.finalFeeAmount > 0 ? withdrawPendingMessage : withdrawPendingMessageNoFee
    },
    [WithdrawPaymentStatus.FAILED]: {
      desc: withdrawFailedMessage
    },
    [WithdrawPaymentStatus.PROCESSING]: {
      desc: withdrawProcessingMessage
    }
  }

  const placecdInteractionDetail = withdrawStatus.type === WithdrawPaymentStatus.WITHDRAW_PLACED && {
    title: withdrawPlacedHeadingTitle ?? 'Yay! You\'re all set.',
    subtitle: withdrawPlacedHeadingSubtitle ?? 'Amount will be credited to your bank account by the end of next calendar day.',
    time: 0
  }

  const successInteractionDetail =
    withdrawStatus.type === WithdrawPaymentStatus.SUCCESS
      ? {
        title: 'WOAH! That was quick!',
        subtitle: 'Amount credited ',
        time: withdrawStatusData.last_status_updated_in_secs
      }
      : placecdInteractionDetail

  return (
    <TransactionSummary
      statusTitle={withdrawStatus.title}
      statusSubTitle={WithdrawScreenMessages[withdrawStatus.type]?.desc ?? withdrawStatus.desc}
      lottieSource={withdrawStatus.lottieSource}
      ImageSource={withdrawStatus.ImageSource}
      amount={withdrawStatusData.paid_amount || withdrawBreakupDetails.amount}
      dateTime={withdrawStatusData.update_date}
      txnId={
        (withdrawStatus.type === WithdrawPaymentStatus.FAILED || withdrawStatus.type === WithdrawPaymentStatus.REJECTED) &&
        (withdrawStatusData.txn_id || lastWithdrawTxnId)
      }
      statusType={withdrawStatus.type}
      userInteractionDetail={
        withdrawStatus.type === WithdrawPaymentStatus.PROCESSING
          ? {
            title: 'Did you know?',
            subtitle: didYouKnowFacts.length > 0 && didYouKnowFacts[rndInt],
            time: 0
          }
          : successInteractionDetail
      }
      taxes={withdrawStatusData.tds_amount || withdrawTds }
      breakup={[
        {
          info: 'TDS Exempted Limit',
          value: Math.max(0, withdrawNonTaxableAmount)
        },
        {
          info: 'Taxable Amount',
          value: withdrawTaxableAmount
        },
        {
          info: `TDS on Winnings @${tdsPercentage || 30}%`,
          value: withdrawStatusData.tds_amount || withdrawTds,
          isNegative: withdrawTds > 0 || withdrawStatusData.tds_amount > 0
        }
      ]}
      modeType={withdrawStatusData.process_type || (isInstantWithdraw ? 'instant' : 'normal')}
      withdrawBreakupDetails={withdrawBreakupDetails}
      utrNumber={withdrawStatus.type === WithdrawPaymentStatus.SUCCESS && withdrawStatusData.utr}
      bankDetails={
        bankDetails.defaultMethod === 'upi'
          ? { title: fullName, subTitle: bankDetails.upi }
          : { title: bankDetails.bankName, subTitle: secureMobileNo(bankDetails.accountNumber, 0, 4) }
      }
      isFailedTransaction={withdrawStatus.type === WithdrawPaymentStatus.FAILED || withdrawStatus.type === WithdrawPaymentStatus.REJECTED}
      enablePullDownToRefresh={withdrawStatus.type === WithdrawPaymentStatus.PENDING && enablePullDownToRefresh}
      onRefresh={onRefresh}
      sendEventsOnTap={sendEventsOnTap}
      onPressNeedHelp={onPressNeedHelp}
      requestedAmount={intAmount}
      onBackButtonPress={onBackButtonPress}
      tdsBonusWithdrawCheck={tdsBonusWithdrawCheck}
      isNewWithdrawApi={isNewWithdrawApi}
    />
  )
})
