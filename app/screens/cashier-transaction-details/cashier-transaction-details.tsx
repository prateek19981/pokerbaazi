import { CustomLottieView, CustomText, CustomView, LoadProgress, ScreenHeader, TransactionCtaModal } from '@components'
import { useTheme } from '@theme'
import React, { useEffect, useRef, useState } from 'react'
import { makeStyles } from './cashier-transaction-details.styles'
import { TransactionDetails } from './components/transaction-details/transaction-details'

import { Lotties } from '@assets'
import { TransactionSubType, TransactionType, WITHDRAW_MESSAGES, WithdrawalType } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/core'
import { DATE_FORMAT, REDIRECTION_TYPE, TRACK_EVENTS, deeplinkNavigate, formatDate, trackEventCleverTap } from '@utils'
import { Linking } from 'react-native'

export interface CashierTransactionDetailsProps {
  route: {
    params: {
      transaction
      transactionType
      statusConfig
      status
      amount
      onRevert
    }
  }
}

export const CashierTransactionDetails: React.FunctionComponent<CashierTransactionDetailsProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const rootStore = useStores()

  const instantWithdrawMessages = rootStore.AppStaticConfigStore.cashierConfig?.withdrawFlowMessages?.instant || WITHDRAW_MESSAGES.instant

  const [isVisible, setIsVisible] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [transactionDetails, setTransactionDetails] = useState({})
  const [downloadingInvoice, setDownloadingInvoice] = useState(false)
  const [repeatDepositLoading, setRepeatDepositLoading] = useState(false)
  const [detailApiError, setDetailApiError] = useState(false)
  const [isVisibleRevertModal, setIsVisibleRevertModal] = useState(false)
  const [showRevertModal, setShowRevertModal] = useState(false)
  const [isVisibleTourneyDetailsUnavailable, setIsVisibleTourneyDetailsUnavailable] = useState(false)
  const [isTourneyDetailsUnavailable, setIsTourneyDetailsUnavailable] = useState(false)
  const [isCtaButtonLoading, setIsCtaButtonLoading] = useState(false)
  const store = useStores()
  const navigation = useNavigation()

  const { transaction, transactionType, statusConfig, status, amount, onRevert } = props.route?.params || {}
  const lottieRef = useRef(null)

  const isAppMinimized = store.isAppMinimized
  const paymentButtonsDebounce = store.AppStaticConfigStore.cashierConfig?.paymentButtonsDebounce || 1000

  useEffect(() => {
    if (!isAppMinimized) {
      lottieRef.current?.play()
    }
  }, [isAppMinimized])

  useEffect(() => {
    (async () => {
      if (transactionType) {
        setIsLoading(true)
        const { msg: result, error } = await store.WalletTransactionStore.fetchTransactionDetails(transactionType, transaction.transId, transaction.subTypeKey, transaction.date, transaction.recordId)
        setTransactionDetails({ ...result, subTypeKey: result?.subTypeKey || transaction.subTypeKey })
        setDetailApiError(error)
        setIsLoading(false)
      }
    })()
  }, [transactionType])

  const closeModal = () => {
    setIsVisible(false)
  }

  const closeRevertModal = () => {
    setIsVisibleRevertModal(false)
    setTimeout(() => {
      setShowRevertModal(false)
    }, 250)
  }

  const closeTourneyDetailsUnavaiableModal = () => {
    trackEventCleverTap(TRACK_EVENTS.TOURNAMENT_TICKET_POPUP_CLICKED, rootStore?.AuthStore, {
      cta: 'Okay'
    })
    setIsVisibleTourneyDetailsUnavailable(false)
    setTimeout(() => {
      setIsTourneyDetailsUnavailable(false)
    }, 250)
  }

  const downloadInvoice = () => {
    (async() => {
      trackEventCleverTap(TRACK_EVENTS.DOWNLOAD_INVOICE, store.AuthStore, { screenName: store.NavigationState.currentRouteName || '' }, true, true)
      setDownloadingInvoice(true)
      const url = await store.PaymentStore.getGstInvoiceUrl(transactionDetails.txnId)
      if (!url) {
        setDownloadingInvoice(false)
        return
      }
      const supported = await Linking.canOpenURL(url)
      if (supported) {
        Linking.openURL(url)
      }
      setDownloadingInvoice(false)
    })()
  }

  const generateHaptikData = (isInstantWithdrawal, utr) => {
    let extraData = {}
    let launchMessage = ''
    if (transaction.txnType === TransactionType.DEPOSIT) {
      extraData = {
        status: String(transaction.status || ''),
        ['depositCode']: String(transaction.depositCode || '')
      }
      launchMessage = `Report_issue_deposit{api_name:report_issue, status:${transaction.status}}`
    } else if (transaction.txnType === TransactionType.WITHDRAWALS) {
      let txnStatus = String(transaction.status || '')
        .replace('APPROVED', 'SUCCESS')
        .replace('IN_PROCESS', 'IN-PROCESS')
      if (isInstantWithdrawal) {
        txnStatus = txnStatus.replace('REJECTED', 'FAILED')
      }
      extraData = {
        status: String(transaction.status || ''),
        ['isFraud']: String(transaction.isFraud || false)
      }
      const newDate = transaction?.date.replaceAll(':', '#')
      const previousStatus =
        transaction?.previousStatus && !isInstantWithdrawal ? ' | preStatus=' + String(transaction.previousStatus || '').toUpperCase() : ''
      launchMessage = `Report_issue_withdrawal{api_name:report_issue, status:${txnStatus}${
        previousStatus ? previousStatus : ''
      } | instant=${isInstantWithdrawal} | updatedDate=${newDate} | isFraud=${String(
        transaction.isFraud || false
      )} ${utr ? ' | utr=' + utr : ''}} `
    }
    const customData = {
      ['subType']: String(transaction.subType || ''),
      ['txnId']: String(transaction.transId || ''),
      amount: String(transaction.amount || ''),
      date: String(transaction.date || ''),
      balance: String(transaction.balance || ''),
      ...extraData
    }
    return { customData, launchMessage }
  }

  const onReportIssues = () => {
    trackEventCleverTap(TRACK_EVENTS.REPORT_ISSUE, rootStore?.AuthStore, {
      source: transaction?.txnType
    })
    const { customData, launchMessage } = generateHaptikData(transactionDetails.withdrawType === WithdrawalType.INSTANT, transactionDetails.utr)

    deeplinkNavigate({ redirectionType: REDIRECTION_TYPE.CHAT_BOT }, undefined, customData, launchMessage)
  }

  const navigateToLeaderboard = async () => {
    setIsCtaButtonLoading(true)
    const { leaderboardStartTime, leaderboardEndTime } = transaction
    const filter = store.LeaderboardStore.myLeaderboardInitialFilter({
      endDate: leaderboardEndTime,
      intervals: [
        {
          startTime: formatDate(leaderboardStartTime, DATE_FORMAT.HH_mm_ss),
          endTime: formatDate(leaderboardEndTime, DATE_FORMAT.HH_mm_ss)
        }
      ]
    })
    await store.LeaderboardStore.fetchLeaderboardDetails(transactionDetails.leaderboardId, filter)
    navigation.navigate('LeaderboardInfo', {
      gameType: 'cash',
      promotionType: 'myLeaderboard',
      selectedPromotionIndex: 0,
      startingIn: 'Finished',
      leaderBoardFinished: true,
      isAfterStartTime: true,
      stakesGroup: transaction.stakesGroup,
      name: transaction.subType,
      startDate: formatDate(leaderboardStartTime, DATE_FORMAT.YYYY_MM_DD),
      endDate: formatDate(leaderboardEndTime, DATE_FORMAT.YYYY_MM_DD),
      startTime: formatDate(leaderboardStartTime, DATE_FORMAT.HH_mm_ss),
      endTime: formatDate(leaderboardEndTime, DATE_FORMAT.HH_mm_ss),
      intervals: [
        {
          startTime: formatDate(leaderboardStartTime, DATE_FORMAT.HH_mm_ss),
          endTime: formatDate(leaderboardEndTime, DATE_FORMAT.HH_mm_ss)
        }
      ],
      isActive: false,
      calledFromTxnScreen: true,
      leaderboardDate: leaderboardEndTime
    })
    setIsCtaButtonLoading(false)
  }

  const ticketRedirection = (params) => {
    trackEventCleverTap(TRACK_EVENTS.TOURNAMENT_TICKET_CLICKED, rootStore?.AuthStore, {
      tournament_name: params?.tourney?.tourneyName || '',
      source: transaction?.txnType || '',
      amount: transaction?.amount || 0
    })
    const { endDate } = params
    if (!endDate) {
      navigation.navigate(params?.tourney?.isNGE ? 'HomeTourneyDetailsV2' : 'HomeTourneyDetails', params)
    } else {
      setIsVisibleTourneyDetailsUnavailable(true)
      setIsTourneyDetailsUnavailable(true)
    }
  }

  const navigateToTournament = () => {
    const { tourneyId, serverId, serverUrl, tournament: tourneyName, isNGE = false } = transactionDetails
    navigation.navigate(isNGE ? 'HomeTourneyDetailsV2' : 'HomeTourneyDetails', {
      tourney: {
        tourneyId,
        serverId,
        serverUrl,
        tourneyName,
        isNGE
      }
    })
  }

  const navigateToPersonalisedTarget = () => {
    trackEventCleverTap(TRACK_EVENTS.VIEW_TARGET_CLICKED, rootStore?.AuthStore, {
      mission_name: transaction?.subType || '',
      list_type: transaction?.txnType || '',
      reward: transaction?.amount || ''
    })
    const { targetId } = transactionDetails
    navigation.navigate('PersonalisedTargetDetailsV2', { targetId })
  }

  const navigateToHandHistory = () => {
    trackEventCleverTap(TRACK_EVENTS.GAME_TRANSACTION_HAND_HISTORY_CLICKED, rootStore?.AuthStore, {
      game_type: transaction?.miniGameTypeId || '',
      list_type: transaction?.txnType || '',
      big_blind: transaction?.stakes || '',
      buyin: transaction?.buyIn?.amount || 0,
      buyout: transaction?.buyOut?.amount || 0
    })
    if (transaction.subTypeKey === TransactionSubType.OFC) {
      navigation.navigate('OFPDrawerHandHistorySession', { item: { internalRefNo: transaction.transId, gameType: transaction.fantasyGroup } })
    } else {
      navigation.navigate('DrawerHandHistorySession', { item: { internalRef: transaction.transId, gameType: 'cash' } })
    }
  }

  const navigateToAddCash = (couponCode = null, couponMinDeposit = null) => {
    navigation.navigate('CashierAddCash', { couponApplied: couponCode, couponMinDeposit, amount: transaction.amount || '', transactionPaymentModeDetails: { paymentMethod: transactionDetails?.paymentMethod, details: transactionDetails?.paymentMethodDetails } })
  }

  const onRepeatDeposit = async () => {
    trackEventCleverTap(TRACK_EVENTS.TRANSACTION_REPEAT_CLICKED, rootStore?.AuthStore, {
      amount: transaction?.amount || 0
    })
    setRepeatDepositLoading(true)
    if (transaction.depositCode) {
      const result = await store.PromoCardStore.checkPromoCard(transaction.depositCode, true)
      const { code: couponCode, min_deposit: couponMinDeposit } = result || {}
      if (couponCode) {
        navigateToAddCash(couponCode, couponMinDeposit)
      } else {
        setIsVisible(true)
      }
    } else {
      navigateToAddCash()
    }
    setRepeatDepositLoading(false)
  }

  const onClickRevert = () => {
    closeRevertModal()
    navigation.goBack()
    onRevert?.()
  }

  const ListErrorComponent = () => (
    <CustomView style={styles.EmptyViewContainer}>
      <CustomLottieView ref={lottieRef} source={Lotties.CashierTransactionApiFailed} style={styles.FailedLottie} autoPlay={true} loop={true} />
      <CustomText style={[styles.NoTransactionsHeading, styles.FailedText]}>{'We are presently unable to fetch your details'}</CustomText>
    </CustomView>
  )

  const renderBottomCTASwipeModal = () => (
    <TransactionCtaModal
      tag={'CashierTransactionDetailsDialogue'}
      isVisible={isVisible}
      closeModal={closeModal}
      message={'Previously applied offer on this transaction is no longer applicable'}
      onCancel={closeModal}
      cancelText={'Cancel'}
      onProceed={() => {
        trackEventCleverTap(TRACK_EVENTS.TRANSACTION_REPEAT_POPUP_CLICKED, rootStore?.AuthStore, {
          cta: 'Continue'
        })
        navigateToAddCash()
      }}
      proceedText={'Continue'}
    />
  )

  return (
    <CustomView style={styles.Container}>
      <ScreenHeader title={'Transaction Details'} />
      {isLoading
        ? <LoadProgress visible={true} />
        : (detailApiError
          ? <>{ListErrorComponent()}</>
          : <>
            <TransactionDetails
              transaction={transaction}
              transactionType={transactionType}
              statusConfig={statusConfig}
              status={status}
              amount={amount}
              transactionDetails={transactionDetails}
              downloadInvoice={downloadInvoice}
              downloadingInvoice={downloadingInvoice}
              repeatDepositLoading={repeatDepositLoading}
              onRepeatDeposit={onRepeatDeposit}
              onReportIssues={onReportIssues}
              navigateToHandHistory={navigateToHandHistory}
              navigateToLeaderboard={navigateToLeaderboard}
              navigateToTournament={navigateToTournament}
              navigateToPersonalisedTarget={navigateToPersonalisedTarget}
              ticketRedirection={ticketRedirection}
              isCtaButtonLoading={isCtaButtonLoading}
              onRevert={() => {
                setIsVisibleRevertModal(true)
                setShowRevertModal(true)
              }}
              instantWithdrawMessages={instantWithdrawMessages}
            />
            {renderBottomCTASwipeModal()}

            {showRevertModal && (
              <TransactionCtaModal
                tag={'CashierTransactionRevertDialogue'}
                isVisible={isVisibleRevertModal}
                closeModal={closeRevertModal}
                message={'Do you really want to revert this transaction?'}
                onCancel={closeRevertModal}
                cancelText={'No'}
                onProceed={onClickRevert}
                proceedText={'Yes'}
                debounceDelay={paymentButtonsDebounce}
              />
            )}

            {isTourneyDetailsUnavailable && (
              <TransactionCtaModal
                tag={'CashierTransactionTourneyDetailsUnavailable'}
                isVisible={isVisibleTourneyDetailsUnavailable}
                closeModal={closeTourneyDetailsUnavaiableModal}
                message={'This tournament no longer exists.'}
                onProceed={closeTourneyDetailsUnavaiableModal}
                proceedText={'Okay'}
              />
            )}
          </>)
      }
    </CustomView>
  )
}
