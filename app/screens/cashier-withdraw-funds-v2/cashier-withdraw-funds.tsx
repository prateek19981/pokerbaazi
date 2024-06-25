import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Animated, Easing, InteractionManager, Keyboard, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import {
  BetterInput,
  CardView,
  CustomButton,
  CustomLinearGradient,
  CustomImage,
  CustomLottieView,
  CustomScrollView,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  Icon,
  LinkUpiTile,
  LoadProgress,
  ScreenHeader,
} from '@components'
import {
  addCommasToNumber,
  convertNumberToCommasKLC,
  fixedToDecimal,
  trackCustomEventFirebase,
  trackEventCleverTap,
  TRACK_EVENTS,
  debounce,
  secureMobileNo,
} from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { config } from '@config'
import { ACCOUNT_STATUS, DIALOG_STATE, KYC_DOC_STATUS, KYC_PAYMENT_METHODS, TransactionType, WithdrawConfig, WithdrawType } from '@constants'

import SummaryIcon from './assets/withdraw-summary.svg'
import InstantWithdrawIcon from './assets/thurnder-bolt-icon.svg'
import TDSIcon from './assets/tds-icon.svg'
import AccountLedgerIcon from './assets/account-ledger.svg'

import { CashierWithdrawFundsProps } from './cashier-withdraw-funds.props'
import { makeStyles } from './cashier-withdraw-funds.styles'
import PulsingCircle from './assets/pulsing-circle.json'
import { Summary } from '../cashier-balance-details/components/summary/summary'
import Verified from './assets/verified-icon.svg'
import { WithdrawTypeModal } from './components/withrawal-type'
import UpiWhiteIcon from '../../components/link-upi-tile/assets/upi.svg'
import BankIcon from './assets/bank.svg'
import UpiBlackIcon from '../../components/link-upi-tile/assets/upi-black.svg'

import AirtelPaymentsIcon from './assets/airtel-payments-icon.svg'
import AndhraBankIcon from './assets/andhra-icon.svg'
import AxisBankIcon from './assets/axis-icon.svg'
import BandhanBankIcon from './assets/bandhan-icon.svg'
import BankOfBarodaIcon from './assets/bob-icon.svg'
import BankOfMaharashtraIcon from './assets/bom-icon.svg'
import CentralBankIcon from './assets/cbi-icon.svg'
import CanaraBankIcon from './assets/canara-icon.svg'
import DBSBankIcon from './assets/dbs-icon.svg'
import DhanlaxmiBankIcon from './assets/dhanlakshmi-icon.svg'
import FederalBankIcon from './assets/federal-icon.svg'
import HDFCBankIcon from './assets/hdfc-icon.svg'
import HSBCBankIcon from './assets/hsbc-icon.svg'
import ICICIBankIcon from './assets/icici-icon.svg'
import IDBIBankIcon from './assets/idbi-icon.svg'
import IDFCFirstBankIcon from './assets/idfc-icon.svg'
import IndianBankIcon from './assets/indian-bank-icon.svg'
import IndianOverseasBankIcon from './assets/indian-overseas-icon.svg'
import IndusIndBankIcon from './assets/indusind-icon.svg'
import JammuKashmirBankIcon from './assets/jammu-and-kashmir-bank-icon.svg'
import JioPaymentsBankIcon from './assets/jio-payments-bank-icon.svg'
import KarnatakaBankIcon from './assets/karnataka-icon.svg'
import KarurVysyaBankIcon from './assets/kvb-icon.svg'
import KotakMahindraBankIcon from './assets/kotak-mahindra-bank.svg'
import LakshmiVilasBankIcon from './assets/lakshmi-vilas-bank.svg'
import PaytmPaymentsBankIcon from './assets/paytm-bank.svg'
import PunjabSindBankIcon from './assets/psb-bank.svg'
import PunjabNationalBankIcon from './assets/pnb-bank.svg'
import RBLBankIcon from './assets/rbl-bank.svg'
import SBIIcon from './assets/sbi-icon.svg'
import SouthIndianBankIcon from './assets/south-india-bank.svg'
import StandardCharteredBankIcon from './assets/scbl-icon.svg'
import UCOBankIcon from './assets/uco-bank.svg'
import UjjivanSmallFinanceBankIcon from './assets/usfb-icon.svg'
import UnionBankofIndiaIcon from './assets/union-bank.svg'
import Collapsible from 'react-native-collapsible'
import { WithdrawLimitTable } from './components/withdraw-limits-table'
import SettingFilledIcon from "./assets/setting-filled-icon.svg"
import { PaymentModes } from './components/FTW/payment-modes/payment-modes'
import { UnderVerificationBadge } from '../../components/under-verification-badge'
import ErrorInfoIcon from './assets/error-info-icon.svg'
import { translate } from '@translate'
import { getImage, SVGS } from '@assets'

const screenId = 'Withdraw.main'

