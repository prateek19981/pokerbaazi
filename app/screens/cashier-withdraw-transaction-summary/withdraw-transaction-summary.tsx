import React, { useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { TransactionSummary } from './components/transaction-summary'
import {
  DIALOG_STATE,
  WITHDRAW_FINAL_TIMEOUT,
  WITHDRAW_STATUS_FINAL_POLLING_INTERVAL,
  WITHDRAW_STATUS_POLLING_INTERVAL,
  WITHDRAW_TIMEOUT,
  WithdrawPaymentStatus,
} from '@constants'

import FailedIcon from './assets/failed-icon.svg'

import { REDIRECTION_TYPE, TRACK_EVENTS, addCommasToNumber, convertNumberToCommasKLC, deeplinkNavigate, secureMobileNo, trackEventCleverTap } from '@utils'
import { StackActions, useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { makeStyles } from './withdraw-transaction-summary.styles'
import { CustomScrollView, CustomText, CustomView } from '@components'
import { Lotties } from '@assets'

const screenId = 'WithdrawTransactionSummary'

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

type WithdrawStatusType = {
  type: WithdrawPaymentStatus
  title: string
  desc: string
  lottieSource: any
  ImageSource: any
}

type WithdrawStatusConfigType = {
  [key: string]: WithdrawStatusType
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
  last_status_updated_in_secs: 0,
}

export const WithdrawStatusConfig: WithdrawStatusConfigType = {
  [WithdrawPaymentStatus.PENDING]: {
    type: WithdrawPaymentStatus.PENDING,
    title: 'Taking longer than usual',
    desc: 'Please allow us some time as your bank server is not responding.\n\nIf the amount does not get credited to your bank account in 10 minutes, we will return the withdrawal fee to your PokerBaazi wallet.',
    lottieSource: Lotties.CashierWithdrawTxInProgress,
    ImageSource: '',
  },
  [WithdrawPaymentStatus.SUCCESS]: {
    type: WithdrawPaymentStatus.SUCCESS,
    title: 'Withdrawal Successful',
    desc: '',
    lottieSource: Lotties.CashierWithdrawTxSuccess,
    ImageSource: '',
  },
  [WithdrawPaymentStatus.FAILED]: {
    type: WithdrawPaymentStatus.FAILED,
    title: 'Withdrawal Failed',
    desc: '"Sorry, the transaction failed as your bank server is not responding. Please retry after sometime or try withdrawing to a different bank account by clicking on "Edit Bank Details" given below."',
    lottieSource: '',
    ImageSource: FailedIcon,
  },
  [WithdrawPaymentStatus.PROCESSING]: {
    type: WithdrawPaymentStatus.PROCESSING,
    title: 'Processing your withdrawal',
    desc: 'This usually takes less than 10 seconds',
    lottieSource: Lotties.CashierWithdrawTxInProgress,
    ImageSource: '',
  },
  [WithdrawPaymentStatus.WITHDRAW_PLACED]: {
    type: WithdrawPaymentStatus.WITHDRAW_PLACED,
    title: 'Withdrawal Request Placed Successfully',
    desc: "",
    lottieSource: Lotties.CashierWithdrawTxSuccess,
    ImageSource: '',
  },
}

const withdrawPendingMessageNoFee = 'Please allow us some time as your bank server is not responding.\n\nIf the amount does not get credited to your bank account in 10 minutes, please contact customer support.'

export const WithdrawTransactionSummary = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  // const lastWithdrawTxnId = '1131716435661230825131718385782994'
  // const isInstantWithdraw = true
  const { lastWithdrawTxnId, isInstantWithdraw, intAmount, tdsPercentage, tdsDetails, withdrawLimits, isCohortUser, isStandardWithdrawalChargable, normalFreeMonthlyWithdrawCount, rateOfNormalWithdrawFee } = store.WithDrawStore

  const { account: bankDetails, personalInformation } = store.UserStore

  const withdrawStatusPollingInterval =
    store.AppStaticConfigStore?.cashierConfig?.withdrawStatusPollingInterval || WITHDRAW_STATUS_POLLING_INTERVAL
  const withdrawTimeout = store.AppStaticConfigStore?.cashierConfig?.withdrawTimeout || WITHDRAW_TIMEOUT
  const withdrawStatusFinalPollingInterval =
    store.AppStaticConfigStore?.cashierConfig?.withdrawStatusFinalPollingInterval || WITHDRAW_STATUS_FINAL_POLLING_INTERVAL
  const withdrawFinalTimeout = store.AppStaticConfigStore?.cashierConfig?.withdrawFinalTimeout || WITHDRAW_FINAL_TIMEOUT

  const {
    withdrawFailedMessage = '',
    withdrawPendingMessage = '',
    withdrawProcessingMessage = '',
    withdrawPlacedHeadingTitle = '',
    withdrawPlacedHeadingSubtitle = '',
    didYouKnowFacts = [],
  } = store.AppStaticConfigStore?.cashierConfig || {}
  // cashierConfig

  const navigation = useNavigation()

  const { taxableAmount = 0, nonTaxableAmount = 0, tds = 0, instant, normal } = tdsDetails

  const [withdrawStatusData, setWithdrawStatusData] = useState(withdrawStatusInitialData)
  const [withdrawStatus, setWithdrawStatus] = useState(WithdrawStatusConfig[WithdrawPaymentStatus.PROCESSING])

  const timer = useRef(null)
  const funFactTimer = useRef(null)
  const counter = useRef(withdrawStatusPollingInterval)
  const [enablePullDownToRefresh, setEnablePullDownToRefresh] = useState(false)
  const [rndInt, setRndInt] = useState(randomIntFromInterval(0, didYouKnowFacts.length - 1))

  const fullName =
    personalInformation.firstName &&
    `${personalInformation.firstName !== 'none' ? personalInformation.firstName : ''} ${
      personalInformation.lastName !== 'none' ? personalInformation.lastName : ''
    }`

  // useEffect(() => {
  //   (async ()=>{
  //     const result: WithdrawStatusResponseType = await store.PaymentStore.getWithdrawPaymentStatus(lastWithdrawTxnId)
  //     setWithdrawStatusData(result);
  //   })()
  // }, [])
  function randomIntFromInterval(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min)
  }

  const onRefresh = useRef(async () => {
    if (lastWithdrawTxnId) {
      const result: WithdrawStatusResponseType = await store.PaymentStore.getWithdrawPaymentStatus(lastWithdrawTxnId)
      result && setWithdrawStatusData(result)
    }
  }).current

  const startPaymentStatusPolling = useRef(async (pollingInterval, timeout, shouldStartFinalPollingInterval) => {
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
    return { applicableFeeRate, applicableFeeAmount, finalFeeRate, finalFeeAmount, amount: isInstantWithdraw ? instant?.amount : normal?.amount }
  }

  const sendEventsOnTap = (extraParams) => {
    trackEventCleverTap(TRACK_EVENTS.WITHDRAWAL_STATUS_BUTTONS_CLICKED, store.AuthStore, extraParams, true, true)
  }

  const onPressNeedHelp = () => {
    deeplinkNavigate(navigation, { redirectionType: REDIRECTION_TYPE.CHAT_BOT }, store)
  }

  const onBackButtonPress = () => {
    navigation.dispatch(StackActions.popToTop())
  }

  const renderLimitItem = (item, index) => {
    // if (item.coinsGeneratedMin > 1000000) {
    //   return null
    // }
    const min = item.coinsGeneratedMin > 0 ? convertNumberToCommasKLC(item.coinsGeneratedMin) : ""
    const max = index !== withdrawLimits.length - 1 ? addCommasToNumber(item.coinsGeneratedMax) : ""
    const separator = item.coinsGeneratedMin === 0 ? "Upto " : index === withdrawLimits.length - 1 ? " & Above" : " - "
    return (
      <CustomView key={index} style={styles.PopUpRowView}>
        <CustomView style={styles.PopUpFirstColumnBoxView}>
          <CustomText style={styles.PopUpFirstColumnText}>{min}{separator}{max}</CustomText>
        </CustomView>
        <CustomView style={styles.PopUpSecondColumn}>
          <CustomText style={styles.PopUpSecondColumnText}>{item.limit}</CustomText>
        </CustomView>
      </CustomView>
    )
  }

  const withdrawDeductionDialogContent = store.AppStaticConfigStore?.cashierConfig?.withdrawDeductionDialogContent || {
    subHeading: "Deductions include a withdrawal fee and TDS:",
    withdrawalFee: "A small fee helps us facilitate safe & secure transactions where you can enjoy seamless, on-demand withdrawals any time.",
    instant: "__INSTANT_WITHDRAW_FEE__% of withdrawal amount. You can check your instant withdrawal limit in the table below-",
    standard: "Currently, fee is not applicable on standard withdrawals.",
    tds: "As per law, it is calculated @__TDS_PERCENTAGE__% of net winnings."
  }

  const renderPopUpForTransactionLimitExceed = () => {
    return (
      <CustomView style={styles.PopUpContent}>
      <CustomScrollView showsVerticalScrollIndicator={false} style={styles.DeductionScrollView}>
        <CustomView>
          <CustomText style={styles.LeftTextStatus}>{`${withdrawDeductionDialogContent.subHeading}\n\n`}
          <CustomText style={styles.BoldText}>{''}</CustomText>
          {/* {` As per section 194BA of the Income Tax Act, 1961, TDS is deducted at the rate of 30% on the net winnings and deposited to the Government.\n\n`} */}
          <CustomText style={styles.BoldText}>{'Withdrawal fee: '}</CustomText>
          {`${withdrawDeductionDialogContent.withdrawalFee}\n\n`}
          <CustomText style={styles.BoldText}>{'Fee structure:\n'}</CustomText>
          <CustomText style={styles.DeductionSubtitle}>{'1. Instant: '}</CustomText>{`${withdrawDeductionDialogContent.instant?.replace('__INSTANT_WITHDRAW_FEE__', instant?.rateOfFee ? String(instant?.rateOfFee) : "2.25")}`}
          </CustomText>
        </CustomView>
        <CustomView style={styles.DetailsView}>
          <CustomView style={styles.PopUpRightContent}>

            <CustomView style={styles.TableView}>
              <CustomView style={styles.PopUpRowView}>
                <CustomView style={styles.PopUpFirstColumnHeader}>
                  <CustomText style={styles.PopUpHeaderText}>Coins Generated</CustomText>
                </CustomView>
                <CustomView style={styles.PopUpSecondColumnHeader}>
                  <CustomText style={styles.PopUpHeaderText}>Withdrawal Limit</CustomText>
                </CustomView>
              </CustomView>
              {withdrawLimits && (
                withdrawLimits.map(renderLimitItem)
                // <FlatList data={withdrawLimits}
                //   renderItem={renderLimitItem}
                //   showsVerticalScrollIndicator={false}
                //   accessible={false} />
              )}
            </CustomView>
          </CustomView>
        </CustomView>
        <CustomText style={styles.LeftTextStatus}>
          <CustomText style={styles.DeductionSubtitle}>{'2. Standard: '}</CustomText>
          {!isCohortUser && isStandardWithdrawalChargable
            ? `First ${normalFreeMonthlyWithdrawCount} standard withdrawals free every month, after that ${rateOfNormalWithdrawFee}% of withdrawal amount.\n\n`
            : `${normal?.rateOfFee ? `${normal?.rateOfFee}% of withdrawal amount` : withdrawDeductionDialogContent.standard}\n\n`}{}
          <CustomText style={styles.BoldText}>{'TDS:'}</CustomText>{` ${withdrawDeductionDialogContent.tds?.replace('__TDS_PERCENTAGE__', tdsPercentage ? String(tdsPercentage) : "30")}\n`}
        </CustomText>
      </CustomScrollView>
      </CustomView>
    )
  }

  const openDeductionInfo = () => {
    store.ToasterStore.showDialogWithView({
      id: screenId,
      status: DIALOG_STATE.NONE,
      header: 'accountApi.DeductionsInfoHeader',
      style: styles.SupportMailText,
      renderCustomView: renderPopUpForTransactionLimitExceed,
    })
    // store.ToasterStore.showDialog({
    //   id: screenId,
    //   status: DIALOG_STATE.NONE,
    //   header: 'accountApi.DeductionsInfoHeader',
    //   message: 'accountApi.DeductionsInfoMessage',
    // })
  }

  const withdrawBreakupDetails = getWithdrawDetails()

  const WithdrawScreenMessages = {
    [WithdrawPaymentStatus.PENDING]: {
      desc: withdrawBreakupDetails.finalFeeAmount > 0 ? withdrawPendingMessage : withdrawPendingMessageNoFee,
    },
    [WithdrawPaymentStatus.FAILED]: {
      desc: withdrawFailedMessage,
    },
    [WithdrawPaymentStatus.PROCESSING]: {
      desc: withdrawProcessingMessage,
    },
  }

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
              time: 0,
            }
          : withdrawStatus.type === WithdrawPaymentStatus.SUCCESS
            ? {
                title: 'WOAH! That was quick!',
                subtitle: 'Amount credited ',
                time: withdrawStatusData.last_status_updated_in_secs,
              }
            : withdrawStatus.type === WithdrawPaymentStatus.WITHDRAW_PLACED && {
              title: withdrawPlacedHeadingTitle ?? `Yay! You're all set.`,
              subtitle: withdrawPlacedHeadingSubtitle ?? 'Amount will be credited to your bank account by the end of next calendar day.',
              time: 0,
            }
      }
      taxes={withdrawStatusData.tds_amount || tds}
      breakup={[
        {
          info: 'TDS Exempted Limit',
          value: nonTaxableAmount
        },
        {
          info: 'Taxable Amount',
          value: taxableAmount
        },
        {
          info: `TDS on Winnings @${tdsPercentage || 30}%`,
          value: withdrawStatusData.tds_amount || tds,
          isNegative: tds > 0 || withdrawStatusData.tds_amount > 0
        },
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
      openDeductionInfo={openDeductionInfo}
    />
  )
})
