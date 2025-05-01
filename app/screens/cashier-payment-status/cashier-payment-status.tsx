import React, { useEffect, useRef, useState } from 'react'
import { ScrollView, View, ActivityIndicator, Linking } from 'react-native'
import { observer } from 'mobx-react-lite'
import { StackActions, useNavigation } from '@react-navigation/native'
import Clipboard from '@react-native-clipboard/clipboard'

import { LoadProgress, ScreenHeader, CardView, CustomImage, CustomTouchableOpacity, CustomText, Icon, CustomHorizontalList, GenericErrorLottie, CustomLottieView, DepositBreakupGst, CustomView, RecentlyPlayedGames, CustomFastText, CustomShimmerPlaceholder, ShimmerType } from '@components'
import {
  convertNumberToCommasKLC,
  images,
  TRACK_EVENTS,
  DATE_FORMAT,
  trackCustomEventFB,
  trackEventFirebasePurchase,
  trackEventCleverTap,
  transformDateTime,
  deeplinkNavigate,
  REDIRECTION_TYPE,
  downloadFile,
  fixedToDecimal,
  addCommasToNumber,
  Device
} from '@utils'
import { DIALOG_STATE, SnackbarStatus, PaymentStatus, SNACKBAR_STATUS } from '@constants'
import { useStores } from '@models'
import { translate } from '@translate'
import { useTheme } from '@theme'
import { DepositLimit } from './components/deposit-limits/deposit-limit.tsx'

import { Ticket } from './components/ticket'

import { makeStyles } from './cashier-payment-status.styles'

import Collapsible from 'react-native-collapsible'
import { getImage, Lotties, SVGS } from '@assets'
import { BrowserView } from '../browser-view'
import { config } from '@config'
import { AicCard } from './components/aic-card'
import { AicCongratulationsScreen } from '@screens'

const SUCCESS_BUTTONS = {
  HomeCashGames: 'PLAY CASH GAMES',
  PokerTableMain: 'GO BACK TO TABLE',
  HomeTourneyDetails: 'PLAY TOURNAMENTS',
  Default: 'LET\'S GO'
}
const Tickets = observer<any>(({ data, ticketRedirection }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  let { tickets } = store.PaymentStore.paymentStatusInfo || {}
  if (data) {
    tickets = data
  }

  const renderTicketItem = ({ item }) => {
    const style = styles.TicketLarge
    const onClickEvent = () => {
      trackEventCleverTap(TRACK_EVENTS.TOURNAMENT_CLICK, store.AuthStore, { ...item })
    }

    return (
      <Ticket
        serverUrl={item.serverUrl}
        serverId={item.serverId}
        tourneyId={item.tourneyId}
        lobbyName={item.lobbyName}
        isNGE={item.isNGE}
        name={item.name}
        time={item.startDate}
        containerStyle={style}
        onClick={onClickEvent}
        ticketRedirection={ticketRedirection}
        displayEndTime={item.displayEndTime}
        endDate={item.endDate}
      />
    )
  }

  if (!tickets.length) return null

  return (
    <>
      <View style={styles.DashedBorder} />
      <View style={styles.TicketContainerMain}>
        <CustomHorizontalList
          data={tickets}
          renderItem={(item) => renderTicketItem(item)}
          contentContainerStyle={styles.SectionBannerContainerContent}
          showIndicator={false}
        />
      </View>
    </>
  )
})