export const getBankIcon = (value) => {
  switch (value) {
    case 'AIRP':
      return AirtelPaymentsIcon
    case 'ANDB':
      return AndhraBankIcon
    case 'UTIB':
      return AxisBankIcon
    case 'BDBL':
      return BandhanBankIcon
    case 'BARB':
      return BankOfBarodaIcon
    case 'MAHB':
      return BankOfMaharashtraIcon
    case 'CNRB':
      return CanaraBankIcon
    case 'CBIN':
      return CentralBankIcon
    case 'DBSS':
      return DBSBankIcon
    case 'DLXB':
      return DhanlaxmiBankIcon
    case 'FDRL':
      return FederalBankIcon
    case 'HDFC':
      return HDFCBankIcon
    case 'HSBC':
      return HSBCBankIcon
    case 'ICIC':
      return ICICIBankIcon
    case 'IBKL':
      return IDBIBankIcon
    case 'IDFB':
      return IDFCFirstBankIcon
    case 'IDIB':
      return IndianBankIcon
    case 'IOBA':
      return IndianOverseasBankIcon
    case 'INDB':
      return IndusIndBankIcon
    case 'JAKA':
      return JammuKashmirBankIcon
    case 'JIOP':
      return JioPaymentsBankIcon
    case 'KARB':
      return KarnatakaBankIcon
    case 'KVBL':
      return KarurVysyaBankIcon
    case 'KKBK':
      return KotakMahindraBankIcon
    case 'LAVB':
      return LakshmiVilasBankIcon
    case 'PYTM':
      return PaytmPaymentsBankIcon
    case 'PSIB':
      return PunjabSindBankIcon
    case 'PUNB':
      return PunjabNationalBankIcon
    case 'RATN':
      return RBLBankIcon
    case 'SBIN':
      return SBIIcon
    case 'SIBL':
      return SouthIndianBankIcon
    case 'SCBL':
      return StandardCharteredBankIcon
    case 'UCBA':
      return UCOBankIcon
    case 'UJVN':
      return UjjivanSmallFinanceBankIcon
    case 'UBIN':
      return UnionBankofIndiaIcon
    default:
      return BankIcon
  }
}

