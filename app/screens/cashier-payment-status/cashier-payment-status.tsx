import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { StackActions, useNavigation } from '@react-navigation/native'
import Clipboard from '@react-native-community/clipboard'

import { LoadProgress, ScreenHeader, CardView, CustomImage, CustomTouchableOpacity, CustomText, CashGameListItem, Icon, CustomHorizontalList, GenericErrorLottie, CustomLottieView } from '@components'
import { convertNumberToCommasKLC, images, TRACK_EVENTS, DATE_FORMAT, trackCustomEventFB, Device, trackEventFirebasePurchase, trackEventCleverTap, transformDateTime, deeplinkNavigate, REDIRECTION_TYPE } from '@utils'
import { DIALOG_STATE, COIN_TYPE, GAME_LIST_TYPE, LOBBY_ID, SnackbarStatus, PaymentStatus } from '@constants'
import { useStores } from '@models'
import { config } from '@config'
import { translate } from '@translate'
import { useTheme } from '@theme'

import { BrowserView } from '../browser-view'
import { Ticket } from './components/ticket'

import { makeStyles } from './cashier-payment-status.styles'

import successLottie from './assets/success-lottie.json'
import failedLottie from './assets/failed-lottie.json'
import confettiLottie from './assets/confetti-lottie.json'
import { MissionsFtdSuccess } from '../missions-ftd-success'

const recentlyPlayedCache = {}

const SUCCESS_BUTTONS = {
  HomeCashGames: 'PLAY CASH GAMES',
  PokerTableMain: 'GO BACK TO TABLE',
  HomeTourneyDetails: 'PLAY TOURNAMENTS',
  Default: `LET'S GO`,
}
const Tickets = observer<any>(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const { tickets } = store.PaymentStore.paymentStatusInfo || {}

  const renderTicketItem = ({ item }) => {

    const style = tickets.length > 1 ? styles.TicketSmall : styles.TicketLarge
    const onClickEvent = () => {
      trackEventCleverTap(TRACK_EVENTS.TOURNAMENT_CLICK, store.AuthStore, { ...item })
    }

    return (
      <Ticket
        serverUrl={item.serverUrl}
        serverId={item.serverId}
        tourneyId={item.tourneyId}
        name={item.name}
        time={item.startDate}
        containerStyle={style}
        onClick={onClickEvent}
      />
    )

  }

  if (!tickets.length) return null

  return (
    <>
      <CustomText style={styles.TicketHeader}>
        Ticket for Tournament <CustomText style={styles.Registered}>(Registered)</CustomText>
      </CustomText>
      <View style={styles.TicketContainerMain}>
        <CustomHorizontalList
          data={tickets}
          renderItem={(item) => renderTicketItem(item)}
          containerStyle={styles.SectionBannerContainer}
          contentContainerStyle={styles.SectionBannerContainerContent}
          showIndicator={false}
        />
      </View>
      <View style={styles.DashedBorder} />
    </>
  )
})