export const DepositCodeDetails = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()

  const { depositCode, fppBonus, depositCodeDesc, rcb, tickets } = props?.data || {}
  const { ticketRedirection } = props || {}

  return (
    <CustomView>
      {!!depositCode && (
        <CustomView style={styles.DepositCodeContainer}>
          <CustomView style={styles.OfferCodeDetailsContainer}>
            {fppBonus > 0 ? <SVGS.LockedBonusIcon width={38} /> : <SVGS.DepositCodeIcon width={38} />}
            <CustomView style={styles.GstBonusHeadingContainer}>
              <CustomText style={styles.DepositCodeLabel}>
                {'Offer Applied: '}
                {depositCode}
              </CustomText>
              <CustomText style={styles.GstBonusHeading}>{depositCodeDesc}</CustomText>
            </CustomView>
            {(rcb > 0 || fppBonus > 0) && (
              <CustomView style={styles.GstBonusAmount}>
                <CustomText style={styles.GstBonusAmountText}>
                  {'₹'}
                  {addCommasToNumber(fppBonus > 0 ? Math.round(fppBonus) : Math.round(rcb))}
                </CustomText>
              </CustomView>
            )}
          </CustomView>
          {fppBonus > 0 && (
            <CustomTouchableOpacity style={styles.LearnMoreButton} onPress={() => navigation.navigate('FTDBonusDetails')}>
              <CustomText style={styles.LearnMoreText}>{'Learn more >'}</CustomText>
            </CustomTouchableOpacity>
          )}
          <Tickets data={tickets} ticketRedirection={ticketRedirection} />
        </CustomView>
      )}
    </CustomView>
  )
}

