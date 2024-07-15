import React, { Fragment, useCallback, useEffect, useRef, useState } from 'react'

import { makeStyles } from './transaction-summary.styles'
import {
  CustomButton,
  CustomLottieView,
  CustomScrollView,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  Dots,
  Icon,
  ScreenHeader,
} from '@components'
import { Device } from '@baazi-games/rn-utils-device'
import { useTheme } from '@theme'
import { useNavigation } from '@react-navigation/native'
import Collapsible from 'react-native-collapsible'

import InstantSuccessful from '../../assets/instant-successful.svg'
import VerifiedIcon from '../../assets/verified-icon.svg'

import Clipboard from '@react-native-clipboard/clipboard'
import { TransactionType, WithdrawPaymentStatus, WithdrawalType } from '@constants'
import { ActivityIndicator, AppState, AppStateStatus, RefreshControl } from 'react-native'

import ArrowDownIcon from '../../../cashier-withdraw-funds-v2/assets/arrow-down.svg'
import ArrowDownWhiteIcon from '../../../cashier-withdraw-funds-v2/assets/arrow-down-white.svg'
import { addCommasToNumber, fixedToDecimal } from '@baazi-games/js-common-utils'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'

interface TransactionSummaryProps {
  statusTitle: string
  statusSubTitle: string
  lottieSource?: any
  ImageSource: any
  amount: number
  dateTime: string
  breakup?: ObjectType
  txnId: string | number
  statusType: WithdrawPaymentStatus
  userInteractionDetail: ObjectType
  taxes: number
  modeType: string
  withdrawBreakupDetails: ObjectType
  utrNumber: number
  bankDetails: ObjectType
  isFailedTransaction: boolean
  enablePullDownToRefresh: boolean
  onRefresh: FunctionType
  sendEventsOnTap: FunctionType
  onPressNeedHelp: FunctionType
  onBackButtonPress: FunctionType
  requestedAmount: number
  openDeductionInfo: FunctionType
}