const RecommendedGames = observer<any>(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const navigation = useNavigation()

  const { ringList } = store.HomeCashGamesGroupsStore
  const { recentlyPlayedCashGames } = store.PokerTables
  const recentlyPlayedCashGame = recentlyPlayedCashGames?.[0]

  const onPressRecommendedGame = useRef((item) => {
    trackEventCleverTap(TRACK_EVENTS.RECENTLY_PLAYED_CASH_ITEM_CLICKED, store.AuthStore, { ...item })
    navigation.navigate('HomeCashGamesItemModal', { item })
  }).current

  const renderRecentlyPlayedItem = useCallback((cashGamesItem) => {
    const recentlyPlayedItem = {
      bigBlind: cashGamesItem.bigBlind,
      coinType: COIN_TYPE.CASH,
      id: 0,
      gameId: cashGamesItem.gameType,
      listType: GAME_LIST_TYPE.CASH_GAME,
      minBuyIn: 0,
      playersCount: 0,
      smallBlind: cashGamesItem.smallBlind,
      lobbyId: LOBBY_ID.RING_GAME,
      coinTypeId: COIN_TYPE.CASH,
      newGameEngine: false
    }

    const cacheKey = `${cashGamesItem.gameType}-${cashGamesItem.smallBlind}-${cashGamesItem.bigBlind}`
    const realCashGamesItem = ringList?.find(item => {
      return (
        (item.gameId === cashGamesItem.gameType) &&
        (item.smallBlind === cashGamesItem.smallBlind) &&
        (item.bigBlind === cashGamesItem.bigBlind)
      )
    })
    recentlyPlayedItem.minBuyIn = realCashGamesItem?.minBuyIn || recentlyPlayedCache[cacheKey]?.minBuyIn || 0
    recentlyPlayedItem.playersCount = realCashGamesItem?.playersCount || recentlyPlayedCache[cacheKey]?.playersCount || 0
    recentlyPlayedItem.coinTypeId = realCashGamesItem?.coinTypeId || recentlyPlayedCache[cacheKey]?.coinTypeId || COIN_TYPE.CASH
    recentlyPlayedItem.coinType = realCashGamesItem?.coinType || recentlyPlayedCache[cacheKey]?.coinType || COIN_TYPE.CASH
    recentlyPlayedItem.lobbyId = realCashGamesItem?.lobbyId || recentlyPlayedCache[cacheKey]?.lobbyId || LOBBY_ID.RING_GAME
    recentlyPlayedItem.newGameEngine = realCashGamesItem?.newGameEngine || recentlyPlayedCache[cacheKey]?.newGameEngine || false

    recentlyPlayedCache[cacheKey] = recentlyPlayedItem

    return (
      <CashGameListItem
        key={`${recentlyPlayedItem.gameId}-${recentlyPlayedItem.bigBlind}-${recentlyPlayedItem.smallBlind}`}
        item={recentlyPlayedItem}
        isPlaceholder={false}
        onPress={() => onPressRecommendedGame(recentlyPlayedItem)}
        onLongPress={() => {}}
        isLoading={false}
        containerStyle={styles.CashGameListItem}
      />
    )
  }, [ringList, isDark])

  if (recentlyPlayedCashGame) {
    return (
      <>
        <CustomText style={styles.RecommendedGameHeader}>Recently Played Game</CustomText>
        <View style={[styles.DashedBorder, styles.MarginBottom]} />
        {renderRecentlyPlayedItem(recentlyPlayedCashGame)}
      </>
    )
  }
  return null
})

const PaymentSuccess = observer<any>(({ onPlayCashGamesPress, goBackRoute }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()

  const isAppMinimized = store.isAppMinimized
  const { amount, paymentStatusInfo } = store.PaymentStore
  const { totalBalance, pendingDeposits, } = store.CashierStore

  const { updatedDate, totalAmount, depositCode, rcb, tickets, isFtd } = paymentStatusInfo || {}
  const currentPaymentInfo = pendingDeposits[paymentStatusInfo.txnId] || paymentStatusInfo
  const transactionDate = transformDateTime(updatedDate, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss, 'DD MMM, YYYY [at] hh:mm A')

  return (
    <View style={styles.PaymentContainerMain}>
      <View style={styles.PixelEventContainer}>
        {Device.isProd ? (
          <BrowserView
            route={{
              params: {
                uri: config.DEPOSIT_SUCCESS_EVENT_URL
                  .replace('__DEPOSIT_AMOUNT__', totalAmount)
                  .replace('__IS_FTD__', isFtd)
                  .replace('__TRANSACTION_ID__', currentPaymentInfo?.txnid),
                showHeader: false,
                shouldStartLoad: false,
              },
            }}
          />
        ) : null}
      </View>
      <CardView style={styles.PrimaryCard}>
        {isAppMinimized ? <View style={styles.SuccessLottie} /> : <CustomLottieView source={successLottie} style={styles.SuccessLottie} autoPlay={true} loop={true} />}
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
          <CustomText style={styles.PaymentLabel}>You’ve deposited</CustomText>
          <CustomText style={styles.Amount}>₹{convertNumberToCommasKLC(amount, false, true)}</CustomText>
          {!!rcb && (
            <CustomText style={styles.DepositText}>
              <CustomText style={styles.DepositTextBold}>+{Math.round((rcb / (totalAmount - rcb)) * 100)}% Bonus: </CustomText>₹
              {Math.round(rcb)} Added
            </CustomText>
          )}
          {<CustomText style={styles.BalanceHeader}>
            Total Balance <CustomText style={styles.TotalBalance}>= {`\u20B9${convertNumberToCommasKLC(totalBalance, false, true)}`}</CustomText>
          </CustomText> }
        </View>

        <Tickets />

        <View style={styles.ButtonContainer}>
          <CustomTouchableOpacity style={[styles.Button, styles.SuccessButton]} onPress={onPlayCashGamesPress} >
            <CustomText style={styles.ButtonText}>{SUCCESS_BUTTONS[goBackRoute] || SUCCESS_BUTTONS.Default}</CustomText>
            <Icon name={'more-arrow'} size={12} color={colors.palette.white}/>
          </CustomTouchableOpacity>
        </View>
        {!tickets.length ? <RecommendedGames /> : null }
      </CardView>
      <View style={styles.SecondaryCard}/>
    </View>
  )
})