export const CashierWithdrawFunds: React.FunctionComponent<CashierWithdrawFundsProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()
  const { fetchData = true } = props?.route?.params || {}
  const { withdrawableAmount } = store.CashierStore
  const {
    withdrawDone,
    isPostWithdrawAmountLoading,
    isWithdrawAmountLoading,
    isTDSDialogOpen,
    tdsDetails,
    perTransactionAmountLimit,
    dailyTransactionAmountLimit,
    dailyTransactionAmountLimitUsed,
    withdrawLimits,
    winBalance,
    tdsPercentage,
    instantWithdrawalAvailableCount,
    instantWithdrawalMaxCount,
    userFlag,
    minimumWithdrawLimit: minimumWithdrawAllowed,
    upiTransactionAmountLimit,
    isEligibleForDailyFirstFreeWithdrawal,
    withdrawalCountLimits,
    withdrawLimitsNoteDisplayedCount,
    isStandardWithdrawalChargable,
  } = store.WithDrawStore
  const { sendingOTP, isOtpRequesting } = store.OtpStore
  const { account: bankDetails, personalInformation } = store.UserStore

  const { fyTdsSettlementSummary } = store.CashierStore
  const { amountToBeDeducted, isDeducted } = fyTdsSettlementSummary || {}

  const showWithdrawUpiBadge = store.AppStaticConfigStore?.cashierConfig?.showWithdrawUpiBadge || false
  const withdrawCountLimitThreshold = store.AppStaticConfigStore?.cashierConfig?.withdrawCountLimitsConfig?.withdrawCountLimitThreshold || 3
  const verifiedUpi = bankDetails?.upiStatus === KYC_DOC_STATUS.SUCCESS ? bankDetails?.upi : ''
  const isDefaultMethodPending =
    bankDetails.defaultMethod === 'upi'
      ? bankDetails?.upiStatus === ACCOUNT_STATUS.PENDING
      : bankDetails?.bankStatus === ACCOUNT_STATUS.PENDING
  const isInvalidBank = bankDetails?.defaultMethod === 'bank' && bankDetails?.invalidBank

  const { taxableAmount = 0, nonTaxableAmount = 0, tds = 0, instant = {}, normal = {} } = tdsDetails

  const [withdrawalAmount, setWithdrawalAmount] = useState('')
  const [withdrawState, setWithdrawState] = useState(WithdrawConfig[WithdrawType.EMPTY])
  const [isLoading, setLoading] = useState(true)
  const timeoutRef = useRef(null)
  const [showWithdrawSettingsNote, setShowWithdrawSettingsNote] = useState(true)
  const [isInputFocused, setIsInputFocused] = useState(false)
  const [isVisibleWithdrawalTypeModal, setIisVisibleWithdrawalTypeModal] = useState(false)

  const [isPaymentModeVisible, setPaymentModeVisible] = useState(false)
  const { isCohortUser, normalFreeMonthlyWithdrawCount, rateOfNormalWithdrawFee } = store.WithDrawStore
  const animatedValue = useRef(new Animated.Value(0)).current
  const showAlert = Number(withdrawalAmount) > Number(winBalance) && Number(withdrawalAmount) <= Number(withdrawableAmount)

  const isFTWUser = !(bankDetails?.upiStatus === ACCOUNT_STATUS.SUCCESS || bankDetails?.bankStatus === ACCOUNT_STATUS.SUCCESS)

  useEffect(() => {
    if (isFTWUser && isTDSDialogOpen) {
      setPaymentModeVisible(true)
    }
  }, [isTDSDialogOpen, isFTWUser])

  const fullName =
    personalInformation.firstName &&
    `${personalInformation.firstName !== 'none' ? personalInformation.firstName : ''} ${
      personalInformation.lastName !== 'none' ? personalInformation.lastName : ''
    }`

  useEffect(() => {
    (async () => {
      setLoading(true)
      if (fetchData) {
        await store.UserStore.getCashierRelatedData()
      }
      await store.CashierStore.getCashierData(true)
      await store.WithDrawStore.getWithdrawLimits(true)
      setLoading(false)
    })()
    return closeWithdrawTypeModal
  }, [])

  useEffect(() => {
    if (!isLoading && (isStandardWithdrawalChargable ? false : !withdrawalCountLimits)) {
      setShowWithdrawSettingsNote(false)
    }
    if (!isLoading && (isStandardWithdrawalChargable || withdrawalCountLimits) && withdrawLimitsNoteDisplayedCount) {
      const withdrawLimitsDiscVisitCountLimit = store.AppStaticConfigStore?.cashierConfig?.withdrawCountLimitsConfig?.withdrawLimitsNoteDisplayCount || 3
      if (withdrawLimitsNoteDisplayedCount > withdrawLimitsDiscVisitCountLimit - 1) {
        setShowWithdrawSettingsNote(false)
      }
      if (withdrawLimitsNoteDisplayedCount === withdrawLimitsDiscVisitCountLimit - 1) {
        setTimeout(() => {
          setShowWithdrawSettingsNote(false)
        }, 3000)
      }
    }
  }, [withdrawalCountLimits, withdrawLimitsNoteDisplayedCount, isLoading, isStandardWithdrawalChargable])

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: showAlert ? 1 : 0,
      duration: 300,
      easing: Easing.out(Easing.ease),
      useNativeDriver: false,
    }).start()
  }, [showAlert])

  useEffect(() => {
    if (!isLoading) {
      validateWithdrawAmount(withdrawalAmount)
    }
  }, [withdrawalAmount, isLoading, bankDetails])

  useEffect(() => {
    store.LockedAmountStore.getWithDrawableBalance(screenId)
  }, [])

  useEffect(() => {
    if (isTDSDialogOpen) {
      setIisVisibleWithdrawalTypeModal(true)
    } else {
      setTimeout(() => {
        setIisVisibleWithdrawalTypeModal(false)
      }, 250)
    }
  }, [isTDSDialogOpen])

  const withdrawAmount = async () => {
    await store.WithDrawStore.postWithdrawAmount(withdrawalAmount, withdrawableAmount)
  }

  const isUPIDefault = () => {
    return bankDetails.defaultMethod === 'upi'
  }

  const closeWithdrawTypeModal = () => {
    store.WithDrawStore.toggleTDSDialog(false)
    setPaymentModeVisible(false)
  }

  const isInstantWithdrawLimitExhausted = (intAmount) => {
    return (
      !instantWithdrawalAvailableCount ||
      intAmount > perTransactionAmountLimit ||
      intAmount > dailyTransactionAmountLimit - dailyTransactionAmountLimitUsed
    )
  }

  const isInstantWithdrawLimitExhaustedInitially = () => {
    return (
      !instantWithdrawalAvailableCount ||
      perTransactionAmountLimit < minimumWithdrawAllowed ||
      dailyTransactionAmountLimit - dailyTransactionAmountLimitUsed < minimumWithdrawAllowed
    )
  }

  const getPerTransactionAmountLimitText = () => {
    const dailyTransactionAmountLimitRemaining = dailyTransactionAmountLimit - dailyTransactionAmountLimitUsed
    return addCommasToNumber(Math.min(perTransactionAmountLimit, dailyTransactionAmountLimitRemaining))

  }

  const isUpiLimitExceeded = () => {
    return Number(withdrawalAmount) > upiTransactionAmountLimit
  }

  function updateDynamicValues(config, dynamicValuesObject) {
    const result = { ...config }
    for (const key in dynamicValuesObject) {
      const dynamicValues = dynamicValuesObject[key]
      const values = Object.keys(dynamicValues || {})
      if (values.length > 0) {
        const regex = new RegExp(values.join('|'), 'g')
        result[key] = result[key]?.replace(regex, (matched) => dynamicValues && dynamicValues[matched])
      }
    }
    return result
  }

  const validateWithdrawAmount = useCallback(
    debounce((withdrawalAmount) => {
      const strToNum = parseInt(withdrawalAmount)
      const intAmount = isNaN(strToNum) ? 0 : strToNum
      if (!intAmount) {
        if (isInstantWithdrawLimitExhaustedInitially()) {
          setWithdrawState(WithdrawConfig[WithdrawType.INSTANT_WITHDRAW_LIMIT_EXHAUST_INITIAL])
        } else {
          setWithdrawState(
            updateDynamicValues(WithdrawConfig[WithdrawType.INITIAL], { note: { __AMOUNT__: getPerTransactionAmountLimitText() } }),
          )
        }
      } else if (intAmount > withdrawableAmount) {
        setWithdrawState(WithdrawConfig[WithdrawType.EXCEED])
      } else if (intAmount < minimumWithdrawAllowed) {
        setWithdrawState(updateDynamicValues(WithdrawConfig[WithdrawType.INSUFFICIENT], { error: { __AMOUNT__: minimumWithdrawAllowed } }))
      } else if (intAmount > upiTransactionAmountLimit && isUPIDefault()) {
        setWithdrawState(
          updateDynamicValues(WithdrawConfig[WithdrawType.UPI_LIMIT_EXCEED], {
            note: { __AMOUNT__: convertNumberToCommasKLC(upiTransactionAmountLimit, true) },
          }),
        )
      } else if (isInstantWithdrawLimitExhausted(intAmount)) {
        setWithdrawState(
          updateDynamicValues(WithdrawConfig[WithdrawType.INSTANT_WITHDRAW_LIMIT_EXHAUST], {
            note: { __AMOUNT__: getPerTransactionAmountLimitText() },
          }),
        )
      } else {
        setWithdrawState(
          updateDynamicValues(WithdrawConfig[WithdrawType.NO_ERROR], { note: { __AMOUNT__: getPerTransactionAmountLimitText() } }),
        )
      }
    }, 300),
    [isLoading, bankDetails],
  )

  const onWithdraw = async () => {
    Keyboard.dismiss()
    trackEventCleverTap(TRACK_EVENTS.WITHDRAWAL_ATTEMPT, store.AuthStore, { payment_mode: isUPIDefault() ? 'upi' : 'bank', amount: Number(withdrawalAmount) }, true, true)
    if (ACCOUNT_STATUS.PENDING === bankDetails.bankStatus && ACCOUNT_STATUS.PENDING === bankDetails.upiStatus) {
      store.ToasterStore.showDialog({
        status: DIALOG_STATE.NONE,
        header: 'cashier.bothBankAndUpiPending',
        message: 'cashier.bothBankAndUpiPendingDescription',
        buttons: [{ actionText: 'Okay', action: () => null }],
        dynamicValues: { "message": { '__SUPPORT_MAIL__': config.SUPPORT_CONFIG.EMAIL_ID } },
      })
      return
    }
    withdrawAmount()
  }

  const otpRequest = () => {
    const payload = { send_for: 'withdraw' }
    !sendingOTP && store.OtpStore.requestOtp(screenId, payload)
  }

  useEffect(() => {
    if (isOtpRequesting[screenId]) {
      otpRequest()
    }
  }, [isOtpRequesting[screenId]])

  const onWithdrawDone = () => {
    trackCustomEventFirebase(TRACK_EVENTS.WITHDRAW_OTP_VERIFIED, store.AuthStore, {
      clicked_item_text: 'SUBMIT',
      selected_amount: withdrawalAmount,
    })
    const task = InteractionManager.runAfterInteractions(() => {
      timeoutRef.current = setTimeout(() => {
        setWithdrawalAmount('')
        navigation.navigate('CashierWithdrawTransactionSummary')
        store.WithDrawStore.toggleWithdrawDoneStatus(false)
      }, 1000)
    })
    return () => {
      task.cancel()
    }
  }

  useEffect(() => {
    if (withdrawDone) {
      onWithdrawDone()
    }
  }, [withdrawDone])

  const onTdsProceed = async (isInstantWithdraw, isTaxesBreakupExpanded) => {
    trackEventCleverTap(
      TRACK_EVENTS.WITHDRAWAL_MODE_SELECTED,
      store.AuthStore,
      {
        withdrawal_mode: isInstantWithdraw ? 'instant' : 'standard',
        amount: isInstantWithdraw ? instant.amount : normal.amount,
        tds: fixedToDecimal(tds, 2, true, true),
        withdrawal_fee: isInstantWithdraw ? instant.discountAmountApplicableOnFee : normal.discountAmountApplicableOnFee,
        taxes_breakup: isTaxesBreakupExpanded ? 'yes' : 'no',
      },
      true,
      true
    )
    closeWithdrawTypeModal()
    const resp = await store.WithDrawStore.withdrawMoney(screenId, '', false, false, bankDetails.defaultMethod, isInstantWithdraw)
    if (resp) {
      navigation.navigate('CashierTransactions', {
        errorMessage: "We have faced an unexpected error. Please check your withdrawal transaction history before placing another one.",
        tab: TransactionType.WITHDRAWALS,
        shouldFetchLastTransaction: true,
      })
    }
  }

  const goToWithdrawalSummary = () => {
    trackEventCleverTap(TRACK_EVENTS.WITHDRAWAL_SCREEN_TABS_CLICKED, store.AuthStore, { tabs: 'withdrawal_summary' }, true, true)
    navigation.navigate('CashierTransactions', { tab: TransactionType.WITHDRAWALS })
  }

  const goToAccountLedger = () => {
    trackEventCleverTap(TRACK_EVENTS.WITHDRAWAL_SCREEN_TABS_CLICKED, store.AuthStore, { tabs: 'tax_ledger' }, true, true)
    navigation.navigate('AccountLedger')
  }

  const goToBalanceMechanics = () => {
    trackEventCleverTap(TRACK_EVENTS.WITHDRAWAL_SCREEN_TABS_CLICKED, store.AuthStore, { tabs: 'faq' }, true, true)
    navigation.navigate('BrowserView', {
      uri: config.BALANCE_MECHANICS,
      title: 'FAQ',
      showHeader: true,
    })
  }

  const openBalanceSummary = () => {
    trackEventCleverTap(TRACK_EVENTS.WITHDRAWAL_BALANCE_BUTTON_INFO, store.AuthStore, {}, true, true)
    store.ToasterStore.showDialogWithView({
      id: screenId,
      status: DIALOG_STATE.NONE,
      header: 'accountApi.balanceSummaryInfoHeader',
      renderCustomView: renderBalanceSummary,
    })
  }

  const openDeductionInfo = () => {
    store.ToasterStore.showDialogWithView({
      id: screenId,
      status: DIALOG_STATE.NONE,
      header: 'accountApi.DeductionsInfoHeader',
      style: styles.SupportMailText,
      renderCustomView: renderPopUpForTransactionLimitExceed,
    })
  }

  const renderBalanceSummary = () => {
    return <Summary />
  }

  const tdsApplicableComponent = () => {
    if (!amountToBeDeducted || isDeducted) return null
    return (
      <CustomTouchableOpacity onPress={() => navigation.navigate('TaxLedgerReset')} style={styles.TDSAlertRow}>
        <CustomImage source={getImage('image_tds_applicable')} style={styles.CardIconOffset} />
        <View style={styles.TdsButtonTextContainer}>
          <CustomText style={styles.TdsOtherGreyStaticText}>{translate('cashier.cashierTdsApplicableTitle')}</CustomText>
          <CustomText style={styles.TdsOtherGreySubText}>{'As per Govt. mandate, TDS applicable on net winnings will be deducted as on 31st March 2024.'}</CustomText>
        </View>

        <Icon name={'ios-arrow-forward'} color={colors.palette.grey646} size={16} />
      </CustomTouchableOpacity>
    )
  }

  const renderLimitItem = (item, index) => {
    const min = item.coinsGeneratedMin > 0 ? convertNumberToCommasKLC(item.coinsGeneratedMin) : ""
    const max = index !== withdrawLimits.length - 1 ? addCommasToNumber(item.coinsGeneratedMax) : ""
    const separator = item.coinsGeneratedMin === 0 ? "Upto " : index === withdrawLimits.length - 1 ? " & Above" : " - "
    return (
      <View key={index} style={styles.PopUpRowView}>
        <View style={styles.PopUpFirstColumnBoxView}>
          <CustomText style={styles.PopUpFirstColumnText}>{min}{separator}{max}</CustomText>
        </View>
        <View style={styles.PopUpSecondColumn}>
          <CustomText style={styles.PopUpSecondColumnText}>{item.limit}</CustomText>
        </View>
      </View>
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
      <View style={styles.PopUpContent}>
        <CustomScrollView showsVerticalScrollIndicator={false} style={styles.DeductionScrollView}>
          <View>
            <CustomText style={styles.LeftTextStatus}>{`${withdrawDeductionDialogContent.subHeading}\n\n`}
            <CustomText style={styles.BoldText}>{''}</CustomText>
            {/* {` As per section 194BA of the Income Tax Act, 1961, TDS is deducted at the rate of 30% on the net winnings and deposited to the Government.\n\n`} */}
            <CustomText style={styles.BoldText}>{'Withdrawal fee: '}</CustomText>
            {`${withdrawDeductionDialogContent.withdrawalFee}\n\n`}
            <CustomText style={styles.BoldText}>{'Fee structure:\n'}</CustomText>
            <CustomText style={styles.DeductionSubtitle}>{'1. Instant: '}</CustomText>{`${withdrawDeductionDialogContent.instant?.replace('__INSTANT_WITHDRAW_FEE__', instant?.rateOfFee || 2.25)}`}
            </CustomText>
          </View>
          <View style={styles.DetailsView}>
            <View style={styles.PopUpRightContent}>

              <View style={styles.TableView}>
                <View style={styles.PopUpRowView}>
                  <View style={styles.PopUpFirstColumnHeader}>
                    <CustomText style={styles.PopUpHeaderText}>Coins Generated</CustomText>
                  </View>
                  <View style={styles.PopUpSecondColumnHeader}>
                    <CustomText style={styles.PopUpHeaderText}>Withdrawal Limit</CustomText>
                  </View>
                </View>
                {withdrawLimits && (
                  withdrawLimits.map(renderLimitItem)
                )}
              </View>
            </View>
          </View>
          <CustomText style={styles.LeftTextStatus}>
            <CustomText style={styles.DeductionSubtitle}>{'2. Standard: '}</CustomText>
            {!isCohortUser && isStandardWithdrawalChargable
              ? `First ${normalFreeMonthlyWithdrawCount} standard withdrawals free every month, after that ${rateOfNormalWithdrawFee}% of withdrawal amount.\n\n`
              : `${normal?.rateOfFee ? `${normal?.rateOfFee}% of withdrawal amount` : withdrawDeductionDialogContent.standard}\n\n`}{}
            <CustomText style={styles.BoldText}>{'TDS:'}</CustomText>{` ${withdrawDeductionDialogContent.tds?.replace('__TDS_PERCENTAGE__', tdsPercentage || 30)}\n`}
          </CustomText>
        </CustomScrollView>
      </View>
    )
  }

  const tab = (params) => {
    const {
      onPress = () => {},
      title = '',
      description = '',
      Icon,
      key = +new Date(),
    } = params || {}
    return (
      <CardView key={key} isTouchable={true} style={styles.SmallCardView} onPress={onPress}>
        <View style={styles.Wrapper}>
          <View style={styles.CenteredRowWithFlex}>
            <CustomView style={styles.OtherSectionsIconContainer}>
              <Icon fill={isDark ? colors.palette.white : colors.palette.blue67}/>
            </CustomView>
            <View style={styles.ButtonTextContainer}>
              <CustomText style={styles.OtherGreyStaticText}>{title}</CustomText>
              <CustomText style={styles.OtherGreySubText}>{description}</CustomText>
            </View>
          </View>
          <View style={styles.ArrowContainer}>
            <View style={styles.Arrow} />
          </View>
        </View>
      </CardView>
    )
  }

  const DailyTransactionLimitProgress = () => {
    if (!dailyTransactionAmountLimitUsed || !instantWithdrawalAvailableCount || dailyTransactionAmountLimit === perTransactionAmountLimit || dailyTransactionAmountLimit - dailyTransactionAmountLimitUsed <= 0)
      return null
    return (
      <CustomView testID='cashier-withdraw-funds-daily-transaction-progress'>
        <CustomView style={[styles.DailyLimitContainer, styles.CenteredRow]}>
          <CustomView style={styles.Flex1}>
            <CustomText style={styles.SectionHeading}>{'Instant withdrawal amount left for today'}</CustomText>
          </CustomView>
          <CustomText style={styles.SectionBoldText}>
            {'  '}₹{convertNumberToCommasKLC(dailyTransactionAmountLimit - dailyTransactionAmountLimitUsed, false, true)} out of ₹
            {convertNumberToCommasKLC(dailyTransactionAmountLimit, false, true)}
          </CustomText>
        </CustomView>

        {/* <ProgressBar
          progress={dailyLimitUsedPercent}
          width={Device.screenWidth * 0.92}
          style={styles.ProgressContainer}
          progressStyle={styles.Progress}
        /> */}

        {/* <Divider style={styles.DividerMargin}/> */}
      </CustomView>
    )
  }

  const onChangeWithdrawalAmount = (text) => {
    if (/^\d*$/.test(text)) {
      const strToNum = parseInt(text)
      const value = (isNaN(strToNum) || strToNum === 0) ? '' : String(strToNum)
      setWithdrawalAmount(value)
    }
  }

  if (isLoading) {
    return (
      <View style={styles.Flex}>
        <ScreenHeader title={'Withdraw'} containerStyle={styles.HeaderStyle} />
        <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter} />
      </View>
    )
  }

  const Divider = ({ style = {} }) => {
    return <CustomView style={[styles.Divider, style]} />
  }

  const renderPopUpForWithdrawLimits = () => {
    return (
      <CustomView style={styles.WithdrawLimitsPopup}>
        <CustomText style={styles.WithdrawLimitNote}>
          {'This is how your withdrawal count is determined based on different durations-\n'}
          <CustomText style={styles.SemiBoldText}>{'Daily:'}</CustomText>
          {' 00:00:00 to 23:59:59\n'}
          <CustomText style={styles.SemiBoldText}>{'Weekly:'}</CustomText>
          {' Mon to Sun\n'}
          <CustomText style={styles.SemiBoldText}>{'Monthly:'}</CustomText>
          {' 1st to 30th or 31st'}
        </CustomText>
        <WithdrawLimitTable containerStyle={styles.WithdrawLimitsTableContainer} withdrawCountLimitThreshold={withdrawCountLimitThreshold} />
      </CustomView>
    )
  }

  const openWithdrawLimitsPopup = () => {
    Keyboard.dismiss()
    store.ToasterStore.showDialogWithView({
      id: screenId,
      status: DIALOG_STATE.SETTINGS,
      header: 'accountApi.WithdrawLimitsPopupHeader',
      style: styles.SupportMailText,
      renderCustomView: renderPopUpForWithdrawLimits,
    })
  }

  const isExhaustedStandardWithdrawCounts = () => {
    return withdrawalCountLimits && +withdrawalCountLimits?.standard?.least_available?.available < 1
  }

  const isLowWithdrawCounts = () => {
    const instantLimits = withdrawalCountLimits?.instant
    const standardLimits = withdrawalCountLimits?.standard
    return withdrawalCountLimits && (+instantLimits?.least_available?.available < withdrawCountLimitThreshold || +standardLimits?.least_available?.available < withdrawCountLimitThreshold)
  }

  const isExhaustedWithdrawCounts = () => {
    const instantLimits = withdrawalCountLimits?.instant
    const standardLimits = withdrawalCountLimits?.standard
    return withdrawalCountLimits && +instantLimits?.least_available?.available < 1 && +standardLimits?.least_available?.available < 1
  }

  const renderWithdrawLimitValidations = () => {
    return (
      <Collapsible collapsed={!(isExhaustedWithdrawCounts() || (isLowWithdrawCounts() && !isInputFocused && !withdrawalAmount))}>
        <CustomView style={styles.WithdrawLimitContainer}>
          <CustomView>
            <CustomView style={[styles.WithdrawLimitValidationContainer, isExhaustedWithdrawCounts() && styles.WithdrawLimitExhaustedBorder]}>
              <CustomText style={styles.WithdrawLimitValidationText}>{isExhaustedWithdrawCounts() ? 'You have exhausted your withdrawal counts' : 'You have last few withdrawals left'}</CustomText>
              <CustomTouchableOpacity onPress={openWithdrawLimitsPopup} style={styles.CenteredRow}>
                <CustomText style={styles.WithdrawLimitActionText}>{'Know More'}</CustomText>
                <Icon name={'table-arrow-up'} size={12} color={colors.palette.blueF7} style={styles.RightIcon} />
              </CustomTouchableOpacity>
              <CustomView style={styles.WithdrawLimitTrinagleContainer}>
                <CustomView style={[styles.WithdrawLimitTriangle, isExhaustedWithdrawCounts() && styles.WithdrawLimitExhaustedBorderBottom]}/>
                <CustomView style={styles.WithdrawLimitTriangleInside}/>
              </CustomView>
            </CustomView>
          </CustomView>
        </CustomView>
      </Collapsible>
    )
  }

  const HeaderRightComponent = (
    <CustomTouchableOpacity onPress={openWithdrawLimitsPopup}>
      <CustomView style={styles.SettingsIconContainer}>
      <SettingFilledIcon/>
      </CustomView>
    </CustomTouchableOpacity>
  )

  const introducingGradient = isDark ? [colors.palette.blueA48, colors.palette.blueA48] : [colors.palette.blue4A, colors.palette.blue3A0]
  const upiDisableOpacityStyle = { opacity: 0.2 }

  const CustomBankIcon = getBankIcon(String(bankDetails?.ifscCode).substring(0, 4))

  const bankName = bankDetails?.bankName ? bankDetails?.bankName + '\n' : ''

  const withdrawTypeProps = {
    isVisible: isTDSDialogOpen,
    onClose: closeWithdrawTypeModal,
    onConfirm: onTdsProceed,
    openDeductionInfo,
    instantMaxCount: instantWithdrawalMaxCount,
    instantAvailableCount: instantWithdrawalAvailableCount,
    isInstantWithdrawLimitExhausted: isInstantWithdrawLimitExhausted(Number(withdrawalAmount)),
    isInstantWithdrawLimitUnavailable: userFlag === 3,
    taxes: fixedToDecimal(tds, 2, true, true),
    taxBreakup: [
      {
        info: 'TDS Exempted Limit',
        value: nonTaxableAmount,
      },
      {
        info: 'Taxable Amount',
        value: taxableAmount,
      },
      {
        info: `TDS on Winnings @${tdsPercentage || 30}%`,
        value: tds,
        isNegative: tds > 0,
      },
    ],
    instantWithdraw: instant,
    normalWithdraw: normal,
    selectedMethod: 'normal',
    withdrawalCountLimits,
    withdrawalAmount
  }
  return (
    <CustomView style={styles.Flex}>
      <ScreenHeader title={'Withdraw'} rightComponent={(isStandardWithdrawalChargable || withdrawalCountLimits) && HeaderRightComponent} />
      {isLoading ? (
        <LoadProgress visible={true} />
      ) : (
        <>
          <Collapsible collapsed={!showWithdrawSettingsNote} duration={500}>
            <CustomTouchableOpacity onPress={openWithdrawLimitsPopup} style={styles.WithdrawSettingsNoteContainer} activeOpacity={0.7}>
              <CustomView style={styles.SettingsPendingIconContainer}>
                <SVGS.SettingsPendingIcon style={styles.PendingIcon} />
              </CustomView>
              <CustomView style={styles.WithdrawSettingsNoteBox}>
                <CustomText style={styles.WithdrawSettingsNote}>{'Your withdrawal settings have been updated'}</CustomText>
                <CustomText style={styles.WithdrawSettingsNoteSubTitle}>{'See your Daily Limits'}</CustomText>
              </CustomView>
              <View style={styles.SettingsArrowContainer}>
                <Icon name={'ios-arrow-forward'} color={colors.palette.greyA6A} size={18} />
              </View>
              <CustomView style={styles.TriangleContainer}>
                <CustomView style={styles.Triangle}/>
                <CustomView style={styles.TriangleInside}/>
              </CustomView>
            </CustomTouchableOpacity>
          </Collapsible>
          <CustomScrollView showsVerticalScrollIndicator={false}>
            {isEligibleForDailyFirstFreeWithdrawal && instantWithdrawalAvailableCount > 0 && (
              <CustomLinearGradient colors={introducingGradient} style={styles.IntroducingContainer} useAngle={true} angle={90}>
                <InstantWithdrawIcon width={12} height={14.5} />
                <CustomText style={styles.IntroducingText}>
                  {/* {'You get '}<CustomText style={styles.IntroducingSubText}>{'FIRST FREE'}</CustomText> {' instant withdrawal per day'} */}
                  {'Your first instant withdrawal of the day is '}
                  <CustomText style={styles.IntroducingSubText}>{'FREE!'}</CustomText>
                </CustomText>
              </CustomLinearGradient>
            )}
            {tdsApplicableComponent()}

            <CustomView style={styles.CommonPadding}>
              <CustomView style={styles.WithdrawableBalanceContainer} testID="cashier-withdraw-funds-withdrawable-balance">
                <View style={styles.WithdrawalAvailableBalance}>
                  <CustomText style={styles.WithdrawalAvailableBalanceText3}>Withdrawable Balance</CustomText>
                  <CustomTouchableOpacity onPress={openBalanceSummary}>
                    <Icon name={'info-icon-cashier'} size={16} style={styles.InfoIcon} />
                  </CustomTouchableOpacity>
                </View>
                <CustomText style={styles.WithdrawableBalance}>₹{convertNumberToCommasKLC(withdrawableAmount, false, true)}</CustomText>
              </CustomView>

              <CustomView style={styles.WithdrawalInputBoxContainer}>
                <CustomView testID="cashier-withdraw-funds-enter-amount" style={styles.WithdrawInputContainer}>
                  <BetterInput
                    maxLength={Math.max(String(withdrawableAmount || '').length, 6)}
                    onChangeText={onChangeWithdrawalAmount}
                    onSubmitEditing={() => {
                      Keyboard.dismiss()
                    }}
                    placeholderStyle={styles.placeHolderStyle}
                    value={withdrawalAmount.replace(/\s/g, '')}
                    containerStyle={[styles.WithdrawInput, !isInvalidBank && (isExhaustedWithdrawCounts() ? styles.WithdrawLimitExhaustedBorder : isLowWithdrawCounts() && styles.WithdrawLimitLowCountBorder)]}
                    style={styles.InputStyle}
                    isUnderline={false}
                    placeholder={`Min. Amount ₹${minimumWithdrawAllowed}`}
                    isAnimationRequired={false}
                    keyboardType="number-pad"
                    leftIcon={withdrawalAmount ? '₹' : ''}
                    onFocus={() => setIsInputFocused(true)}
                    onBlur={() => setIsInputFocused(false)}
                  />
                  {!isInvalidBank && <>
                    {renderWithdrawLimitValidations()}
                    {!(isExhaustedWithdrawCounts() || (isLowWithdrawCounts() && !withdrawalAmount && !isInputFocused)) &&
                    <CustomView style={styles.MarginTop}>
                      {withdrawState.error ? (
                        <CustomText testID="cashier-withdraw-funds-input-messages" style={styles.WithdrawErrorText}>
                          {withdrawState.error}
                        </CustomText>
                      ) : (
                        withdrawState.note &&
                      !(withdrawState.type === WithdrawType.INSTANT_WITHDRAW_LIMIT_EXHAUST && (isInstantWithdrawLimitExhaustedInitially() || isExhaustedStandardWithdrawCounts())) && (
                        <CustomText testID="cashier-withdraw-funds-input-messages" style={styles.WithdrawNoteText}>
                          {withdrawState.note}
                        </CustomText>
                        )
                      )}
                    </CustomView>}
                  </>}
                  {isInvalidBank && <CustomView style={styles.MarginTop}>
                    <CustomText testID="cashier-withdraw-funds-input-messages" style={styles.WithdrawErrorText}>
                      {'Invalid bank account! Change bank account to proceed'}
                    </CustomText>
                  </CustomView>}
                </CustomView>
                <Divider />

                <CustomButton
                  testID="cashier-withdraw-funds-withdraw-button"
                  onPress={onWithdraw}
                  title={'WITHDRAW'}
                  type="solid"
                  style={styles.ProceedButton}
                  titleStyle={styles.ProceedButtonText}
                  disabled={isInvalidBank || (!(withdrawState.instantWithdraw || withdrawState.normalWithdraw) || isExhaustedWithdrawCounts())}
                  disabledContainerStyle={styles.DisabledProceedButton}
                  disabledTitleStyle={styles.DisabledProceedButtonText}
                />
              </CustomView>

              {DailyTransactionLimitProgress()}
            </CustomView>

            {/* <Divider /> */}

            {!isFTWUser ? (
              <>
                <CustomView style={styles.PaymentModeContainer} testID="cashier-withdrawal-funds-default-payment-mode">
                  <CustomView style={[styles.CommonPadding, styles.SectionUnderlined, isInvalidBank && styles.DisableState]}>
                    <CustomText style={styles.SectionHeading}>{'Linked Account'}</CustomText>
                  </CustomView>

                  <CustomView style={[styles.CommonPadding, styles.CenteredRow, styles.SectionContainer]}>
                    {isUPIDefault() ? <CustomView style={styles.UpiIconContainer}>{isDark ? <UpiWhiteIcon /> : <UpiBlackIcon />}</CustomView>
                      : <CustomView style={[styles.BankIconContainer, isInvalidBank && styles.DisableState]}><CustomBankIcon fill={isDark ? 'white' : colors.palette.black212}/></CustomView> }
                    <CustomText style={[styles.ModeTitle, withdrawState.type === WithdrawType.UPI_LIMIT_EXCEED && upiDisableOpacityStyle, isInvalidBank && styles.DisableState]}>
                      {(isUPIDefault() ? fullName + '\n' : bankName)}
                      <CustomView style={styles.FlexDirectionRow}>
                        <CustomText style={styles.AccountNo}>
                          {isUPIDefault() ? bankDetails.upi : secureMobileNo(bankDetails.accountNumber, 0, 4)}
                        </CustomText>
                        <Verified height={18} width={18} />
                      </CustomView>
                    </CustomText>
                    {isDefaultMethodPending ? (
                      <UnderVerificationBadge />
                    ) : (
                      <CustomTouchableOpacity
                        onPress={() => navigation.navigate('CashierWithdrawPaymentMode', { upiDisabled: isUpiLimitExceeded() })}
                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                        style={styles.CenteredRow}
                      >
                        {withdrawState.type === WithdrawType.UPI_LIMIT_EXCEED && (
                          <CustomLottieView style={styles.LottieContainer} source={PulsingCircle} autoPlay={true} loop={false} />
                        )}
                        <CustomText style={styles.ChangeText}>Change</CustomText>
                      </CustomTouchableOpacity>
                    )}
                  </CustomView>
                  {isInvalidBank && <CustomView style={styles.InvalidBankAccountContainer}>
                    <ErrorInfoIcon />
                    <CustomText style={styles.InvalidBankAccountText}>{'Invalid Bank Account'}</CustomText>
                  </CustomView>}
                </CustomView>

                {showWithdrawUpiBadge && !(verifiedUpi || bankDetails?.upiStatus === ACCOUNT_STATUS.PENDING) && (
                  <CustomView>
                    <Divider />
                    <LinkUpiTile
                      containerStyle={styles.LinkUpiTileContianer}
                      onActionPress={() =>
                        navigation.navigate('CashierEditPaymentMode', { selectedMode: KYC_PAYMENT_METHODS.UPI, editing: false })
                      }
                      animated={true}
                    />
                  </CustomView>
                )}
              </>
            ) : null}
            <CustomView style={styles.OthersSection}>
              {tab({
                onPress: goToWithdrawalSummary,
                title: 'Withdrawal Summary',
                description: 'View all withdrawal transactions',
                Icon: SummaryIcon,
                key: 'withdraw_summary',
              })}
              {tab({
                onPress: goToAccountLedger,
                title: 'Tax Ledger',
                description: 'View all account ledger details',
                Icon: AccountLedgerIcon,
                key: 'tax_ledger',
              })}
              {tab({
                onPress: goToBalanceMechanics,
                title: 'Frequently Asked Questions',
                description: 'All withdrawal related queries answered',
                Icon: TDSIcon,
                key: 'faqs',
              })}
            </CustomView>

            <CustomImage source={getImage('image_cashier_footer')} style={styles.FooterImage} />
          </CustomScrollView>
        </>
      )}

      {isVisibleWithdrawalTypeModal && <WithdrawTypeModal
        {...withdrawTypeProps}
        isVisible={!isPaymentModeVisible && isTDSDialogOpen}
      />}
      {(isPostWithdrawAmountLoading || sendingOTP || isWithdrawAmountLoading) && (
        <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter} />
      )}
      <PaymentModes
        isVisible={isPaymentModeVisible}
        onModalHide={() => {
          console.log('onModalHide')
          isTDSDialogOpen && closeWithdrawTypeModal()
        }}
        withdrawTypeProps={withdrawTypeProps}
        withdrawAmount={withdrawAmount}
      />

    </CustomView>
  )
})
