import React, { FunctionComponent, useRef, useState } from 'react'
import { Keyboard, Linking, NativeSyntheticEvent, TextLayoutEventData } from 'react-native'
import { observer } from 'mobx-react-lite'

import {
  ContactSupportMenu,
  CustomImage,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  EmailDialog,
  LoadProgress,
  ScreenHeader,
} from '@components'
import { addCommasToNumber, images } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'

import { makeStyles } from './tax-ledger-reset.styles'
import Animated, { runOnJS, useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated'
import Collapsible from 'react-native-collapsible'
import DownloadCircular from '../../assets/svgs/download-circular.svg'
import ThingMind from '../../assets/svgs/thing-in-mind.svg'
import DownloadIcon from '../../assets/svgs/download-icon.svg'
import { config } from '@config'
import { getImage } from '@assets'

const questionsData = [
  {
    question: 'Why is TDS being auto deducted on net winnings?',
    answer:
      'As per Section 194BA of Income Tax Act, the TDS needs to be deducted on the net winning balance as at end of the financial year i.e. 31st March’24. This is in adherence to the Govt. Mandate.',
  },
  {
    question: 'What is tax ledger reset and how will auto TDS deduction impact my withdrawable balance?',
    answer:
      "Towards the end of each Financial Year, your ledger gets reset for next year’s Financial Year for taxation purposes. \n\nThis year with auto TDS deduction, TDS will be applicable on net winnings withdrawn any time before 31st March'24. Your withdrawable amount will remain the same, whether you choose to withdraw or keep the balance in your PB Wallet.",
  },
  {
    question:
      'What if my earlier withdrawals were taxable and as per the current computation, I don’t have any net winnings as on 31st March 2024?',
    answer: 'If you don’t have any net winnings as on 31st March 2024, TDS will not be deducted from your balance.',
  },
  {
    question: 'Will I get any TDS certificate post deduction?',
    answer: 'Yes, you will receive a TDS certificate from us by the end of May 2024.',
  },
  {
    question:
      'In a scenario where during the year TDS was deducted on withdrawals but subsequently at end of the Financial Year there are net losses, how will the TDS deducted earlier be adjusted?',
    answer:
      'The TDS deducted on amount withdrawn during the year can be claimed as a refund by filing Income Tax Return and reporting the Net winning from online gaming as Zero. Usually, the refund is processed by the IT department in 30 days of filing of the Return.',
  },
  {
    question: 'What if there are net winnings on one gaming platform and net losses on another gaming platform during the year?',
    answer:
      'The total net winnings from all the platform needs to be clubbed for the purpose of reporting your income in Income Tax Return and hence, the final taxable income will be net winnings/losses of all platforms put together.',
  },
  {
    question: 'What if TDS deducted during the financial year is more than 30% of the net winnings as at the end of the financial year?',
    answer:
      'The excessive TDS deducted during the previous year can be adjusted against the Tax payable on Income from other heads such as salary or any other sources or can be claimed as a refund from Income Tax Department.',
  },
  {
    question: 'Will the losses from online gaming be set off against the income from any other sources?',
    answer:
      'There is no explicit prohibition under the Income Tax Act to set-off off losses of a specific year arising from online games against income from other sources/heads and vice versa. \n\nDisclaimer: The above-mentioned information is a Company’s View, please consult a professional for expert on the aforesaid matter before filing your Income Tax Return.',
  },
]

export const TaxLedgerReset: FunctionComponent = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const rootStore = useStores()
  const { personalInformation } = rootStore.UserStore

  const isEmailVerified = !!personalInformation.emailVerified

  const { supportConfig, moreConfig } = rootStore.AppStaticConfigStore
  const { showSupportButtonMore = false, supportCallEnabled = false } = supportConfig || {}

  const { fyTdsSettlementSummary } = rootStore.CashierStore

  const { amountToBeDeducted, balanceToBeCarryforwardNt, isDeducted, lastFyBalanceSummary = {} } = fyTdsSettlementSummary || {}

  const breakupData = [
    {
      title: 'Total Withdrawals (till date)',
      value: '₹' + addCommasToNumber(lastFyBalanceSummary.totalWithdrawals),
      type: 'A',
    },
    {
      title: 'Total Deposits (till date)',
      value: '₹' + addCommasToNumber(lastFyBalanceSummary.totalDeposits),
      type: 'B',
    },
    {
      title: `Opening Balance FY’24`,
      value: '₹' + addCommasToNumber(lastFyBalanceSummary.openingBalance),
      type: 'C',
    },
    {
      title: 'Current Balance',
      value: '₹' + addCommasToNumber(lastFyBalanceSummary.currentBalance),
      type: 'D',
    },
    {
      title: `Net Winnings Withdrawn in FY’24`,
      value: '₹' + addCommasToNumber(lastFyBalanceSummary.netWinningsWithdrawal),
      type: 'E',
    },
  ]
  const scrollViewRef = useRef()

  const [isLargeSupportButtonVisible, setLargeSupportButtonVisible] = useState(true)
  const scrollPosition = useSharedValue(0, true)

  const [showEmail, setShowEmail] = useState(false)
  const [isRenderedEmailDialog, setIsRenderedEmailDialog] = useState(false)

  const [isEmailAlreadyVerified, setIsEmailAlreadyVerified] = useState(isEmailVerified)
  const [isDownloading, setIsDownloading] = useState(false)
  const [verificationStep, setVerificationStep] = useState(isEmailVerified ? 2 : 0)

  const [netWinningsText, setNetWinningsText] = useState('Net Winnings (A+D)-(B+C+E)')

  const [collapsedState, setCollapsedState] = useState({})
  const onDownloadAfterEmailVerification = () => {
    // '2023-04-01 00:00:00', '2024-03-31 23:59:59', 'deposit,withdraw'
    return rootStore.WalletTransactionStore.downloadFinancialStatement()
  }

  const downloadLedgerCircular = async () => {
    const ledgerCircularUrl = `${config.STATIC_ASSETS_BASE_URL}/assets/wallet/tax-ledger-circular.pdf`
    const supported = await Linking.canOpenURL(ledgerCircularUrl)
    if (supported) {
      Linking.openURL(ledgerCircularUrl)
    }
  }

  const onDownload = async () => {
    setIsDownloading(true)
    setVerificationStep(isEmailVerified ? 2 : 0)
    setIsRenderedEmailDialog(true)
    if (isEmailVerified) {
      setIsEmailAlreadyVerified(true)
      const result = await onDownloadAfterEmailVerification()
      if (result) {
        setShowEmail(true)
      }
    } else {
      setShowEmail(true)
    }
    setIsDownloading(false)
  }

  const onScroll = useAnimatedScrollHandler((nativeEvent) => {
    const height = nativeEvent.contentSize.height
    const layoutHeight = nativeEvent.layoutMeasurement.height
    const positionY = nativeEvent.contentOffset.y
    const offset = height - layoutHeight

    if (positionY >= 0 && positionY <= offset && Math.abs(positionY - scrollPosition.value) > 50) {
      if (positionY > scrollPosition.value) {
        runOnJS(setLargeSupportButtonVisible)(false)
      } else {
        runOnJS(setLargeSupportButtonVisible)(true)
      }

      scrollPosition.value = positionY
    }
  })

  const handleEmailHide = () => {
    setShowEmail(false)
    setVerificationStep(isEmailVerified ? 2 : 0)
    setTimeout(() => {
      setIsRenderedEmailDialog(false)
      Keyboard.dismiss()
    }, 500)
  }

  const onTextLayoutNetWinnings = (event: NativeSyntheticEvent<TextLayoutEventData>) => {
    if (event.nativeEvent.lines.length > 1 && netWinningsText === 'Net Winnings (A+D)-(B+C+E)') {
      setNetWinningsText('Net Winnings\n(A+D)-(B+C+E)')
    }
  }

  const tdsDeductionDetails = () => {
    return (
      <CustomView style={styles.TdsDeductionDetailContainer}>
        <CustomView style={styles.TdsDeductionDetailItem}>
          <CustomText style={styles.TdsDeductionAmount}>{'₹'}{addCommasToNumber(amountToBeDeducted)}</CustomText>
          <CustomText style={styles.TdsDeductionText}>{isDeducted ? 'TDS deducted on 31st March 2024' : 'TDS deduction on 31st March'}</CustomText>
        </CustomView>
        <CustomView style={styles.Separator} />
        <CustomView style={styles.TdsDeductionDetailItem}>
          <CustomText style={styles.TdsCarriedForwardAmount}>{'₹'}{addCommasToNumber(balanceToBeCarryforwardNt)}</CustomText>
          <CustomText style={styles.TdsDeductionText}>{isDeducted ? `Non-taxable amount carried forward in FY'24` : `Non- taxable balance carried in FY'25`}</CustomText>
        </CustomView>
      </CustomView>
    )
  }

  const preDeductionHeader = () => {
    return (
      <CustomView style={styles.PreDeductionHeaderContainer}>
        <CustomView style={styles.TDSApplicableContainer}>
          <CustomText style={styles.TdsApplicableAmount}>{'₹'}{addCommasToNumber(amountToBeDeducted)}</CustomText>
          <CustomText style={styles.TdsApplicableSubText}>{'TDS Deduction Applicable on 31st March, 2024'}</CustomText>
          <CustomText style={styles.TdsDeductionMsg}>
            {'This is the TDS applicable on your current net winnings and will be deducted from your balance on 31st March 2024.'}
          </CustomText>
        </CustomView>
      </CustomView>
    )
  }

  const postDeductionHeader = () => {
    return (
      <CustomView style={styles.HeaderContainer}>
        <CustomView style={styles.PostDeductionTDSApplicableContainer}>
          {tdsDeductionDetails()}
          <CustomView style={styles.HeightGap} />
          {breakupData.map((item) => (
            <CustomView key={item.type} style={styles.BreakupRow}>
              <CustomText style={styles.PostDeductionBreakupRowTitle}>{item.title}</CustomText>
              <CustomText style={styles.PostDeductionBreakupRowAmount}>{item.value}</CustomText>
            </CustomView>
          ))}
        </CustomView>
      </CustomView>
    )
  }

  const TaxLedgerResetDefinition = () => {
    return (
      <CustomView style={[styles.DefinitionContainer, isDeducted && styles.MarginTopZero]}>
        <CustomView style={styles.TaxLedgerQueAns}>
          <CustomText style={styles.TaxLedgerQue}>{'What is tax ledger reset?'}</CustomText>
          <CustomText style={styles.TaxLedgerAns}>
            {
              'As per Section 194BA of Income Tax Act, the TDS needs to be deducted on the net winning balance as at end of the financial year i.e. 31st March’24. This is in adherence to the Govt. Mandate.'
            }
          </CustomText>
          <CustomTouchableOpacity style={styles.DownloadCircularButton} onPress={downloadLedgerCircular}>
            <DownloadCircular />
            <CustomText style={styles.DownloadCircularText}>{'Download Circular'}</CustomText>
          </CustomTouchableOpacity>
        </CustomView>
      </CustomView>
    )
  }

  const ThingsToNote = () => {
    return (
      <CustomView style={styles.TipsContainer}>
        <CustomView style={styles.TipsContainerRow}>
          <ThingMind />
          <CustomText style={styles.TipsHeading}>{'Things To Note'}</CustomText>
        </CustomView>
        <CustomView style={styles.FlexDirectionRow}>
          <CustomText style={styles.BulletPoint}>{'\u2B24'}</CustomText>
          <CustomText style={styles.Tips}>
            {
              "This TDS will be applicable on net winnings withdrawn any time before 31st March'24. Your withdrawable amount will remain the same, whether you choose to withdraw or keep the balance in your PB Wallet."
            }
          </CustomText>
        </CustomView>
        <CustomView style={styles.FlexDirectionRow}>
          <CustomText style={styles.BulletPoint}>{'\u2B24'}</CustomText>
          <CustomText style={styles.Tips}>
            {
              'If you are experiencing losses, no TDS will be deducted from your balance. The available balance on 31st March’24 shall be carried forward to next financial year as non-taxable.'
            }
          </CustomText>
        </CustomView>
      </CustomView>
    )
  }

  return (
    <CustomView style={styles.ScreenContainer}>
      <ScreenHeader title={'Tax Ledger Reset'} />
      {isDownloading && <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter} />}
      <Animated.ScrollView
        ref={scrollViewRef}
        bounces={false}
        overScrollMode="never"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.ScrollView}
        onScroll={onScroll}
      >
        {!isDeducted ? preDeductionHeader() : postDeductionHeader()}
        {!isDeducted && (
          <CustomView style={styles.BreakupContainer}>
            <CustomText style={styles.HowThisIsCalculatedText}>{'How is TDS calculated?'}</CustomText>
            <CustomView style={styles.BreakupDataContainer}>
              {breakupData.map((item) => (
                <CustomView key={item.type} style={styles.BreakupRow}>
                  <CustomView style={styles.RowWithFlex}>
                    <CustomText style={styles.BreakupRowTitle}>{item.title}</CustomText>
                    <CustomView style={styles.AmountTypeContainer}>
                      <CustomText style={styles.AmountType}> {item.type} </CustomText>
                    </CustomView>
                  </CustomView>
                  <CustomText style={styles.BreakupRowAmount}>{item.value}</CustomText>
                </CustomView>
              ))}
              <CustomView style={styles.NetWinningsContainer}>
                <CustomView style={styles.RowWithFlex}>
                  <CustomText style={styles.NetWinningsText} onTextLayout={onTextLayoutNetWinnings}>{netWinningsText}</CustomText>
                  <CustomText style={styles.NetWinningsText}>{' ='}</CustomText>
                </CustomView>
                <CustomText style={styles.NetWinningsAmount}>{'    '}{lastFyBalanceSummary.netWinnings < 0 ? '-' : ''}{`₹${addCommasToNumber(
                  Math.abs(lastFyBalanceSummary.netWinnings) || 0,
                )}`}</CustomText>
              </CustomView>
              {tdsDeductionDetails()}
              <CustomTouchableOpacity style={styles.DownloadStatementButton} onPress={onDownload}>
                <DownloadIcon />
                <CustomText style={styles.DownloadText}>{'Download Financial Statement - FY’23-24'}</CustomText>
              </CustomTouchableOpacity>
            </CustomView>
          </CustomView>
        )}
        {!isDeducted ? <>
          {ThingsToNote()}
          {TaxLedgerResetDefinition()}
        </>
          : <>
          {TaxLedgerResetDefinition()}
          {ThingsToNote()}
          </>
        }
        <CustomView style={styles.FaqsContainer}>
          <CustomText style={styles.FaqsHeading}>{'Frequently Asked Questions'}</CustomText>
          {questionsData.map((qData, index) => {
            const isCollapsed = !(collapsedState[index] || false)
            return (
              <CustomView key={index}>
                <CustomTouchableOpacity
                  style={styles.QuestionRow}
                  onPress={() => setCollapsedState({ ...collapsedState, [index]: isCollapsed })}
                  activeOpacity={0.9}
                >
                  <CustomText style={styles.QuestionText}>{qData.question}</CustomText>
                  <CustomImage source={getImage('image_kyc_arrow_down')} style={[styles.ArrowIcon, !isCollapsed && styles.ArrowIconRotate]} />
                </CustomTouchableOpacity>
                <Collapsible collapsed={isCollapsed}>
                  <CustomText style={styles.AnswerText}>{qData.answer}</CustomText>
                </Collapsible>
              </CustomView>
            )
          })}
        </CustomView>
      </Animated.ScrollView>
      {isRenderedEmailDialog && (
        <EmailDialog
          isVisible={showEmail}
          enableBackdrop
          activeStep={verificationStep}
          onModalHide={handleEmailHide}
          onBackButtonPress={handleEmailHide}
          downloadStatementCallback={onDownloadAfterEmailVerification}
          successModalType={isEmailAlreadyVerified ? 'download-statement' : 'download-statement-email'}
          placeHolders={{
            heading: 'Verify your Email ID',
            subHeading: 'Get timely updates on your registered email ID',
          }}
        />
      )}
      <ContactSupportMenu isCallEnabled={supportCallEnabled} isFullButtonVisible={isLargeSupportButtonVisible} />
    </CustomView>
  )
})