const PaymentFailed = observer<any>(({ goBackRoute, goBackRouteParams, navigateTo }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const store = useStores()

  const [isCopied, setCopied] = useState(false)

  const isAppMinimized = store.isAppMinimized
  const { amount, paymentStatusInfo, selectedPaymentMethod } = store.PaymentStore
  const { depositCode, minDepositForAppliedCode, txnid, updatedDate } = paymentStatusInfo || {}
  const transactionDate = transformDateTime(updatedDate, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss, 'DD MMM, YYYY [at] hh:mm A')

  const onCopyTransactionIdPress = useRef(() => {
    Clipboard.setString(txnid)
    setCopied(true)
  }).current

  const onNeedHelpPress = useRef(() => {
    trackEventCleverTap(TRACK_EVENTS.CLICK_CHAT_SUPPORT, store.AuthStore)
    deeplinkNavigate(navigation, { redirectionType: REDIRECTION_TYPE.CHAT_BOT }, store, 'PaymentFailed')
  }).current

  const onTryAgainPress = () => {
    trackEventCleverTap(TRACK_EVENTS.TRY_ANOTHER_PAYMENT_METHOD_CLICK, store.AuthStore, {
      payment_amount: amount,
      offer_applied: depositCode,
      payment_mode: selectedPaymentMethod
    })
    navigateTo('CashierAddCash', { amount, couponApplied: depositCode, couponMinDeposit: minDepositForAppliedCode, goBackRoute, goBackRouteParams })
  }

  return (
    <View style={styles.PaymentContainerMain}>
      <CardView style={styles.PrimaryCard}>
        {isAppMinimized ? <View style={styles.FailedLottie}/> : <CustomLottieView source={failedLottie} style={styles.FailedLottie} autoPlay={true} loop={true} />}
        <View style={styles.PaymentStatusContainer}>
          <View style={styles.PaymentStatusTextContainer}>
            <Icon name={'header-cross-filled'} size={16} color={colors.palette.redF4} />
            <CustomText style={styles.PaymentStatusText}>Payment Failed</CustomText>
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
            <CustomTouchableOpacity onPress={onCopyTransactionIdPress}>
              <CustomText style={styles.TransactionCellValue}>
                {txnid} <Icon name={'copy-icon'} size={15} color={isCopied ? colors.palette.primaryColor : colors.palette.gre7A7} />
              </CustomText>
            </CustomTouchableOpacity>
          </View>
          <View style={styles.Row}>
            <CustomText style={styles.TransactionCellLabel}>Date and Time</CustomText>
            <CustomText style={styles.TransactionCellValue}>{transactionDate}</CustomText>
          </View>
        </View>
      </View>

      <View style={styles.FaqContainer}>
        <CustomText style={styles.FaqText}> Need more help?  <CustomText onPress={onNeedHelpPress} style={styles.ClickHere}>Chat with us</CustomText></CustomText>
      </View>
    </View>
  )
})

