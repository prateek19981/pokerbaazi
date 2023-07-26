import React, { Fragment, useCallback, useEffect, useRef, useState } from 'react'

import { makeStyles } from './transaction-summary.styles'
import {
  CardView,
  CustomButton,
  CustomGradient,
  CustomImage,
  CustomLottieView,
  CustomScrollView,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  Dot,
  Dots,
  GenericErrorLottie,
  Icon,
  LoadProgress,
  ScreenHeader,
} from '@components'
// import notStarted from '../drawer-leaderboard/assets/lottie/leaderboard-not-started.json'
import Animated, { Easing, FadeIn, interpolate, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { Device } from '@baazi-games/rn-utils-device'
import { images, secureMobileNo } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { SourcePropType } from 'app/components/custom-lottie-view/custom-lottie-view.props'
import { useNavigation } from '@react-navigation/native'
import Collapsible from 'react-native-collapsible'

import InstantSuccessful from '../../assets/instant-successful.svg'
import VerifiedIcon from '../../assets/verified-icon.svg'

import Clipboard from '@react-native-community/clipboard'
import { WithdrawPaymentStatus } from '@constants'
import { ActivityIndicator, AppState, AppStateStatus, RefreshControl } from 'react-native'

import ArrowDownIcon from '../../../cashier-withdraw-funds-v2/assets/arrow-down.svg'
import ArrowDownWhiteIcon from '../../../cashier-withdraw-funds-v2/assets/arrow-down-white.svg'

interface TransactionSummaryProps {
  statusTitle: string
  statusSubTitle: string
  lottieSource?: SourcePropType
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
    dateTime,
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
    openDeductionInfo
  } = props
  const [showBreakup, setShowBreakup] = useState(false)
  const scrollViewRef = useRef()
  const [isCopied, setCopied] = useState(false)
  const [isLottieAnimationFinished, setIsLottieAnimationFinished] = useState(false)
  const [isTaxCollapsed, setTaxCollapsed] = useState(true)
  const [isRefreshing, setRefreshing] = useState(false)
  const isViewDetailsClicked = useRef(false)
  const [isFetchingStatus, setIsFetchingStatus] = useState(false)
  const lottieRef = useRef(null)

  const navigation = useNavigation()

  const opacity = useSharedValue(1)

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

  // useEffect(() => {
  //   if (isLottieAnimationFinished) {
  //     console.log({ isLottieAnimationFinished })
  //     opacity.value = withTiming(0, {
  //       duration: 1000,
  //       easing: Easing.linear,
  //     })
  //   }
  // }, [isLottieAnimationFinished])

  const onClickBackToHome = useCallback(() => {
    sendEventsOnTap?.({ tabs: 'home' })
    navigation.navigate('Home')
  }, [])

  const onClickMyTransactions = useCallback(() => {
    if (isFailedTransaction) {
      navigation.navigate('CashierWithdrawPaymentMode')
    } else {
      sendEventsOnTap?.({ tabs: 'my_transactions' })
      navigation.navigate('CashierTransactions', { tab: 'Withdrawals', shouldFetchLastTransaction: true })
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
    setTimeout(() => {
      setIsFetchingStatus(false)
    }, 3000 - (currentTime - time > 3000 ? 3000 : currentTime - time))
    setRefreshing(false)
  }

  // const LoadingComponent = ({ lottieSource, description }) => {
  //   return (
  //     <CustomGradient colors={['#041B67', '#04144A']} useAngle={true} angle={135} style={styles.LoadingStyle}>
  //       {lottieSource && <CustomLottieView style={styles.LottieContainer} source={lottieSource} autoPlay loop />}
  //       {description && <CustomText style={styles.LoadingDescription}>{description}</CustomText>}
  //     </CustomGradient>
  //   )
  // }

  const Breakup = () => {
    return (
      <CustomView style={styles.BreakupContainer}>
        <CustomView style={styles.HorizontalPadding}>
          <CustomView style={styles.TobePaidContainer}>
            <CustomText style={styles.BoldText}>{'Requested Amount '}</CustomText>
            <CustomText style={styles.BoldText}>₹{requestedAmount}</CustomText>
          </CustomView>
          <CustomText ellipsizeMode='clip' numberOfLines={1} style={styles.DottedLine}>
            ------------------------------------------------------------------------------------------------------------------------------
          </CustomText>
          <CustomView style={styles.RowCentered}>
            <CustomText style={styles.BreakupHeaderText}>Deductions </CustomText>
            <CustomTouchableOpacity onPress={openDeductionInfo} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <Icon name={'info-icon-cashier'} size={16} color={colors.palette.grey909} />
            </CustomTouchableOpacity>
          </CustomView>
          <CustomView style={[styles.RowCentered, styles.JustifyBetween, styles.TaxContainer]}>
              <CustomText style={styles.BreakupTexts}>Taxes </CustomText>
              <CustomText style={styles.BreakupTexts}>
                {taxes ? '\u20B9' : ''}
                {taxes}
              </CustomText>
            </CustomView>
            <CustomTouchableOpacity style={[styles.RowCentered, styles.TaxesBreakupButton]} onPress={() => setTaxCollapsed(!isTaxCollapsed)}>
              <CustomText style={styles.TaxesBreakupButtonText}>{'See how this is calculated  '}</CustomText>
              {isDark ? <ArrowDownWhiteIcon style={!isTaxCollapsed && styles.Rotate180} />
                : <ArrowDownIcon style={!isTaxCollapsed && styles.Rotate180}/>}
            </CustomTouchableOpacity>
        </CustomView>

        <Collapsible collapsed={isTaxCollapsed} style={styles.TaxesContainer}>
          {breakup.map(({ info, value }, index) => (
            <Fragment key={`info-${index}`}>
              <CustomView style={styles.TaxesItemContainer}>
                <CustomText style={styles.BreakupDetailTexts}>{info}</CustomText>
                <CustomText style={styles.BreakupDetailTexts}>
                  {value ? '\u20B9' : ''}
                  {value}
                </CustomText>
              </CustomView>
            </Fragment>
          ))}
        </Collapsible>

        <CustomView style={styles.HorizontalPadding}>
          <CustomView style={styles.BreakupItemContainer}>
            <CustomText style={styles.BreakupTexts}>
              {`${modeType === 'instant' ? 'Instant' : 'Standard'} withdrawal fee ${
                withdrawBreakupDetails.applicableFeeRate ? '@' + withdrawBreakupDetails.applicableFeeRate + '%' : ''
              }`}
            </CustomText>
            <CustomView style={styles.RowCentered}>
              {withdrawBreakupDetails.applicableFeeAmount > withdrawBreakupDetails.finalFeeAmount && (
                <CustomText style={[styles.LineThrough, styles.LightGreySmallText]}>₹{withdrawBreakupDetails.applicableFeeAmount}</CustomText>
              )}
              {/* <CustomText style={styles.BlueText}>
                {withdrawBreakupDetails.finalFeeAmount > 0 ? '\u20B9' + withdrawBreakupDetails.finalFeeAmount : 'FREE'}
              </CustomText> */}
              {withdrawBreakupDetails?.finalFeeAmount > 0 ? <CustomText style={styles.RedText}>
                {'\u20B9' + withdrawBreakupDetails?.finalFeeAmount}
              </CustomText> : <CustomText style={styles.GreenText}>
                FREE
              </CustomText>}
            </CustomView>
          </CustomView>

          <CustomText ellipsizeMode='clip' numberOfLines={1} style={styles.DottedLine}>
            ------------------------------------------------------------------------------------------------------------------------------
          </CustomText>

          <CustomView style={styles.TobePaidContainer}>
            <CustomText style={styles.BoldText}>{'Withdrawal Amount'}</CustomText>
            <CustomText style={styles.BoldText}>₹{`${amount}`}</CustomText>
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
              <CustomText style={styles.TransactionNumber}>{utrNumber ? `${getShortString(utrNumber)}` : `${getShortString(txnId)}`}</CustomText>
              <CustomTouchableOpacity onPress={onCopyTransactionIdPress}>
                <Icon name={'copy-icon'} size={15} color={isCopied ? colors.palette.primaryColor : colors.palette.gre7A7} />
              </CustomTouchableOpacity>
              {isCopied && <CustomText style={styles.CopiedText}>{' COPIED'}</CustomText> }
            </CustomView>
            <CustomView style={styles.AmountDetailsSeparator} />
          </CustomView>
        ) : null}
        <CustomView style={styles.FlexDirectionRow}>
          <CustomView>
            <CustomText style={styles.AmountTitle}>
              {statusType === WithdrawPaymentStatus.SUCCESS ? 'Amount paid' : 'To be paid'}
            </CustomText>
            <CustomText style={styles.Amount}>₹{`${amount}`}/-</CustomText>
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
      <ScreenHeader title={'Withdrawal'} onBackButtonPress={onBackButtonPress} />
      <CustomScrollView
        ref={scrollViewRef}
        refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefreshScrollView} />}
        style={styles.ScrollView}
        contentContainerStyle={styles.ScrollViewContainer}
      >
        <CustomView>
          {enablePullDownToRefresh && (
            <CustomView style={styles.PullDownToRefreshContainer}>
              {isFetchingStatus ? <CustomText style={styles.PullDownToRefreshText}>{'Fetching payment status...'}</CustomText>
                : <>
                <Icon
                  name={'arrow-up'}
                  color={isDark ? colors.palette.grey909 : colors.palette.gre7A7}
                  size={12}
                  style={styles.ArrowDown}
                />
                <CustomText style={styles.PullDownToRefreshText}>{'Pull down to refresh'}</CustomText>
                </>
              }
            </CustomView>
          )}

          {userInteractionDetail?.title && !(statusType === WithdrawPaymentStatus.SUCCESS && !(userInteractionDetail?.time > 0 && userInteractionDetail?.time < 31)) ? (
            showUserInteractionDetails(userInteractionDetail)
          ) : (
            <CustomView style={styles.HeadingEmptyView} />
          )}

          {!enablePullDownToRefresh && (
            <CustomView style={styles.LottieContainer}>
              {lottieSource ? (isSuccessLottie() ? <CustomLottieView
                  ref = {lottieRef}
                  style={styles.LottieView}
                  source={lottieSource}
                  autoPlay
                  loop={false}
                  // onAnimationFinish={() => isSuccessLottie() && setIsLottieAnimationFinished(true)}
                />
                : <ActivityIndicator size={'large'} style={styles.ImageView} color={Device.isAndroid && (isDark ? colors.palette.lightblue : colors.palette.blue67)} />
              ) : ImageSource && <ImageSource />}
            </CustomView>
          )}
          <CustomView style={styles.StatusTitleContainer}>
            <CustomText style={styles.Title}>{statusTitle}</CustomText>
            { (statusType === WithdrawPaymentStatus.PROCESSING || statusType === WithdrawPaymentStatus.PENDING) &&
            <Dots style={styles.DotStyle} />
            }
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
