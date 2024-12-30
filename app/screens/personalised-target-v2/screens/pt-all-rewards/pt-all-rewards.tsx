import { getImage } from '@assets'
import { CustomFlashList, CustomImage, CustomLinearGradient, CustomPressable, CustomText, CustomView, ScreenHeader } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import React, { FunctionComponent, useEffect, useRef, useState } from 'react'

import { makeStyles } from './pt-all-rewards.styles'
import { View } from 'react-native'
import { PTClaimedItem } from '../../components/pt-claimed-item'
import { useNavigation } from '@react-navigation/native'
import { convertNumberToCommasKLC, PersonalisedTargetService } from '@services'
import { PtAllTicketsModal } from '../../../personalised-target-details-v2/components/pt-all-tickets-modal'

interface ClaimDetailsProps {
  route: { params: { targetId: number | string } }
}

export const PtAllRewards: FunctionComponent<ClaimDetailsProps> = observer((props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const store = useStores()
  const navigation = useNavigation()

  const [isLoading, setIsLoading] = useState(true)
  const [lifetimeCoinsEarned, setLifetimeCoinsEarned] = useState(0)
  const [lifetimeTicketAmount, setLifetimeTicketAmount] = useState(0)
  const [allRewardsList, setAllRewardsList] = useState([])
  const [isVisibleTicketsModal, setIsVisibleTicketsModal] = useState(false)

  const ticketsEarnedData = useRef([])

  useEffect(() => {
    (async () => {
      const result = await store.PersonalisedTargetStoreV2.getPersonalisedTargetAllRewards()
      setLifetimeCoinsEarned(result?.lifetimeCoinsEarned || 0)
      setLifetimeTicketAmount(result?.lifetimeTicketAmount || 0)
      setAllRewardsList(result?.list || [])
      setIsLoading(false)
    })()
  }, [])

  const openAllTicketsModal = (tickets) => {
    ticketsEarnedData.current = tickets || []
    setIsVisibleTicketsModal(true)
  }

  const listFooter = () => <View style={styles.ListFooter} />

  const EmptyView = () => (
    <View style={styles.ErrorContainer}>
      <CustomImage resizeMode={'contain'} style={styles.EmptyView} source={getImage('image_treasure_chest')} />
      <CustomText style={styles.ErrorDetail}>{'No Claimed Rewards'}</CustomText>
      <CustomText style={styles.ErrorInfo}>{'Play more games, earn coins and hands to claim rewards.'}</CustomText>
    </View>
  )

  const renderItem = ({ item, index }) => {
    const { cashback, tickets } = PersonalisedTargetService.getPrizesForTargets(item.prizes || [])
    return (
      <PTClaimedItem
        date={item.claimDate}
        coinsMade={item?.coins}
        handsPlayed={item?.hands}
        cashbackEarned={cashback}
        ticketsEarned={tickets}
        claimCount={item.claimCount}
        openAllTicketsModal={openAllTicketsModal}
      />
    )
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title="All Rewards" />
      <CustomLinearGradient colors={[colors.palette.blue35, colors.palette.blue6A]} style={styles.HeaderContainer}>
        <CustomImage source={getImage('image_circle_bg')} style={styles.Background} />
        <CustomView style={styles.CoinBalanceRow}>
          <CustomView style={styles.CoinBalanceCard}>
            <CustomView style={styles.RowCenter}>
              <CustomImage style={styles.CoinsIcon} source={getImage('image_cash_money_icon')} resizeMode={'contain'} />
              <CustomText style={styles.TotalEarnedValue}>{lifetimeCoinsEarned ? '₹' + convertNumberToCommasKLC(lifetimeCoinsEarned) : '-'}</CustomText>
            </CustomView>
            <CustomView style={styles.CoinBalanceContainer}>
              <CustomText style={styles.SubText}>{'Cashback'}</CustomText>
            </CustomView>
          </CustomView>
          <CustomView style={styles.EmptyGap} />
          <CustomView style={styles.CoinBalanceCard}>
            <CustomView style={styles.RowCenter}>
              <CustomImage style={styles.CoinsIcon} source={getImage('image_tickets_icon')} resizeMode={'contain'} />
              <CustomText style={styles.TotalEarnedValue}>{lifetimeTicketAmount ? '₹' + convertNumberToCommasKLC(lifetimeTicketAmount) : '-'}</CustomText>
            </CustomView>
            <CustomView style={styles.CoinBalanceContainer}>
              <CustomText style={styles.SubText}>{'Tickets'}</CustomText>
            </CustomView>
          </CustomView>
        </CustomView>
      </CustomLinearGradient>
      <View style={styles.InnerContainer}>
        <CustomFlashList
          renderItem={renderItem}
          ListEmptyComponent={EmptyView}
          data={allRewardsList}
          ListFooterComponent={listFooter}
          isLoading={isLoading}
        />
      </View>
      <CustomPressable
        style={styles.BadgeBackground}
        onPress={() => {
          navigation.navigate('CashierTransactions')
        }}
        animated={false}
      >
        <CustomText style={styles.BadgeText}>My Transactions</CustomText>
        <CustomImage source={getImage('image_transaction_icon')} style={styles.BadgeIcon} />
      </CustomPressable>
      <PtAllTicketsModal isVisible={isVisibleTicketsModal} onModalHide={() => setIsVisibleTicketsModal(false)} tickets={ticketsEarnedData.current} />
    </View>
  )
})