export const CashierPaymentStatus = observer(({ route }: any) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const store = useStores()
  const { activeMissions } = store.MissionsStore
  const missions = activeMissions?.missions

  const isAppMinimized = store.isAppMinimized
  const { amount, paymentStatusInfo } = store.PaymentStore
  const { pendingDeposits } = store.CashierStore
  const { rcb, fppBonus, bonusStatus, releaseDocument, aadharDigilockerUrl, releaseMessage, digiLockerUrlError, isFtd } = paymentStatusInfo || {}
  const { goBackRoute, goBackRouteParams } = route?.params || {}

  const currentPaymentInfo = pendingDeposits[paymentStatusInfo.txnId] || paymentStatusInfo

  const [isLoading, setLoading] = useState(true)

  const paymentStatus = currentPaymentInfo.paymentStatus?.toLowerCase()

  const isBonusPending = (bonusStatus || '').toLowerCase() === 'pending'
  const ftdDocType = (releaseDocument || 'KYC').toUpperCase()

  const navigateTo = (screenName, params?: any) => {
    navigation.dispatch(StackActions.popToTop())
    navigation.navigate(screenName, params)
  }
  const onPlayCashGamesPress = () => {

    if (['HomeCashGames', 'PokerTableMain', 'HomeTourneyDetails'].includes(goBackRoute)) {
      trackEventCleverTap(TRACK_EVENTS.PLAY_CASH_GAMES_CLICK, store.AuthStore, { redirection_screen: goBackRoute })
      navigateTo(goBackRoute, goBackRouteParams)
    } else {
      trackEventCleverTap(TRACK_EVENTS.PLAY_CASH_GAMES_CLICK, store.AuthStore, { redirection_screen: 'Home' })
      navigateTo('Home', goBackRouteParams)
    }
  }

  const onCashierPress = () => {
    navigateTo('Cashier')
  }

  const isMissionAvailableForUser = () => {
    return missions.find(item => item.taskType === 'ftd' && item.targetValue <= amount)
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
      navigateTo('DrawerKycWrapper', { releaseDocument, aadharDigilockerUrl })
    }
  }

  const handleRetry = () => {
    setLoading(true)
    store.PaymentStore.getCurrentPaymentStatus()
  }

  useEffect(() => {
    if (currentPaymentInfo.txnid || currentPaymentInfo.error) {
      setLoading(false)
    }
  }, [currentPaymentInfo])

  useEffect(() => {
    if (currentPaymentInfo?.paymentStatus) {
      if (paymentStatus === PaymentStatus.SUCCESS) {
        store.CashierStore.getCashierData(false)
        trackEventFirebasePurchase(store.AuthStore, currentPaymentInfo.txnid, amount, currentPaymentInfo.appliedDepositCode)
        trackCustomEventFB(TRACK_EVENTS.ADD_CASH_SUCCESS, store.AuthStore)
        if (fppBonus) {
          navigateTo('FTDBonusDetails')
        }
      } else if (paymentStatus === PaymentStatus.PENDING) {
        trackCustomEventFB(TRACK_EVENTS.ADD_CASH_PENDING, store.AuthStore)
      } else if (paymentStatus === PaymentStatus.FAILED) {
        trackCustomEventFB(TRACK_EVENTS.ADD_CASH_FAILED, store.AuthStore)
      } else if (paymentStatus === PaymentStatus.REFUND_INITIATED) {
        trackCustomEventFB(TRACK_EVENTS.ADD_CASH_FAILED, store.AuthStore)
      }
    }
  }, [currentPaymentInfo])

  useEffect(() => {
    // store.PaymentStore.getCurrentPaymentStatus()
    return () => {
      store.PaymentStore.clearPaymentData()
    }
  }, [])

  const isRcbExist = !!(rcb + '').trim()

  if (fppBonus || !paymentStatus || isLoading) {
    return (<LoadProgress visible={true} />)
  } else if (currentPaymentInfo.error) {
    return (
      <View style={styles.ErrorContainer}>
        <GenericErrorLottie
          detail={translate('emptyStateMessages.somethingWentWrong')}
          lottieSource={images['image_no_internet']}
          isLottie={false}
          isImage={true}
        />
        <CustomTouchableOpacity style={styles.RetryButtonContainer} onPress={handleRetry}>
          <CustomText style={styles.RetryButtonText}>RETRY</CustomText>
        </CustomTouchableOpacity>
      </View>
    )
  } else if (paymentStatus === PaymentStatus.SUCCESS && isFtd && isMissionAvailableForUser()) {
    const { maxBonus, maxBonusAmount, bonusAmount } = paymentStatusInfo || {}
    return <MissionsFtdSuccess amount={amount}
        bonusAmount={bonusAmount}
        maxBonus={maxBonus}
        maxBonusAmount={maxBonusAmount} />
  }
  else {
    return (
      <View style={styles.Container}>
        {
          paymentStatus !== PaymentStatus.PENDING
            ? <ScreenHeader title={'Payment Status'} leftComponent={<View />} />
            : null
        }

        {
          paymentStatus === PaymentStatus.SUCCESS
            ? isAppMinimized
              ? <View style={styles.ConfettiLottie}/>
              : <CustomLottieView source={confettiLottie} style={styles.ConfettiLottie} autoPlay={true} loop={true} speed={0.6} />
            : null
        }

        <ScrollView>
        {[PaymentStatus.FAILED, PaymentStatus.REFUND_INITIATED].includes(paymentStatus) ? <PaymentFailed goBackRoute={goBackRoute} goBackRouteParams={goBackRouteParams} navigateTo={navigateTo}/> : null}
        {paymentStatus === PaymentStatus.SUCCESS ? <PaymentSuccess onPlayCashGamesPress={onPlayCashGamesPress} goBackRoute={goBackRoute}/> : null}

        {isBonusPending && isRcbExist ? (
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
        ) : null}
        </ScrollView>
      </View>
    )
  }
})
