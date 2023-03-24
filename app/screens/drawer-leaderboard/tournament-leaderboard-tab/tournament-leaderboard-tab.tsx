import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { LoadProgress, ScreenHeader, TinyCarousel } from '@components'
import { useStores } from '@models'
import { LeaderboardGameType } from '@constants'
import { useTheme } from '@theme'

import { LeaderboardTournamentList } from '../components/leaderboard-tournament-list'

import { makeStyles } from './tournament-leaderboard-tab.styles'
import { FloatingRedirection } from '../components/floating-redirection/floating-redirection'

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

  const screenName = props.route.name

  const [isLoading, setIsLoading] = useState(true)
  const leaderboardTournamentListBanners = store?.AppConfigStore?.leaderboardTournamentList
  const { tournamentLeaderboardData } = store.LeaderboardStore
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
      <ScreenHeader title='Tournament Leaderboards' containerStyle={styles.HeaderContainer}/>
      {banners && <TinyCarousel items={banners} from={'tournamentLeaderboard'} />}
      <View style={styles.FlatListContainer}>
        {isLoading ? (
          <LoadProgress visible={true} />
        ) : (
          <LeaderboardTournamentList listData={tournamentLeaderboardData} listType={LeaderboardGameType[screenName]} />
        )}
      </View>
      <FloatingRedirection type={'tournament'}/>
    </View>
  )
})
