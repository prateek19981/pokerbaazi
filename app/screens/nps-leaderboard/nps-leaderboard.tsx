import { CustomAnimatedTabs, ScreenHeader } from '@components'
import { NPS_LEADERBOARD_TABS, NPS_PODIUM_BANNERS } from '@constants'
import { useNavigation } from '@react-navigation/native'
import React, { observer } from 'mobx-react-lite'
import { FunctionComponent, useEffect, useRef, useState } from 'react'
import { View, ScrollView } from 'react-native'
import { useSharedValue } from 'react-native-reanimated'
import { animateTiming } from '../poker-tables/poker-table-view-new/blocks'
import { NpsLeaderboardTab, NpsPodiumTab } from './components'
import { styles } from './nps-leaderboard.styles'

interface NpsLeaderboardProps {}

export const NpsLeaderboard: FunctionComponent<NpsLeaderboardProps> = observer((props) => {
  const navigation = useNavigation()
  const [selectedTab, setSelectedTab] = useState('npsPodium')
  const npsPodiumRef = useRef(null)
  const banner = NPS_PODIUM_BANNERS.map(() => useSharedValue(0))
  const rules = useSharedValue(0)

  const onBackButtonPress = useRef(() => {
    navigation.navigate('NpsHomeScreen', { playShortVideo: true })
  }).current

  const changeSelectedTab = (id: string) => {
    setSelectedTab(id)
  }

  useEffect(() => {
    npsPodiumRef && npsPodiumRef.current.animate()
  }, [])

  return (
    <View style={styles.Container}>
      <ScreenHeader containerStyle={styles.HeaderStyle} title={'National Poker Series'} onBackButtonPress={onBackButtonPress} />
      <CustomAnimatedTabs
        containerStyle={styles.Margin}
        tabs={NPS_LEADERBOARD_TABS}
        selectedTab={selectedTab}
        onPress={changeSelectedTab}
      />
      <ScrollView style={styles.ScrollViewContainer} showsVerticalScrollIndicator={false}>
        {selectedTab === 'npsPodium' ? <NpsPodiumTab ref={npsPodiumRef} banner={banner} rules={rules}/> : <NpsLeaderboardTab />}
      </ScrollView>
    </View>
  )
})
