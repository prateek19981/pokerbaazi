import React from 'react'
import { SVGS } from '@assets'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { TransactionType } from '@constants'
import { config } from '@config'
import { CustomView } from '@components'
import { OtherOptionCard } from './other-option-card'
import { useTheme } from '@theme'
import { makeStyles } from './other-options.styles'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'

export const OtherOptions = () => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()
  const navigation = useNavigation()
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
  const otherItems = [
    {
      onPress: goToWithdrawalSummary,
      title: 'Withdrawal Summary',
      description: 'View all withdrawal transactions',
      Icon: SVGS.WithdrawSummary,
      key: 'withdraw_summary',
    },
    {
      onPress: goToAccountLedger,
      title: 'Tax Ledger',
      description: 'View all account ledger details',
      Icon: SVGS.AccountLedger,
      key: 'tax_ledger',
    },
    {
      onPress: goToBalanceMechanics,
      title: 'Frequently Asked Questions',
      description: 'All withdrawal related queries answered',
      Icon: SVGS.TdsIcon,
      key: 'faqs',
    },
  ]

  return (
    <CustomView style={styles.OthersSection}>
      {otherItems.map((option) => (
        <OtherOptionCard
          onPress={option.onPress}
          title={option.title}
          description={option.description}
          Icon={option.Icon}
          key={option.key}
        />
      ))}
    </CustomView>
  )
}
