import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomText, CustomTouchableOpacity, IconHeader, LoadProgress, TinyCarousel } from '@components'
import { useStores } from '@models'
import { LeaderboardGameType } from '@constants'
import { useTheme } from '@theme'

import { LeaderboardTournamentList } from '../components/leaderboard-tournament-list'

import { makeStyles } from './tournament-leaderboard-tab.styles'
import { useNavigation } from '@react-navigation/native'

export interface TournamentLeaderboardProps {
  route: {
    name: string
    leaderboardGroup: any
  }
}

export const TournamentLeaderboardTab: React.FunctionComponent<TournamentLeaderboardProps> = observer(props => {
  const store = useStores()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()

  const screenName = props.route.name

  const [isLoading, setIsLoading] = useState(true)
  const leaderboardTournamentListBanners = store?.AppConfigStore?.leaderboardTournamentList
  const { tournamentData } = store.LeaderboardStore
  const banners = leaderboardTournamentListBanners

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.LeaderboardStore.fetchLeaderboardData(LeaderboardGameType.TournamentLeaderboard)
      setIsLoading(false)
    })()
  }, [])

  return (
    <View style={styles.Container}>
      {banners && <TinyCarousel tournamentBanners={banners} from={'tournamentLeaderboard'} />}
      <View style={styles.FlatListContainer}>
        {isLoading ? (
          <LoadProgress visible={true} />
        ) : (
          <LeaderboardTournamentList listData={tournamentData}
            listType={LeaderboardGameType[screenName]} />
        )}
      </View>
      <CustomTouchableOpacity style={styles.StickyFooterContainer} onPress={() => navigation.navigate('HomeTourney', { goBackRoute: null })}>
        <CustomText style={styles.StickyFooterText}>Tournaments</CustomText>
        <IconHeader icon={'header-back'} size={16} color={colors.palette.white} style={styles.IconBack} />
      </CustomTouchableOpacity>
    </View>
  )
})
