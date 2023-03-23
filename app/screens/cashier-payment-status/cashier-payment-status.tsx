import React, { useCallback, useEffect, useRef, useState, memo } from 'react'
import { Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { StackActions, useNavigation } from '@react-navigation/native'
import TicketIcon from './assets/tab-satellite.svg'
import LinearGradient from 'react-native-linear-gradient'

import {
  LoadProgress,
  CustomLottieView,
  ScreenHeader,
  CardView,
  CustomImage,
  CustomTouchableOpacity,
  CustomText,
  CashGameListItem,
  Icon, CustomHorizontalList
} from '@components'
import { convertNumberToCommasKLC, images, TRACK_EVENTS, trackCustomEventFB, ScrollView, Device, trackEventFirebasePurchase, DATE_FORMAT, getDateDifferenceWithInputFormat, TIME_HANDS } from '@utils'
import { useStores } from '@models'
import { config } from '@config'
import { translate } from '@translate'
import { useTheme } from '@theme'
import { DIALOG_STATE, GAME_LIST_TYPE, SnackbarStatus } from '@constants'

import paymentFailed from './assets/payment-failed.json'
import paymentSuccess from './assets/payment-success.json'
import paymentPending from './assets/payment-pending.json'

import { BrowserView } from '../browser-view'
import { Ticket } from './components/ticket'
import { CashierPaymentStatusTimer } from './components/cashier-payment-status-timer'

import { makeStyles } from './cashier-payment-status.styles'
import { getFormattedDate } from '@baazi-games/js-common-utils/src/date'
import Clipboard from '@react-native-community/clipboard'

enum PAYMENT_STATUS {
  SUCCESS = 'success',
  PENDING = 'pending',
  FAILED = 'failed'
}

const getLottieSource = (status) => {
  switch (status) {
    case PAYMENT_STATUS.SUCCESS: return paymentSuccess
    case PAYMENT_STATUS.FAILED: return paymentFailed
    default: return paymentPending
  }
}

const PaymentPending = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  return (
    <View style={[styles.PaymentContainer, styles.PendingPaymentContainerColor]} >
      <CustomTouchableOpacity style={styles.PendingNote}>
        <CustomText style={styles.NoteTextPrimary}>NOTE: <CustomText style={styles.NoteTextSecondary}>Please do not close this screen</CustomText></CustomText>
      </CustomTouchableOpacity>
      <CardView style={[styles.PrimaryCard, styles.PaymentPending]}>
        <CustomLottieView style={styles.CustomLottieView} source={paymentPending} loop={true} autoPlay={true} />
        <CashierPaymentStatusTimer/>
        <View style={styles.ProcessingContainer}>
          <Icon name={'clock-processing'} size={16} color={colors.palette.grey909} />
          <CustomText style={styles.ProcessingText}>Payment Processing</CustomText>
        </View>
      </CardView>
    </View>
  )
})

