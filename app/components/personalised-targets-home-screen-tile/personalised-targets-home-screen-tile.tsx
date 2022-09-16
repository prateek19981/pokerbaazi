import React, { useRef } from 'react'
import { View, FlatList } from 'react-native'

import { useTheme } from '@theme'
import { makeStyles } from './personalised-targets-home-screen-tile.styles'
import {
  HomeScreenTile
} from './components/home-screen-tile/home-screen-tile'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

type PersonalisedTargetsHomeScreenTileProps = {}

export const PersonalisedTargetsHomeScreenTile = observer((props: PersonalisedTargetsHomeScreenTileProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const { personalisedTargets = {} } = store.UserStore
  const { activeTargets = [] } = personalisedTargets

  const listKeyExtractor = useRef((item, index) => `RenderKey-${index}`).current


  const renderItem = useRef(({ item }) => (
    <HomeScreenTile targetData={item} />
  )).current

  return (
    <View style={styles.FlatListContainer}>
      {
        activeTargets?.length ? 
          <FlatList
          data={activeTargets}
          renderItem={renderItem}
          keyExtractor={listKeyExtractor}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          horizontal={true}
        /> : null
      }
    </View>
  )
})
