import React, { useRef } from 'react'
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

  const listKeyExtractor = useRef((item, index) => `RenderKey-${index}`).current

  const Item = ({ eligibleCoins = 0, prizes, coinsToEarn = 0, expireOn = '', percentageCompleted = 0, targetId }) => (
    <HomeScreenTile totalEligibleCoins={eligibleCoins}
      prizes={prizes}
      coinsToEarnMore={coinsToEarn}
      expireOn={expireOn}
      targetId={targetId}
      percentageCompleted={percentageCompleted} />
  )

  const renderItem = ({ item }) => (
    <Item eligibleCoins={item?.totalEligibleCoins}
      prizes={item?.activeMilestone?.prizes}
      coinsToEarn={item?.activeMilestone?.coins - item?.totalEligibleCoins}
      targetId={item?.targetId}
      expireOn={item?.expireOn}
      percentageCompleted={Math.round((item?.totalEligibleCoins / item?.activeMilestone?.coins) * 100)} />
  )

  return (
      <View style={styles.FlatListContainer}>
        <FlatList
          data={activeTargets}
          renderItem={renderItem}
          keyExtractor={listKeyExtractor}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          horizontal={true}
        />
      </View>
  )
}
