import React, { FunctionComponent, useRef } from 'react'
import { Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, CustomTouchableOpacity } from '@components'
import { addCommasToNumber, images } from '@utils'
import { colors, Icon } from '@theme'

import { useStores } from '@models'
import { DIALOG_STATE } from '@constants'

import { styles } from './leaderboard-winning-details.styles'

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

const LeaderboardGroupItem = ({ isActive, title, amount, imageSource, onPress }) => {
  return (
    <CardView style={styles.LeaderboardGroupItemContainer} onPress={onPress} isTouchable={true}>
      <View style={styles.LeaderboardGroupItemTitleContainer}>
        <CustomImage style={styles.LeaderboardGroupItemImage} source={imageSource} />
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
  const {
    totalWinnings = 100000
  } = {}

  const showItemDetails = useRef((type: string) => {
    store.ToasterStore.showDialog({
      status: DIALOG_STATE.SUCCESS,
      header: 'accountApi.practiceChipsAlreadyClaimedHeader',
      message: 'accountApi.practiceChipsClaimedMessage',
      note: 'accountApi.practiceChipsAlreadyClaimedMessage',
    })
  }).current

  return (
    <>
      <View style={styles.TotalWinningContainer}>
        <CustomImage source={images.image_leaderboard_stats_file} style={styles.FileImage}/>
        <View>
          <Text style={styles.TotalWinningText}>₹ {addCommasToNumber(totalWinnings)}</Text>
          <Text style={styles.TotalWinningFromText}>Winnings from Sep 2021</Text>
        </View>
      </View>
      <CustomTouchableOpacity style={styles.WithdrawWinningButton}>
        <Text style={styles.WithdrawWinningText}>Withdraw winnings now</Text>
        <Icon name={'more-arrow'} color={colors.palette.white} size={10}/>
      </CustomTouchableOpacity>

      <View style={styles.CurrentStatsContainer}>
        <CurrentStatsItem title={'Today'} amount={10000} onPress={() => showItemDetails('today')}/>
        <CurrentStatsItem title={'This Week'} amount={10000} onPress={() => showItemDetails('week')}/>
        <CurrentStatsItem title={'This Month'} amount={10000} onPress={() => showItemDetails('month')}/>
      </View>

      <LeaderboardGroupItem
        title={'Cash Smash'}
        amount={10000}
        isActive={true}
        imageSource={images.image_leaderboard_stats_lic}
        onPress={() => showItemDetails('today')}
      />

      <LeaderboardGroupItem
        title={'LIC'}
        amount={10000000}
        isActive={true}
        imageSource={images.image_leaderboard_stats_lic}
        onPress={() => showItemDetails('today')}
      />
    </>
  )
})
