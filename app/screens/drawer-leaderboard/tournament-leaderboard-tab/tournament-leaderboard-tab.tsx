import React, { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { InteractionManager, View } from 'react-native'
import { LoadProgress } from '@components'
import { styles } from './tournament-leaderboard-tab.styles'
import { LeaderboardGameType } from '../../../models/leaderboard/constant'
import { useStores } from '@models'
import { TinyCarousel } from '../../../components/tiny-carousel/tiny-carousel'
import { LeaderboardList } from '../components/leaderboard-list/leaderboard-list'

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
  const rootStore = useStores()
  const [isLoading, setIsLoading] = useState(true)
  const leaderboardTournamentListBanners = rootStore?.AppConfigStore?.leaderboardTournamentList
  const { fetchHeader, tournamentData } = rootStore.LeaderboardStore
  const screenName = props.route.name
  const banners = leaderboardTournamentListBanners
  const listData = tournamentData

  const fetch = async () => {
    await fetchHeader(screenId[screenName], LeaderboardGameType[screenName])
  }

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        setIsLoading(true)
        await fetch()
        setIsLoading(false)
      })()
    })
    return () => {
      task.cancel()
    }
  }, [])

  return (
    <View style={styles.Container}>
      {banners && <TinyCarousel tournamentBanners={banners} />}

      <View
        style={[
          styles.FlatListContainer,
          styles.TournamentFlatListContainer,
        ]}
      >
        {isLoading ? (
          <LoadProgress visible={true} />
        ) : (
          <LeaderboardList listData={listData} listType={LeaderboardGameType[screenName]} />
        )}
      </View>
    </View>
  )
})
