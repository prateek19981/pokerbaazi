import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { LoadProgress, ScreenHeader, TinyCarousel } from '@components'
import { useStores } from '@models'
import { LeaderboardGameType } from '@constants'

import { LeaderboardTournamentList } from '../leaderboard-components/leaderboard-tournament-list'

import { styles } from './leaderboard-tournament-tab.styles'
import { FloatingRedirection } from '../leaderboard-components/floating-redirection'

export interface TournamentLeaderboardProps {
  route: {
    name: string
    leaderboardGroup: any
  }
}

export const TournamentLeaderboardTab: React.FunctionComponent<TournamentLeaderboardProps> = observer(props => {
  const store = useStores()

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
      <FloatingRedirection type={'tournament'} animated={true}/>
    </View>
  )
})
