import React, { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { InteractionManager, View } from 'react-native'
import { LoadProgress } from '@components'
import { styles } from './leaderboard-tab.styles'
import { FilterButtons } from './components/filter-buttons/filter-buttons'
import { LeaderBoardGameType } from '../../../models/leaderboard/constant'
import { useStores } from '@models'
import { TinyCarousel } from '../../../components/tiny-carousel/tiny-carousel'
import { LeaderboardList } from './components/leaderboard-list/leaderboard-list'

enum ScreenID {
  Cash = 'cashLeaderboard',
  Tournament = 'tournamentLeaderboard',
}

enum LeaderboardScreen {
  Tournament = 'Tournament',
  Cash = 'Cash',
}

export interface CashLeaderboardProps {
  route: {
    name: string
  }
}

export const LeaderboardTab: React.FunctionComponent<CashLeaderboardProps> = observer(props => {
  const rootStore = useStores()
  const [leaderboardGroup, setLeaderboardGroup] = useState([])
  const [filter, setFilter] = useState('all')
  const [isLoading, setIsLoading] = useState(true)
  const leaderboardCashListBanners = rootStore?.AppConfigStore?.banners?.leaderboardCashList
  const leaderboardTournamentListBanners = rootStore?.AppConfigStore?.banners?.leaderboardTournamentList
  const { fetchHeader, cashData, tournamentData } = rootStore.LeaderBoardStore
  const screenName = props.route.name
  const banners = screenName === LeaderboardScreen.Cash ? leaderboardCashListBanners : leaderboardTournamentListBanners
  const listData = screenName === LeaderboardScreen.Cash ? leaderboardGroup : tournamentData

  const fetch = async () => {
    await fetchHeader(ScreenID[screenName], LeaderBoardGameType[screenName])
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

  useEffect(() => {
    if (screenName === LeaderboardScreen.Cash) {
      setLeaderboardGroup(cashData)
    }
  }, [cashData])

  useEffect(() => {
    if (screenName === LeaderboardScreen.Cash) {
      if (filter === 'texas') {
        const texasHoldem = cashData.filter(item => {
          return item.gameType === 'texas'
        })
        setLeaderboardGroup(texasHoldem)
      } else if (filter === 'plo') {
        const plo = cashData.filter(item => {
          return item.gameType === 'plo'
        })
        setLeaderboardGroup(plo)
      } else {
        setLeaderboardGroup(cashData)
      }
    }
  }, [filter])

  return (
    <View style={styles.Container}>
      {banners && <TinyCarousel tournamentBanners={banners} />}
      {screenName === LeaderboardScreen.Cash && (
        <View style={[styles.FilterContainer, banners && styles.FilterContainerBanners]}>
          <FilterButtons setFilter={setFilter} filter={filter} />
        </View>
      )}

      <View style={[styles.FlatListContainer, screenName === LeaderboardScreen.Tournament && styles.TournamentFlatListContainer]}>
        {isLoading ? (
          <LoadProgress visible={true} />
        ) : (
          <LeaderboardList
            listData={listData}
            listType={LeaderBoardGameType[screenName]}
          />
        )}
      </View>
    </View>
  )
})
