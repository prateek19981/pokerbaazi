import React, { useEffect, useState } from 'react'
import { LoadProgress } from '@components'

import { MyLeaderboardCurrent } from './my-leaderboard-current'
import { MyLeaderboardRecent } from './my-leaderboard-recent'
import { useStores } from '@models'
import { LeaderboardGameType } from '@constants'
import { MyLeaderboardMost } from './my-leaderboard-most'

export interface LeaderboardsProps {
  navigation: any
  route: {
    params: {
      tab?: string
      goBackRoute?: string
      goBackRouteParams?: string
    }
  }
}

export const MyLeaderboard: React.FunctionComponent = (props) => {
  const store = useStores()

  const [isLoading, setLoading] = useState(true)

  const { cashLeaderboardData, filteredCashLeaderBoard, filterDetails, recentLeaderboards } = store.LeaderboardStore

  useEffect(() => {
    (async () => {
      if (!cashLeaderboardData.length) {
        setLoading(true)
        await store.LeaderboardStore.fetchLeaderboardData(LeaderboardGameType.CashLeaderboard)
      }
      setLoading(false)
    })()

    return () => {
      store.LeaderboardStore.filterDetails.clearFilters()
    }
  }, [])

  if (isLoading) {
    return <LoadProgress />
  }

  switch (props?.route?.name) {
    case 'recent':
      return <MyLeaderboardRecent />
    case 'current':
      return <MyLeaderboardCurrent />
    case 'most':
      return <MyLeaderboardMost />
    default:
      return null
  }
}