export const PaymentSuccess = observer<any>(({ onPlayCashGamesPress, goBackRoute }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()
  const [showTotalSummary, setShowTotalSummary] = useState<boolean>(false)
  const [downloadPercentage, setDownloadPercentage] = useState(0)
  const [downloading, setDownloading] = useState(false)
  const [isDownloadShimmer, setDownloadShimmer] = useState(true)
  const lightShimmerColors = [colors.palette.greyEC, colors.palette.greyFA, colors.palette.greyEC]

  const isAppMinimized = store.isAppMinimized
  const { amount, paymentStatusInfo } = store.PaymentStore
  const { aicPackageList } = store.AICStore
  const { totalBalance, pendingDeposits } = store.CashierStore

  const isMembershipAdded = paymentStatusInfo?.membershipDetails?.status === 'Success'
  const selectedAicPackage = isMembershipAdded ? (aicPackageList.find((item) => item.packageId === paymentStatusInfo?.membershipDetails?.membershipId) || null) : null

  const { depositCode, rcb, tickets, depositCodeDesc, fppBonus } = paymentStatusInfo || {}
  const currentPaymentInfo = pendingDeposits[paymentStatusInfo.txnId] || paymentStatusInfo
  const isBirthdayOfferAvailable = depositCode === (store.AppStaticConfigStore.cashierConfig?.birthdayDepositCode || 'BIRTHDAY')

  const { recentlyPlayedCashGames } = store.PokerTables

  const showBreakup = () => {
    setShowTotalSummary(!showTotalSummary)
  }
  const currencySymbol = '₹'

  const showDownloadSuccess = () => {
    const snackbarData = { id: 'paymentSuccess', status: SNACKBAR_STATUS.SUCCESS, error: 'invoice.downloadSuccess' }
    store.ToasterStore.showSnackbar(snackbarData)
  }

  const showDownloadFailed = () => {
    const snackbarData = { id: 'paymentSuccess', status: SNACKBAR_STATUS.ERROR, error: 'invoice.downloadFailed' }
    store.ToasterStore.showSnackbar(snackbarData)
  }

  const progressCallback = (res: { bytesWritten: number; contentLength: number }) => {
    const downloadPercentage = (res.bytesWritten * 100) / res.contentLength
    setDownloadPercentage(fixedToDecimal(downloadPercentage, 0, false, false))
  }

  const onTransactionNavigation = useRef(() => {
    trackEventCleverTap(TRACK_EVENTS.BIRTHDAY_VIEW_EARNING_BUTTON_CLICKED,
      store.AuthStore,
      {},
      true,
      true
    )
    navigation.navigate('CashierTransactions')
  }).current

  const downloadInvoice = () => {
    (async () => {
      trackEventCleverTap(
        TRACK_EVENTS.DOWNLOAD_INVOICE,
        store.AuthStore,
        { screenName: store.NavigationState.currentRouteName || '' },
        true,
        true
      )
      setDownloadPercentage(0)
      setDownloading(true)
      const url = await store.PaymentStore.getGstInvoiceUrl(paymentStatusInfo.txnid || paymentStatusInfo.txnId)
      if (!url) {
        showDownloadFailed()
        setDownloading(false)
        return
      }
      const supported = await Linking.canOpenURL(url)
      if (supported) {
        Linking.openURL(url)
      } else {
        (async () => {
          const isDownloadSuccessful = await downloadFile(url, progressCallback)
          if (isDownloadSuccessful) {
            showDownloadSuccess()
          } else {
            showDownloadFailed()
          }
        })()
      }
      setDownloading(false)
    })()
  }

  useEffect(() => {
    const timerInterval = setTimeout(() => {
      setDownloadShimmer(false)
    }, 2000)
    return () => {
      clearTimeout(timerInterval)
    }
  }, [] )

  const renderBirthdayOffer = () => {
    if (!isBirthdayOfferAvailable) {
      return null
    }
    return (<CustomView style={styles.BirthdayOfferContainer}>
      <CustomView style={styles.BirthdayOfferDetails}>
        <CustomImage
          style={styles.BirthdayCake}
          source={getImage('image_birthday_cake')}
          resizeMode={'contain'}
        />
        <CustomView>
          <CustomFastText style={styles.BirthdayOfferTitle}>{'Birthday Offer Redeemed'}</CustomFastText>
          <CustomView style={styles.BirthdayMoneyContainer}>
            <CustomFastText style={styles.BirthdayMoneyDesc}>
              {'Claimed '}
              <CustomFastText style={styles.BirthdayMoney}>{'₹'}{addCommasToNumber(Math.round(rcb))}</CustomFastText>
              {' Real Cash'}
            </CustomFastText>
          </CustomView>
        </CustomView>
      </CustomView>
      <CustomView style={styles.ViewEarningsContainer}>
        <CustomFastText style={styles.ViewEarningsText}>{'Amount has been credited to your wallet'}</CustomFastText>
        <CustomTouchableOpacity onPress={onTransactionNavigation} style={styles.ViewEarningsButton}>
          <CustomFastText style={styles.ViewEarningsButtonText}>{'View earnings'}</CustomFastText>
          <Icon name={'table-arrow-up'} size={12} style={styles.RightArrow} />
        </CustomTouchableOpacity>
      </CustomView>
      <CustomImage source={getImage('image_party_cap')} style={styles.BirthdayCap} />
    </CustomView>)
  }

  if ((!amount || +amount <= 0) && isMembershipAdded ) {
    return (
      <AicCongratulationsScreen route={{ params: { expiryDate: paymentStatusInfo?.membershipDetails?.membershipValidTill, isRenew: paymentStatusInfo?.membershipDetails?.type === 'renew' } }} />
    )
  }

  return (
    <CustomView style={styles.SuccessScreenContainer}>
      <CustomView style={styles.PixelEventContainer}>
        {Device.isProd
          ? (
            <BrowserView
              route={{
                params: {
                  uri: config.DEPOSIT_SUCCESS_EVENT_URL.replace('__DEPOSIT_AMOUNT__', amount)
                    .replace('__IS_FTD__', false)
                    .replace('__TRANSACTION_ID__', currentPaymentInfo?.txnid),
                  showHeader: false,
                  shouldStartLoad: false
                }
              }}
            />
          )
          : null}
      </CustomView>
      <CustomView style={styles.AmountDetailsContainer}>
        <CustomView style={styles.AmountLottieViewContainer}>
          <CustomView>
            <CustomText style={styles.AmountText}>₹{convertNumberToCommasKLC((+currentPaymentInfo?.amount) - (isMembershipAdded ? (selectedAicPackage?.discountedPrice || 0) : 0), false, true)}</CustomText>
            <CustomText style={styles.AmountSubText}>{'Money Added Successfully'}</CustomText>
            <CustomText style={styles.TotalBalance}>
              {'Updated PokerBaazi Balance '}
              {`\u20B9${convertNumberToCommasKLC(totalBalance, false, true)}`}
            </CustomText>
          </CustomView>
          {isAppMinimized
            ? (
              <View style={styles.SuccessLottie} />
            )
            : (
              <CustomLottieView source={Lotties.CashierPaymentSuccess} style={styles.SuccessLottie} autoPlay={true} loop={false} />
            )}
        </CustomView>
        <CustomView style={styles.DownloadInvoiceContainer}>
          {isDownloadShimmer
            ? (
              <CustomView>
                <CustomShimmerPlaceholder
                  shimmerType={ShimmerType.SHIMMER}
                  style={styles.DownloadShimmer}
                  shimmerColors={lightShimmerColors}
                />
              </CustomView>
            )
            : (
              <CustomTouchableOpacity disabled={downloading} onPress={downloadInvoice} style={styles.DownloadInvoiceButton}>
                {!downloading && (isDark ? <SVGS.DownloadIconDark /> : <SVGS.DownloadIcon width={16} height={16} />)}
                {downloading && <ActivityIndicator size={'small'} color={colors.inverseLoaderColor} />}
                <CustomText style={styles.DownloadInvoiceText}>
                  {downloading ? downloadPercentage > 0 && downloadPercentage + '%' : 'Invoice'}
                </CustomText>
              </CustomTouchableOpacity>
            )}
          <CustomTouchableOpacity style={styles.ViewDetailContainer} onPress={showBreakup}>
            <CustomText style={styles.ViewDetailText}>{showTotalSummary ? 'Hide Details' : 'View Details'}</CustomText>
            <Icon
              name={showTotalSummary ? 'table-arrow-up' : 'table-arrow-down'}
              size={12}
              color={isDark ? colors.palette.white : colors.palette.black212}
            />
          </CustomTouchableOpacity>
        </CustomView>
        <CustomView>
          <Collapsible collapsed={!showTotalSummary}>
            <CustomView style={styles.DepositContainerMargin}>
              <DepositBreakupGst data={currentPaymentInfo} selectedAicPackage={selectedAicPackage}/>
            </CustomView>
          </Collapsible>
        </CustomView>
      </CustomView>
      {isMembershipAdded && selectedAicPackage && <AicCard validTillDate={paymentStatusInfo?.membershipDetails?.membershipValidTill}/> }
      {renderBirthdayOffer()}

      {!!depositCode && !isBirthdayOfferAvailable && (
        <CustomView style={styles.DepositCodeContainer}>
          <CustomView style={styles.OfferCodeDetailsContainer}>
            {fppBonus > 0 ? <SVGS.LockedBonusIcon width={38} /> : <SVGS.DepositCodeIcon width={38} />}
            <CustomView style={styles.GstBonusHeadingContainer}>
              <CustomText style={styles.DepositCodeLabel}>
                {'Offer Applied: '}
                {depositCode}
              </CustomText>
              <CustomText style={styles.GstBonusHeading}>{depositCodeDesc}</CustomText>
            </CustomView>
            {(rcb > 0 || fppBonus > 0) && (
              <CustomView style={styles.GstBonusAmount}>
                <CustomText style={styles.GstBonusAmountText}>
                  {currencySymbol}
                  {fppBonus > 0 ? Math.round(fppBonus) : Math.round(rcb)}
                </CustomText>
              </CustomView>
            )}
          </CustomView>
          {fppBonus > 0 && (
            <CustomTouchableOpacity style={styles.LearnMoreButton} onPress={() => navigation.navigate('FTDBonusDetails')}>
              <CustomText style={styles.LearnMoreText}>{'Learn more >'}</CustomText>
            </CustomTouchableOpacity>
          )}
          <Tickets />
        </CustomView>
      )}

      <CustomView style={styles.ButtonContainer}>
        <CustomTouchableOpacity style={[styles.Button, styles.SuccessButton]} onPress={onPlayCashGamesPress}>
          <CustomText style={styles.ButtonText}>{SUCCESS_BUTTONS[goBackRoute] || SUCCESS_BUTTONS.Default}</CustomText>
          <Icon name={'more-arrow'} size={12} color={colors.palette.white} />
        </CustomTouchableOpacity>
      </CustomView>

      <DepositLimit />

      {!tickets.length && recentlyPlayedCashGames?.length
        ? (
          <CustomView style={styles.RecentlyPlayedContainer}>
            <CustomText style={styles.RecentlyPlayedText}>{'Recently played games'}</CustomText>
            <CustomText ellipsizeMode="clip" numberOfLines={1} style={styles.DottedLine}>
              ------------------------------------------------------------------------------------------------------------------------------
            </CustomText>
            <RecentlyPlayedGames from={'CASHIER_ADD_CASH_SUCCESS'} />
          </CustomView>
        )
        : null}
    </CustomView>
  )
})

