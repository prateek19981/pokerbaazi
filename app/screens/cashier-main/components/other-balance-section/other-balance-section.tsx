import React from 'react'
import { CustomShadowedView } from '@components'
import { View } from 'react-native'
import { CashierBalanceItem } from '../cashier-balance-item/cashier-balance-item'
import { translate } from '@translate'
import { observer } from 'mobx-react-lite'
import { useTheme } from '@theme'
import { makeStyles } from './other-balance-section.styles'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'

export interface OtherBalanceSectionProps {
  openPracticeChipsModal: FunctionType
  openLockedAmountModal: FunctionType
  openLockedBonusModal: FunctionType
}
export const OtherBalanceSection: React.FunctionComponent<OtherBalanceSectionProps> = observer((props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()
  const navigation = useNavigation()

  const { openPracticeChipsModal, openLockedAmountModal, openLockedBonusModal } = props

  const { isPracticeChipsClaimed, totalBalance, lockedAmount, commission, practiceChips, ftdBonusAmount } = store.CashierStore
  const isPracticeChipsVisible = commission < 10 && totalBalance < 10

  return (
    <CustomShadowedView>
      <View style={styles.OtherBalanceCardView}>
        {lockedAmount >= 1 ? (
          <CashierBalanceItem
            title={translate('cashier.lockedAmount')}
            actionButtonLabel={translate('cashier.detail')}
            value={lockedAmount}
            isRealMoney={true}
            onInfoIconPress={openLockedAmountModal}
            onActionButtonPress={() => navigation.navigate('LockedAmountDetail')}
            titlePng={'releasable_deposit'}
            icon={'ic_locked-amount'}
          />
        ) : null}
        {isPracticeChipsVisible ? (
          <CashierBalanceItem
            title={translate('cashier.practiceChips')}
            actionButtonLabel={translate('cashier.claim')}
            value={practiceChips}
            isRealMoney={false}
            onInfoIconPress={openPracticeChipsModal}
            onActionButtonPress={store.CashierStore.claimPracticeChips}
            isActionButtonDisabled={isPracticeChipsClaimed}
            icon={'ic_practice-chips'}
            containerStyle={lockedAmount >= 1 && styles.BorderTop}
          />
        ) : null}
        {ftdBonusAmount >= 1 ? (
          <CashierBalanceItem
            title={translate('cashier.ftdBonusAmount')}
            actionButtonLabel={translate('cashier.detail')}
            value={ftdBonusAmount}
            isRealMoney={true}
            onInfoIconPress={openLockedBonusModal}
            onActionButtonPress={() => navigation.navigate('FTDBonusDetails')}
            titlePng={'releasable_bonus'}
            icon={'ic_releasable-bonus'}
            containerStyle={(isPracticeChipsVisible || lockedAmount >= 1) && styles.BorderTop}
          />
        ) : null}
      </View>
    </CustomShadowedView>
  )
})
