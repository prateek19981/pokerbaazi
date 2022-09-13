import React from 'react'
import { View, FlatList } from 'react-native'

import { useTheme } from '@theme'
import { makeStyles } from './personalised-targets-home-screen-tile.styles'
import {
  HomeScreenTile
} from './components/home-screen-tile/home-screen-tile'
import { useStores } from '@models'

type PersonalisedTargetsHomeScreenTileProps = {}

export const PersonalisedTargetsHomeScreenTile: React.FunctionComponent<PersonalisedTargetsHomeScreenTileProps> = props => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const { personalisedTargets = {} } = store.UserStore
  const { activeTargets = [] } = personalisedTargets

  const Item = ({ eligibleCoins, prizes, coinsToEarn, expireOn, percentageCompleted }) => (
    <HomeScreenTile totalEligibleCoins={eligibleCoins}
      prizes={prizes}
      coinsToEarnMore={coinsToEarn}
      expireOn={expireOn}
      percentageCompleted={percentageCompleted} />
  )

  const renderItem = ({ item }) => (
    <Item eligibleCoins={item.totalEligibleCoins}
      prizes={item.activeMilestone.prizes}
      coinsToEarn={item.activeMilestone.coins - item.totalEligibleCoins}
      expireOn={item.expireOn}
      percentageCompleted={Math.round((item.totalEligibleCoins / item.activeMilestone.coins) * 100)} />
  )

  return (
      <View style={styles.FlatListContainer}>
        <FlatList
          data={activeTargets}
          renderItem={renderItem}
          keyExtractor={(item, index) => `RenderKey-${index}`}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          horizontal={true}
        />
      </View>
  )
}
