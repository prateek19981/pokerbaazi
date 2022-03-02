import React, { useEffect, useState } from 'react'
import { InteractionManager, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { LoadProgress } from '@components'
import { useStores } from '@models'
import { LeaderboardGameType } from '@constants'

import { TinyCarousel } from '../../../components/tiny-carousel/tiny-carousel'

import { makeStyles } from './tournament-leaderboard-tab.styles'
import { useTheme } from '@theme'
import { LeaderboardTournamentList } from '../components/leaderboard-tournament-list/leaderboard-tournament-list'

enum screenId {
  Cash = 'cashLeaderboard',
  Tournament = 'tournamentLeaderboard',
}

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
  const { tournamentData } = store.LeaderboardStore
  const banners = leaderboardTournamentListBanners

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        setIsLoading(true)
        await store.LeaderboardStore.fetchLeaderboardData(screenId[screenName], LeaderboardGameType[screenName])
        setIsLoading(false)
      })()
    })
    return () => {
      task.cancel()
    }
  }, [])

  return (
    <View style={styles.Container}>
      {banners && <TinyCarousel tournamentBanners={banners} from={'tournamentLeaderboard'} />}
      <View style={styles.FlatListContainer}>
        {isLoading ? (
          <LoadProgress visible={true} />
        ) : (
          <LeaderboardTournamentList listData={tournamentData}
            listType={LeaderboardGameType[screenName]}
            promotionType={undefined} />
        )}
      </View>
    </View>
  )
})