export const TransactionSummary = (props: TransactionSummaryProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const {
    txnId,
    statusTitle,
    statusSubTitle,
    lottieSource,
    amount,
    breakup,
    ImageSource,
    statusType,
    userInteractionDetail,
    taxes,
    modeType,
    withdrawBreakupDetails,
    utrNumber,
    bankDetails = {},
    isFailedTransaction,
    enablePullDownToRefresh,
    onRefresh,
    sendEventsOnTap,
    onPressNeedHelp,
    requestedAmount,
    onBackButtonPress,
    openDeductionInfo,
  } = props
  const [showBreakup, setShowBreakup] = useState(false)
  const scrollViewRef = useRef()
  const [isCopied, setCopied] = useState(false)
  const [isTaxCollapsed, setTaxCollapsed] = useState(true)
  const [isRefreshing, setRefreshing] = useState(false)
  const isViewDetailsClicked = useRef(false)
  const [isFetchingStatus, setIsFetchingStatus] = useState(false)
  const lottieRef = useRef(null)

  const navigation = useNavigation()
  const store = useStores()

  function handleAppStateChange(nextAppState: AppStateStatus) {
    if (nextAppState === 'active') {
      lottieRef.current?.play()
    }
  }

  useEffect(() => {
    const subscription = AppState.addEventListener('change', handleAppStateChange)
    return () => {
      subscription.remove()
    }
  }, [])

  const onClickBackToHome = useCallback(() => {
    sendEventsOnTap?.({ tabs: 'home' })
    navigation.navigate('Home')
  }, [])

  const onClickMyTransactions = useCallback(() => {
    if (isFailedTransaction) {
      navigation.navigate('CashierWithdrawPaymentMode')
    } else {
      sendEventsOnTap?.({ tabs: 'my_transactions' })
      navigation.navigate('CashierTransactions', {
        tab: TransactionType.WITHDRAWALS,
        shouldFetchLastTransaction: true,
        goBackRoute: 'Home',
      })
    }
  }, [isFailedTransaction])

  const onClickNeedHelp = () => {
    onPressNeedHelp()
    sendEventsOnTap?.({ tabs: 'need_help' })
  }

  const onClickViewDetails = () => {
    if (!isViewDetailsClicked.current) {
      sendEventsOnTap?.({ tabs: 'view_details' })
      isViewDetailsClicked.current = true
    }
    if (showBreakup) {
      setTaxCollapsed(true)
    }
    setShowBreakup(!showBreakup)
  }

  const onCopyTransactionIdPress = () => {
    Clipboard.setString(String(utrNumber || txnId))
    setCopied(true)
  }

  const isSuccessLottie = () => {
    return statusType === WithdrawPaymentStatus.SUCCESS || statusType === WithdrawPaymentStatus.WITHDRAW_PLACED
  }

  const onRefreshScrollView = async () => {
    setRefreshing(true)
    setIsFetchingStatus(true)
    const time = Date.now()
    await onRefresh()
    const currentTime = Date.now()
    setTimeout(
      () => {
        setIsFetchingStatus(false)
      },
      3000 - (currentTime - time > 3000 ? 3000 : currentTime - time),
    )
    setRefreshing(false)
  }

  const onTaxBreakupPress = () => {
    setTaxCollapsed(!isTaxCollapsed)
    trackEventCleverTap(
      TRACK_EVENTS.SEE_HOW_IT_IS_CALCULATED_DEPOSIT,
      store.AuthStore,
      { screenName: store.NavigationState.currentRouteName || '' },
      true,
      true,
    )
  }

  const Breakup = () => {
    return (
      <CustomView style={styles.BreakupContainer}>
        <CustomView style={styles.HorizontalPadding}>
          <CustomView style={styles.TobePaidContainer}>
            <CustomText style={styles.BoldText}>{'Requested Amount '}</CustomText>
            <CustomText style={styles.BoldText}>₹{requestedAmount}</CustomText>
          </CustomView>
          <CustomText ellipsizeMode="clip" numberOfLines={1} style={styles.DottedLine}>
            ------------------------------------------------------------------------------------------------------------------------------
          </CustomText>
          <CustomView style={styles.RowCentered}>
            <CustomText style={styles.BreakupHeaderText}>Deductions </CustomText>
            <CustomTouchableOpacity onPress={openDeductionInfo} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <Icon name={'info-icon-cashier'} size={16} color={colors.palette.grey909} />
            </CustomTouchableOpacity>
          </CustomView>
          <CustomView style={[styles.RowCentered, styles.JustifyBetween, styles.TaxContainer]}>
            <CustomText style={styles.BreakupTexts}>TDS Applicable </CustomText>
            <CustomText style={styles.BreakupTexts}>
              {modeType === WithdrawalType.INSTANT ? `${Number(taxes) > 0 ? '-' : ''} \u20B9${taxes}` : 'To be calculated'}
            </CustomText>
          </CustomView>

          {modeType === WithdrawalType.INSTANT ? (
            <CustomTouchableOpacity style={[styles.RowCentered, styles.TaxesBreakupButton]} onPress={onTaxBreakupPress}>
              <CustomText style={styles.TaxesBreakupButtonText}>{'See how this is calculated  '}</CustomText>
              {isDark ? (
                <ArrowDownWhiteIcon style={!isTaxCollapsed && styles.Rotate180} />
              ) : (
                <ArrowDownIcon style={!isTaxCollapsed && styles.Rotate180} />
              )}
            </CustomTouchableOpacity>
          ) : <CustomView style={styles.TdsApplicable}>
          <Icon name={'info-icon-cashier'} size={18} style={styles.TdsApplicableIcon}/>
          <CustomText style={styles.TdsText}>TDS will be calculated as per your tax ledger at the time of processing your request</CustomText>
        </CustomView>
          }
        </CustomView>

        {modeType === WithdrawalType.INSTANT ? (
          <Collapsible collapsed={isTaxCollapsed} style={styles.TaxesContainer}>
            {breakup.map(({ info, value, isNegative }, index) => (
              <Fragment key={`info-${index}`}>
                <CustomView style={styles.TaxesItemContainer}>
                  <CustomText style={styles.BreakupDetailTexts}>{info}</CustomText>
                  <CustomText style={styles.BreakupDetailTexts}>
                    {isNegative ? '-' : ''}
                    {'\u20B9'}
                    {addCommasToNumber(fixedToDecimal(value, 2, true, true))}
                  </CustomText>
                </CustomView>
              </Fragment>
            ))}
          </Collapsible>
        ) : null}

        <CustomView style={styles.HorizontalPadding}>
          <CustomView style={styles.BreakupItemContainer}>
            <CustomText style={styles.BreakupTexts}>
              {`${modeType === WithdrawalType.INSTANT ? 'Instant' : 'Standard'} withdrawal fee ${
                withdrawBreakupDetails.applicableFeeRate ? '@' + withdrawBreakupDetails.applicableFeeRate + '%' : ''
              }`}
            </CustomText>
            <CustomView style={styles.RowCentered}>
              {withdrawBreakupDetails.applicableFeeAmount > withdrawBreakupDetails.finalFeeAmount &&
                withdrawBreakupDetails.applicableFeeAmount > 0 && (
                  <CustomText style={[styles.LineThrough, styles.LightGreySmallText]}>
                    -₹{withdrawBreakupDetails.applicableFeeAmount}
                  </CustomText>
              )}
              {withdrawBreakupDetails?.finalFeeAmount > 0 ? (
                <CustomText style={styles.BlackMediumText}>{'-' + '\u20B9' + withdrawBreakupDetails?.finalFeeAmount}</CustomText>
              ) : (
                <CustomText style={styles.GreenText}>FREE</CustomText>
              )}
            </CustomView>
          </CustomView>

          <CustomText ellipsizeMode="clip" numberOfLines={1} style={styles.DottedLine}>
            ------------------------------------------------------------------------------------------------------------------------------
          </CustomText>

          <CustomView style={styles.TobePaidContainer}>
            <CustomText style={styles.BoldText}>{`${modeType !== WithdrawalType.INSTANT ? 'Net Payable' : "Net Paid"}`}</CustomText>
            <CustomText style={styles.BoldText}>{`${modeType === WithdrawalType.INSTANT ? '₹' + amount : "To be calculated"}`} </CustomText>
          </CustomView>
        </CustomView>
      </CustomView>
    )
  }

  const getShortString = (title) => {
    title = String(title)
    if (title.length < 13) return title
    return '....' + title.substring(title.length - 12)
  }

  const RenderAmountDetails = () => {
    return (
      <CustomView style={styles.AmountDetailsContainer}>
        {utrNumber || txnId ? (
          <CustomView>
            <CustomText style={styles.AmountTitle}>{utrNumber ? 'UTR Number' : 'Transaction ID'}</CustomText>
            <CustomView style={styles.UserInteractionSubTitle}>
              <CustomText style={styles.TransactionNumber}>
                {utrNumber ? `${getShortString(utrNumber)}` : `${getShortString(txnId)}`}
              </CustomText>
              <CustomTouchableOpacity onPress={onCopyTransactionIdPress}>
                <Icon name={'copy-icon'} size={15} color={isCopied ? colors.palette.primaryColor : colors.palette.gre7A7} />
              </CustomTouchableOpacity>
              {isCopied && <CustomText style={styles.CopiedText}>{' COPIED'}</CustomText>}
            </CustomView>
            <CustomView style={styles.AmountDetailsSeparator} />
          </CustomView>
        ) : null}
        <CustomView style={styles.FlexDirectionRow}>
          <CustomView>
            <CustomText style={styles.AmountTitle}>
              {modeType === WithdrawalType.INSTANT
                ? statusType === WithdrawPaymentStatus.SUCCESS
                  ? 'Amount paid'
                  : 'To be paid'
                : 'Requested Amount'}
            </CustomText>
            <CustomText style={styles.Amount}>{`₹${modeType === WithdrawalType.INSTANT ? amount : requestedAmount}`}/-</CustomText>
          </CustomView>
          <CustomView style={styles.PaymentDetails}>
            <CustomText style={styles.AmountTitle}>
              {statusType === WithdrawPaymentStatus.SUCCESS ? 'Credited to' : 'Linked Account'}
            </CustomText>
            <CustomText style={styles.BankName}>{bankDetails.title}</CustomText>
            <CustomView style={styles.AccountNoContainer}>
              <CustomText style={styles.AccountNo}>{bankDetails.subTitle}</CustomText>
              <VerifiedIcon />
            </CustomView>
          </CustomView>
        </CustomView>
      </CustomView>
    )
  }

  const showUserInteractionDetails = ({ title, subtitle, time }) => {
    return (
      <CustomView style={styles.UserInteractionDetailContainer}>
        <CustomText style={styles.DidYouKnowText}>{title}</CustomText>
        <CustomView style={styles.UserInteractionSubTitle}>
          <CustomText style={styles.DidYouKnowDetailText}>{subtitle}</CustomText>
          {time > 0 && (
            <CustomView>
              <InstantSuccessful />
              <CustomText style={styles.InstantSuccessMessage}>{`IN JUST ${time} SECONDS`}</CustomText>
            </CustomView>
          )}
        </CustomView>
      </CustomView>
    )
  }
  return (
    <CustomView style={styles.DetailContainer}>
      <ScreenHeader title={'Withdraw'} onBackButtonPress={onBackButtonPress} />
      <CustomScrollView
        ref={scrollViewRef}
        refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefreshScrollView} />}
        style={styles.ScrollView}
        contentContainerStyle={styles.ScrollViewContainer}
      >
        <CustomView>
          {enablePullDownToRefresh && (
            <CustomView style={styles.PullDownToRefreshContainer}>
              {isFetchingStatus ? (
                <CustomText style={styles.PullDownToRefreshText}>{'Fetching payment status...'}</CustomText>
              ) : (
                <>
                  <Icon
                    name={'arrow-up'}
                    color={isDark ? colors.palette.grey909 : colors.palette.gre7A7}
                    size={12}
                    style={styles.ArrowDown}
                  />
                  <CustomText style={styles.PullDownToRefreshText}>{'Pull down to refresh'}</CustomText>
                </>
              )}
            </CustomView>
          )}

          {userInteractionDetail?.title &&
          !(statusType === WithdrawPaymentStatus.SUCCESS && !(userInteractionDetail?.time > 0 && userInteractionDetail?.time < 31)) ? (
                showUserInteractionDetails(userInteractionDetail)
              ) : (
            <CustomView style={styles.HeadingEmptyView} />
              )}

          {!enablePullDownToRefresh && (
            <CustomView style={styles.LottieContainer}>
              {lottieSource ? (
                isSuccessLottie() ? (
                  <CustomLottieView
                    ref={lottieRef}
                    style={styles.LottieView}
                    source={lottieSource}
                    autoPlay={true}
                    loop={true}
                    // onAnimationFinish={() => isSuccessLottie() && setIsLottieAnimationFinished(true)}
                  />
                ) : (
                  <ActivityIndicator
                    size={'large'}
                    style={styles.ImageView}
                    color={Device.isAndroid ? (isDark ? colors.palette.lightblue : colors.palette.blue67) : colors.palette.grey999}
                  />
                )
              ) : (
                ImageSource && <ImageSource />
              )}
            </CustomView>
          )}
          <CustomView style={styles.StatusTitleContainer}>
            <CustomText style={styles.Title}>{statusTitle}</CustomText>
            {(statusType === WithdrawPaymentStatus.PROCESSING || statusType === WithdrawPaymentStatus.PENDING) && (
              <Dots style={styles.DotStyle} />
            )}
          </CustomView>
          <CustomText style={styles.Description}>{statusSubTitle}</CustomText>

          {RenderAmountDetails()}

          <CustomTouchableOpacity onPress={onClickViewDetails} style={styles.ViewDetailsContainer}>
            <CustomText style={styles.ViewDetails}>{showBreakup ? 'Hide' : 'View'} Details</CustomText>
            <Icon name={showBreakup ? 'table-arrow-up' : 'table-arrow-down'} color={colors.palette.grey909} />
          </CustomTouchableOpacity>
          {/* </CustomView> */}
          {/* </Animated.CustomView> */}
          <Collapsible collapsed={!showBreakup} duration={200}>
            {Breakup()}
          </Collapsible>
        </CustomView>
        <CustomView style={styles.ActionsContainer}>
          <CustomView style={styles.RowDirection}>
            <CustomButton
              onPress={onClickBackToHome}
              title="Back To Home"
              style={styles.BackToHomeButton}
              titleStyle={styles.BackToHomeTitle}
            />
            <CustomButton
              onPress={onClickMyTransactions}
              title={isFailedTransaction ? 'Edit Bank Details' : 'My Transactions'}
              style={styles.BackToHomeButton}
              titleStyle={styles.BackToHomeTitle}
            />
          </CustomView>
          <CustomTouchableOpacity onPress={onClickNeedHelp}>
            <CustomText style={styles.NeedHelp}>Need Help?</CustomText>
          </CustomTouchableOpacity>
        </CustomView>
      </CustomScrollView>
    </CustomView>
  )
}
