import React, { FunctionComponent, useRef } from 'react'
import { Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, CustomTouchableOpacity } from '@components'
import { addCommasToNumber, DATE_FORMAT, images, transformDateTime } from '@utils'
import { colors, Icon } from '@theme'

import { useStores } from '@models'
import { DIALOG_STATE } from '@constants'

import { styles } from './leaderboard-winning-details.styles'
import { useNavigation } from '@react-navigation/native'

interface LeaderboardUserStatsProps {

}

const CurrentStatsItem = ({ title, amount, onPress }) => {
  return (
    <CustomTouchableOpacity onPress={onPress}>
      <Text style={styles.CurrentStatsAmount}>₹ {addCommasToNumber(amount)}</Text>
      <View style={styles.CurrentStatsTitleContainer}>
        <Text style={styles.CurrentStatsTitle}>{title}</Text>
        <CustomImage style={styles.InfoIcon} source={images['image_info']} />
      </View>
    </CustomTouchableOpacity>
  )
}

const LeaderboardGroupItem = ({ isActive, title, amount, imageSource }) => {
  return (
    <CardView style={styles.LeaderboardGroupItemContainer} >
      <View style={styles.LeaderboardGroupItemTitleContainer}>
        <CustomImage style={styles.LeaderboardGroupItemImage} source={{ uri: imageSource }} />
        <Text style={styles.LeaderboardGroupItemTitle}>{title}</Text>
      </View>
      <View style={styles.LeaderboardGroupItemAmountContainer}>
        <View style={styles.LeaderboardGroupItemAmountSubContainer}>
          <CustomImage style={styles.LeaderboardGroupItemMoneyImage} source={images.image_leaderboard_stats_money} />
          <Text style={styles.LeaderboardGroupItemAmount}>₹ {addCommasToNumber(amount)}</Text>
        </View>
        <Text style={styles.LeaderboardGroupItemAmountLabel}>Total Winnings</Text>
      </View>
      {isActive ? <CustomImage source={images.image_leaderboard_stats_active_badge} style={styles.ActiveBadge}/> : null}
    </CardView>
  )
}

export const LeaderboardDetails: FunctionComponent<LeaderboardUserStatsProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()

  const { userEarningDetails } = store.LeaderboardStore
  const {
    totalEarnings = 0,
    currentDayEarnings = '-',
    currentWeekEarnings = '-',
    currentMonthEarnings = '-',
    earningSince = '-',
    promotionEarnings
  } = userEarningDetails

  const showItemDetails = (type: string) => {
    store.ToasterStore.showDialog({
      status: DIALOG_STATE.UPDATED,
      header: 'leaderboard.infoHeader' + type,
      message: 'leaderboard.infoDescription' + type,
    })
  }

  const onWithdrawPress = useRef(() => {
    navigation.navigate('CashierWithdrawFunds')
  }).current

  return (
    <View style={styles.WinningDetailsContainer}>
      <View style={styles.TotalWinningContainer}>
        <CustomImage source={images.image_leaderboard_stats_file} style={styles.FileImage}/>
        <View>
          <Text style={styles.TotalWinningText}>₹ {addCommasToNumber(totalEarnings)}</Text>
          <Text style={styles.TotalWinningFromText}>{`Winnings from ${transformDateTime(earningSince, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss, DATE_FORMAT.MMM_YYYY)}`}</Text>
        </View>
      </View>
      <CustomTouchableOpacity style={styles.WithdrawWinningButton} onPress={onWithdrawPress}>
        <Text style={styles.WithdrawWinningText}>Withdraw winnings now</Text>
        <Icon name={'more-arrow'} color={colors.palette.white} size={10}/>
      </CustomTouchableOpacity>

      <View style={styles.CurrentStatsContainer}>
        <CurrentStatsItem title={'Today'} amount={currentDayEarnings} onPress={() => showItemDetails('Day')}/>
        <CurrentStatsItem title={'This Week'} amount={currentWeekEarnings} onPress={() => showItemDetails('Week')}/>
        <CurrentStatsItem title={'This Month'} amount={currentMonthEarnings} onPress={() => showItemDetails('Month')}/>
      </View>

      {
        promotionEarnings?.cashSmash ? (
          <LeaderboardGroupItem
            title={promotionEarnings.cashSmash.label || 'Cash Smash'}
            amount={promotionEarnings.cashSmash.earnings || '0'}
            isActive={promotionEarnings.cashSmash.isActive}
            imageSource={promotionEarnings.cashSmash.imageUrl }
          />
        ) : null
      }
      {
        promotionEarnings?.lic ? (
          <LeaderboardGroupItem
            title={promotionEarnings.lic.label || 'LIC'}
            amount={promotionEarnings.lic.earnings || '0' }
            isActive={promotionEarnings.lic.isActive}
            imageSource={promotionEarnings.lic.imageUrl}
          />
        ) : null}
    </View>
  )
})