const PaymentFailed = observer<any>(({ goBackRoute, goBackRouteParams, navigateTo }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()

  const [isCopied, setCopied] = useState(false)
  const lottieRef = useRef<any>(null)

  const isAppMinimized = store.isAppMinimized
  const { amount, paymentStatusInfo, selectedPaymentMethod, aicMembershipDepositAmount } = store.PaymentStore
  const { depositCode, minDepositForAppliedCode, txnid, updatedDate } = paymentStatusInfo || {}
  const transactionDate = transformDateTime(updatedDate, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss, DATE_FORMAT.DD_MMM_YYYY)
  const transactionTime = transformDateTime(updatedDate, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss, DATE_FORMAT.hh_mm_A)
  const transactionDateAndTime = `${transactionDate} at ${transactionTime}`

  useEffect(() => {
    if (!isAppMinimized) {
      lottieRef.current?.play()
    }
  }, [isAppMinimized])

  const onCopyTransactionIdPress = useRef(() => {
    Clipboard.setString(txnid)
    setCopied(true)
  }).current

  const onNeedHelpPress = useRef(() => {
    trackEventCleverTap(TRACK_EVENTS.CLICK_CHAT_SUPPORT, store.AuthStore)
    deeplinkNavigate({ redirectionType: REDIRECTION_TYPE.CHAT_BOT }, 'PaymentFailed')
  }).current

  const onTryAgainPress = () => {
    trackEventCleverTap(TRACK_EVENTS.TRY_ANOTHER_PAYMENT_METHOD_CLICK, store.AuthStore, {
      payment_amount: amount,
      offer_applied: depositCode,
      payment_mode: selectedPaymentMethod
    })
    navigateTo('CashierAddCash', {
      amount,
      couponApplied: depositCode,
      couponMinDeposit: minDepositForAppliedCode,
      goBackRoute,
      goBackRouteParams,
      shouldFetchAicPackageData: false
    })
  }

  return (
    <View style={styles.PaymentContainerMain}>
      <CardView style={styles.PrimaryCard}>
        <CustomLottieView ref={lottieRef} source={Lotties.CashierPaymentFailed} style={styles.FailedLottie} autoPlay={true} loop={true} />
        <View style={styles.PaymentStatusContainer}>
          <View style={styles.PaymentStatusTextContainer}>
            <Icon name={'header-cross-filled'} size={16} color={colors.palette.redF4} />
            <CustomText style={styles.PaymentStatusText}>Payment Failed</CustomText>
          </View>
          <CustomText style={styles.PaymentDescription}>
            If money was deducted from your bank account, kindly contact your bank with the Transaction ID.
          </CustomText>
          <CustomText style={styles.Amount}>₹{convertNumberToCommasKLC(amount + aicMembershipDepositAmount, false, true)}</CustomText>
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
        <CustomText style={styles.TransactionDesc}>Your transaction summary is mentioned below:</CustomText>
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
            <CustomText style={styles.TransactionCellValue}>{transactionDateAndTime}</CustomText>
          </View>
        </View>
      </View>

      <View style={styles.FaqContainer}>
        <CustomText style={styles.FaqText}>

          Need help?
          <CustomText onPress={onNeedHelpPress} style={styles.ClickHere}>
            Contact chat support
          </CustomText>
        </CustomText>
      </View>
    </View>
  )
})