export const CashierPaymentStatus = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const store = useStores()
  const [isCopied, setIsCopied] = useState(false)
  const { amount, isGettingPaymentStatus, paymentStatusInfo, paymentParameters, lastTransaction, isPolling, paymentStatusScreenPolling } = store.PaymentStore
  const { totalBalance } = store.CashierStore

  const { selectedPaymentMethod, appliedDepositCode, minDepositForAppliedCode, txnid, timestamp, } = lastTransaction || {}
  const { depositCode, totalAmount, rcb, fppBonus, tickets, bonusStatus, releaseDocument, aadharDigilockerUrl, releaseMessage, digiLockerUrlError, createdDate, txnid: transactionId } = paymentStatusInfo
  const paymentStatus = paymentStatusInfo.paymentStatus.toLowerCase()

  const recommendedGames = [
    {
      bigBlind: 25, smallBlind: 10, gameType: "1"
    }
  ]

  const transactionDate = getFormattedDate(timestamp, 'DD MMM, YYYY [at] hh:mm A')
  const lottieSource = getLottieSource(paymentStatus)
  const totalTickets = tickets.length || 0
  const isFtd = (bonusStatus || '').toLowerCase() === 'pending'
  const ftdDocType = (releaseDocument || 'KYC').toUpperCase()
  const WAITING_TIME = 60 * 5 // in seconds

  const onTryAgainPress = () => {
    store.PaymentStore.updateAppliedDepositCode(appliedDepositCode, minDepositForAppliedCode)
    navigation.navigate('CashierAddCash')
  }

  const onCashierPress = () => {
    navigation.navigate('Cashier')
  }

  const onVerifyDocPress = () => {
    if (digiLockerUrlError) {
      store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'accountApi.digiLockerUrlError' })
    } else if (releaseMessage) {
      store.ToasterStore.showDialog({
        status: DIALOG_STATE.REQUESTED,
        header: translate('accountApi.ftdHeader'),
        message: releaseMessage,
        note: null,
        buttons: [],
      }, { translate: false })
    } else {
      navigation.navigate('DrawerKycWrapper', { releaseDocument, aadharDigilockerUrl })
    }
  }

  const goToFaq = () => {
    const queryString = store.UserStore.getProfileQueryString()
    navigation.navigate('BrowserView', { uri: `${config.FAQ}?${queryString}`, title: 'FAQs', header: null, showHeader: false })
  }

  const goToSupport = () => {
    const queryString = store.UserStore.getProfileQueryString()
    navigation.navigate('BrowserView', {
      uri: `${config.CHAT_WITH_US}?${queryString}`,
      title: 'Helpdesk',
      showHeader: false,
    })
  }

  // useEffect(() => {
  //   console.log('---getPyament Status useeffect--')
  //   store.PaymentStore.getPaymentStatus()
  // }, [])

  // useEffect(() => {
  //   console.log('--polling useEffect out--')
  //   if (paymentStatus && paymentStatus === PAYMENT_STATUS.PENDING) {
  //     console.log('--polling useEffect innnnnn--')
  //     store.PaymentStore.startPaymentStatusPolling()
  //   }
  // }, [])

  useEffect(() => {
    if (paymentStatusScreenPolling) {
      store.PaymentStore.startPaymentStatusPolling()
    }
  }, [])

  console.log('--payment status cashier status screen---', paymentStatus)
  // useEffect(() => {
  //   // console.log('---polling payment status useeffect--')
  //   store.PaymentStore.startPaymentStatusPolling()
  // }, [paymentStatus])

  // useEffect(() => {
  //   store.PaymentStore.startPaymentStatusPolling()
  // }, [])

  // useEffect (() => {
  //   let timer
  //   if (paymentStatus && paymentStatus === PAYMENT_STATUS.PENDING && pollingCount <= 5) {
  //     timer = setTimeout(async () => {
  //       await store.PaymentStore.getPaymentStatus()
  //     }, 5000)
  //   } else if ((paymentStatus === PAYMENT_STATUS.FAILED || pollingCount > 5) && !(paymentStatus === PAYMENT_STATUS.SUCCESS)) {
  //     store.PaymentStore.clearPaymentState(false, false)
  //   }
  //   return () => {
  //     timer && clearTimeout(timer)
  //   }
  // }, [paymentStatus])

  // useEffect (() => {
  //   let timer
  //   if (paymentStatus && paymentStatus === PAYMENT_STATUS.PENDING && pollingCount <= 5) {
  //     timer = setTimeout(async () => {
  //       await store.PaymentStore.getPaymentStatus()
  //     }, 5000)
  //   } else if ((paymentStatus === PAYMENT_STATUS.FAILED || pollingCount > 5) && !(paymentStatus === PAYMENT_STATUS.SUCCESS)) {
  //     store.PaymentStore.clearPaymentState(false, false)
  //   }
  //   return () => {
  //     timer && clearTimeout(timer)
  //   }
  // }, [paymentStatus])

  useEffect(() => {
    if (lastTransaction?.paymentStatus) {
      if (paymentStatus === PAYMENT_STATUS.SUCCESS) {
        trackEventFirebasePurchase(store.AuthStore, lastTransaction.txnid, amount, lastTransaction.appliedDepositCode)
        trackCustomEventFB(TRACK_EVENTS.ADD_CASH_SUCCESS, store.AuthStore)
        if (fppBonus) {
          navigation.dispatch(StackActions.popToTop())
          navigation.navigate('FTDBonusDetails')
        }
      } else if (paymentStatus === PAYMENT_STATUS.PENDING) {
        trackCustomEventFB(TRACK_EVENTS.ADD_CASH_PENDING, store.AuthStore)
      } else if (paymentStatus === PAYMENT_STATUS.FAILED) {
        trackCustomEventFB(TRACK_EVENTS.ADD_CASH_FAILED, store.AuthStore)
      }
    }
  }, [lastTransaction])

  const copyTransactionNumber = useRef(async () => {
    await Clipboard.setString(txnid)
    setIsCopied(true)
  }).current

  const onPressRecommendedGame = useRef((item) => {
    navigation.navigate('HomeCashGamesItemModal', { item })
  }).current

  const renderTicketItem = (ticket) => {

    const style = tickets.length > 1 ? styles.TicketSmall : styles.TicketLarge

    return (
      <Ticket
        key={ticket?.item.ticketId}
        serverUrl={ticket?.item.serverUrl}
        serverId={ticket?.item.serverId}
        tourneyId={ticket?.item.tourneyId}
        name={ticket?.item.name}
        time={ticket?.item.startDate}
        containerStyle={style}
      />
    )

  }
  const Tickets = () => {
    if (totalTickets === 0) return null

    return (
      <>
        <CustomText style={styles.TicketHeader}>
          Ticket for Tournament <CustomText style={styles.Registered}>Registered</CustomText>
        </CustomText>
        <CustomText style={styles.BalanceHeader}>
              Total Balance <CustomText style={styles.Registered}>{`\u20B9${convertNumberToCommasKLC(totalBalance, false, true)}`}</CustomText>
        </CustomText>
        <View style={styles.TicketContainer1}>
            <CustomHorizontalList
              keyExtractor={(item, index) => item}
              data={tickets}
              renderItem={(item) => renderTicketItem(item)}
              containerStyle={styles.SectionBannerContainer}
              contentContainerStyle={{padding: 5}}
              showIndicator={false}
            />
        </View>
        <View style={styles.DashedBorder} />
      </>
    )
  }

  const renderRecentlyPlayedItem = useCallback((cashGamesItem) => {
    const recentlyPlayedItem = {
      bigBlind: cashGamesItem.bigBlind,
      coinType: 1,
      id: 0,
      gameId: cashGamesItem.gameType,
      listType: GAME_LIST_TYPE.CASH_GAME,
      minBuyIn: 20,
      playersCount: 0,
      smallBlind: cashGamesItem.smallBlind
    }

    return (
      <CashGameListItem
        key={`${recentlyPlayedItem.gameId}-${recentlyPlayedItem.bigBlind}-${recentlyPlayedItem.smallBlind}`}
        item={recentlyPlayedItem}
        isPlaceholder={false}
        onPress={() => onPressRecommendedGame(cashGamesItem)}
        isLoading={false}
      />
    )
  }, [])

  const RecommendedGames = () => {
    if (recommendedGames.length === 0) return null

    return (
      <>
        <CustomText style={styles.RecommendedGameHeader}>Recently Played Games</CustomText>
        <View style={[styles.DashedBorder, styles.MarginBottom]} />
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} contentContainerStyle={{width:'100%'}}>
          {recommendedGames.map((game) => renderRecentlyPlayedItem(game))}
        </ScrollView>
      </>
    )
  }

  const PaymentFailed = () => {
    console.log('PaymentFailed')
    return (
      <View style={styles.PaymentContainer}>
        <CardView style={styles.PrimaryCard}>
          <View style={styles.PaymentStatusContainer}>
            <View style={styles.PaymentStatusTextContainer}>
              <Icon name={'header-cross-filled'} size={16} color={colors.palette.redF4} />
              <CustomText style={styles.PaymentStatusText}>Payment failed</CustomText>
            </View>
            <CustomText style={styles.PaymentDescription}>
              If money was deducted from your bank account, kindly contact your bank with the Transaction ID
            </CustomText>
            <CustomText style={styles.Amount}>₹{convertNumberToCommasKLC(amount, false, true)}</CustomText>
          </View>
          <View style={styles.ButtonContainer}>
            <CustomTouchableOpacity style={[styles.Button, styles.FailedButton]} onPress={onTryAgainPress}>
              <CustomText style={styles.ButtonText}>TRY ANOTHER PAYMENT METHOD</CustomText>
              <Icon name={'more-arrow'} size={12} color={colors.palette.white} />
            </CustomTouchableOpacity>
          </View>
        </CardView>
        <View style={styles.SecondaryCard}>
          <CustomText style={styles.TransactionHeader}>Transaction Summary</CustomText>
          <CustomText style={styles.TransactionDesc}>Your transaction summary mentioned below</CustomText>
          <View style={styles.TransactionCard}>
            <View style={[styles.Row, styles.BottomBorder]}>
              <CustomText style={styles.TransactionCellLabel}>Transaction ID</CustomText>
              <CustomTouchableOpacity onPress={copyTransactionNumber}>
                <CustomText style={styles.TransactionCellValue}>
                  {transactionId} <Icon name={'copy-icon'} size={15} color={isCopied ? colors.palette.primaryColor : colors.palette.black} />
                </CustomText>
              </CustomTouchableOpacity>
            </View>
            <View style={styles.Row}>
              <CustomText style={styles.TransactionCellLabel}>Date and Time</CustomText>
              <CustomText style={styles.TransactionCellValue}>{transactionDate}</CustomText>
            </View>
          </View>
        </View>

          <CustomText style={styles.FaqText}> Need more help?  <CustomText onPress={goToFaq} style={styles.ClickHere}>Click Here</CustomText></CustomText>

      </View>
    )
  }

  const PaymentSuccess = () => {
    return (
      <View style={styles.PaymentContainer}>
        <View style={styles.PixelEventContainer}>
          {Device.isProd ? (
            <BrowserView
              route={{
                params: {
                  uri: config.DEPOSIT_SUCCESS_EVENT_URL.replace('__DEPOSIT_AMOUNT__', totalAmount).replace(
                    '__TRANSACTION_ID__',
                    paymentParameters.txnid,
                  ),
                  showHeader: false,
                  shouldStartLoad: false,
                },
              }}
            />
          ) : null}
        </View>
        <CardView style={styles.PrimaryCard}>
          <View style={styles.PaymentStatusContainer}>
            <View style={styles.PaymentStatusTextContainer}>
              <CustomImage source={images['image_deposit_success']} style={styles.PaymentSuccess} />
              <CustomText style={styles.PaymentStatusText}>Payment Success</CustomText>
            </View>
            <CustomText style={styles.PaymentDate}>{transactionDate}</CustomText>
            {!!depositCode && (
              <View style={styles.DepositCodeContainer}>
                <CustomText style={styles.DepositCodeLabel}>Offer Code Applied:</CustomText>
                <CustomText style={styles.DepositCode}>{depositCode}</CustomText>
              </View>
            )}
            <CustomText style={styles.PaymentLabel}>You’ve deposit</CustomText>
            <CustomText style={styles.Amount}>₹{convertNumberToCommasKLC(amount, false, true)}</CustomText>
            {!!rcb && (
              <CustomText style={styles.DepositText}>
                <CustomText style={styles.DepositTextBold}>+{Math.round((rcb / (totalAmount - rcb)) * 100)}% Bonus: </CustomText>₹
                {Math.round(rcb)} Added
              </CustomText>
            )}
            {!tickets.length && <CustomText style={styles.BalanceHeader}>
              Total Balance <CustomText style={styles.Registered}>{`\u20B9${convertNumberToCommasKLC(totalBalance, false, true)}`}</CustomText>
            </CustomText> }
          </View>
          {!!tickets.length && <Tickets />}
          <View style={styles.ButtonContainer}>
            <CustomTouchableOpacity style={[styles.Button, styles.SuccessButton]} onPress={ () => { navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME }) } } >
              <CustomText style={styles.ButtonText}>PLAY CASH GAMES</CustomText>
              <Icon name={'more-arrow'} size={12} color={colors.palette.white}/>
            </CustomTouchableOpacity>
          </View>
          {!tickets.length ? <RecommendedGames /> : <React.Fragment></React.Fragment> }
        </CardView>
        <View style={styles.SecondaryCard}></View>
      </View>
    )
  }

  const rightHeaderComponentHandler = () => {
    console.log('---dropdown arrow pressed--')
    store.PaymentStore.clearPaymentStatusScreenPolling()
    store.PaymentStore.hidePaymentNudge(true)
    navigation.navigate('Home')
  }

  const RightHeader = () => {
    return (
      <Icon onPress={rightHeaderComponentHandler} name={'more-arrow'} size={20} color={colors.palette.white} style = {{ transform: [{ rotate: '90deg' }] }}/>
    )
  }
  const isRcbExist = !!(rcb + '').trim()

  console.log('---last transaction--', lastTransaction)

  return (
    <View style={styles.FullFlex}>
      <ScreenHeader title={'Payment Status'} leftComponent={<View />} rightComponent={(paymentStatus === PAYMENT_STATUS.PENDING || paymentStatus === '') ? <RightHeader/> : null } />
      {((isGettingPaymentStatus || fppBonus) && !(isPolling)) ? (
        <LoadProgress visible={true} />
      ) : (
        <View style={styles.FullFlex}>
          {paymentStatus === PAYMENT_STATUS.SUCCESS && <PaymentSuccess />}
          {paymentStatus === PAYMENT_STATUS.FAILED && <PaymentFailed />}
          {(paymentStatus === PAYMENT_STATUS.PENDING || paymentStatus === '') ? <PaymentPending /> : null}
          {isFtd && isRcbExist ? (
            <View>
              <View style={styles.FtdImageContainer}>
                <CustomImage source={images['image_bonus_kyc']} style={styles.FtdImage} />
                <View style={styles.FdtTextContainer}>
                  <CustomText style={styles.VerifyPanTitleText}>
                    {translate('bonusModal.verifyPanTitle').replace('__DOC__', ftdDocType)}
                    <View style={styles.CashIconContainer}>
                      <CustomImage source={images['image_bonus_cash']} style={styles.CashIcon} />
                    </View>
                    {translate('bonusModal.bonus').replace('__BONUS__', rcb)}
                  </CustomText>
                  <CustomText style={styles.VerifyPanDescText}>
                    <CustomText style={[styles.VerifyPanDescText, styles.BoldText]}>
                      {translate('bonusModal.cashBonus').replace('__BONUS__', rcb)}
                    </CustomText>
                    {translate('bonusModal.willBeCredited').replace('__DOC__', ftdDocType)}
                  </CustomText>
                </View>
              </View>
              <View style={styles.DisclaimerContainer}>
                <View style={styles.NoteContainer}>
                  <CustomText style={styles.NoteBold}>{translate('bonusModal.note')}:</CustomText>
                  <CustomText numberOfLines={1} style={styles.Note}>
                    {translate('bonusModal.disclaimer')}
                  </CustomText>
                </View>
              </View>
              <View style={styles.FtdButtonContainer}>
                <CustomTouchableOpacity onPress={onCashierPress} style={styles.FtdCashierButton}>
                  <CustomText style={styles.FtdCashierButtonText}>CASHIER</CustomText>
                </CustomTouchableOpacity>
                <CustomTouchableOpacity onPress={onVerifyDocPress} style={styles.FtdPanButton}>
                  <CustomText style={styles.FtdPanButtonText}>{`VERIFY ${ftdDocType} TO CLAIM`}</CustomText>
                </CustomTouchableOpacity>
              </View>
            </View>
          ) : null }
        </View>
      )}
    </View>
  )
})
