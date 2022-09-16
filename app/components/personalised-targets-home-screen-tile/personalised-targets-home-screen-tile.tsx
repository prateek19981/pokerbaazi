import React, { useRef } from 'react'

import { useTheme } from '@theme'
import { makeStyles } from './personalised-targets-home-screen-tile.styles'
import {
  HomeScreenTile
} from './components/home-screen-tile/home-screen-tile'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { CustomHorizontalList } from '../custom-horizontal-list'

export const PersonalisedTargetsHomeScreenTile = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const { personalisedTargets = {} } = store.UserStore
  const { activeTargets = [] } = personalisedTargets
  console.log("activeTargets", activeTargets)

  const listKeyExtractor = useRef((item, index) => `RenderKey-${index}`).current

  const renderItem = useRef(({ item }) => (
    <HomeScreenTile targetData={item} />
  )).current

  return (
    <CustomHorizontalList
    keyExtractor={listKeyExtractor}
    containerStyle={styles.FlatListContainer}
    data={activeTargets}
    scrollEnabled={activeTargets?.length > 1}
    renderItem={renderItem}
    showIndicator={activeTargets?.length > 1}
     />
  )
})