export const CashierPaymentStatus = observer(({ route }: any) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const store = useStores()

  const { amount, paymentStatusInfo } = store.PaymentStore
  const { pendingDeposits } = store.CashierStore
  let releaseDocument = paymentStatusInfo?.releaseDocument
  const { rcb, bonusStatus, aadharDigilockerUrl, releaseMessage, digiLockerUrlError } = paymentStatusInfo || {}
  releaseDocument = 'KYC'
  const { goBackRoute, goBackRouteParams } = route?.params || {}

  const isMembershipAdded = paymentStatusInfo?.membershipDetails?.status === 'Success'

  const currentPaymentInfo = pendingDeposits[paymentStatusInfo.txnId] || paymentStatusInfo
  const [isLoading, setLoading] = useState(true)

  const paymentStatus = currentPaymentInfo.paymentStatus?.toLowerCase()

  const isBonusPending = (bonusStatus || '').toLowerCase() === 'pending'
  const ftdDocType = (releaseDocument || 'KYC').toUpperCase()

  const navigateTo = (screenName: string, params?: any) => {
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

  const onVerifyDocPress = () => {
    if (digiLockerUrlError) {
      store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'accountApi.digiLockerUrlError' })
    } else if (releaseMessage) {
      store.ToasterStore.showDialog(
        {
          status: DIALOG_STATE.REQUESTED,
          header: translate('accountApi.ftdHeader'),
          message: releaseMessage,
          note: null,
          buttons: []
        },
        { translate: false }
      )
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
        trackEventFirebasePurchase(currentPaymentInfo.txnid, amount, currentPaymentInfo.appliedDepositCode)
        trackCustomEventFB(TRACK_EVENTS.ADD_CASH_SUCCESS, store.AuthStore)
      } else if (paymentStatus === PaymentStatus.PENDING) {
        trackCustomEventFB(TRACK_EVENTS.ADD_CASH_PENDING, store.AuthStore)
      } else if (paymentStatus === PaymentStatus.FAILED) {
        trackCustomEventFB(TRACK_EVENTS.ADD_CASH_FAILED, store.AuthStore)
      } else if (paymentStatus === PaymentStatus.REFUND_INITIATED) {
        trackCustomEventFB(TRACK_EVENTS.ADD_CASH_FAILED, store.AuthStore)
      }
    }
  }, [currentPaymentInfo])

  useEffect(() =>
    // store.PaymentStore.getCurrentPaymentStatus()
    () => {
      store.PaymentStore.clearPaymentData()
    }
  , [])

  const isRcbExist = !!(rcb + '').trim()

  if (!paymentStatus || isLoading) {
    return <LoadProgress visible={true} />
  } else if (currentPaymentInfo.error) {
    return (
      <View style={styles.ErrorContainer}>
        <GenericErrorLottie
          detail={translate('emptyStateMessages.somethingWentWrong')}
          lottieSource={images.image_no_internet}
          isLottie={false}
          isImage={true}
        />
        <CustomTouchableOpacity style={styles.RetryButtonContainer} onPress={handleRetry}>
          <CustomText style={styles.RetryButtonText}>RETRY</CustomText>
        </CustomTouchableOpacity>
      </View>
    )
  } else {
    return (
      <View style={styles.Container}>
        {(paymentStatus !== PaymentStatus.PENDING && !((!amount || +amount <= 0) && isMembershipAdded && paymentStatus === PaymentStatus.SUCCESS )) ? <ScreenHeader title={'Payment Status'} leftComponent={<View />} /> : null}

        <ScrollView contentContainerStyle={styles.ScrollView}>
          {[PaymentStatus.FAILED, PaymentStatus.REFUND_INITIATED].includes(paymentStatus)
            ? (
              <PaymentFailed goBackRoute={goBackRoute} goBackRouteParams={goBackRouteParams} navigateTo={navigateTo} />
            )
            : null}
          {paymentStatus === PaymentStatus.SUCCESS
            ? (
              <PaymentSuccess onPlayCashGamesPress={onPlayCashGamesPress} goBackRoute={goBackRoute} />
            )
            : null}

          {isBonusPending && isRcbExist
            ? (
              <View>
                <View style={styles.FtdImageContainer}>
                  <CustomImage source={getImage('image_bonus_kyc')} style={styles.FtdImage} />
                  <View style={styles.FdtTextContainer}>
                    <CustomText style={styles.VerifyPanTitleText}>
                      {translate('bonusModal.verifyPanTitle').replace('__DOC__', ftdDocType)}
                      <View style={styles.CashIconContainer}>
                        <CustomImage source={getImage('image_bonus_cash')} style={styles.CashIcon} />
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
            )
            : null}
        </ScrollView>
      </View>
    )
  }
})
