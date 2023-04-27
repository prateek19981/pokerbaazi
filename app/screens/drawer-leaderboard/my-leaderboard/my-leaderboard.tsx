import React, { useEffect, useState } from 'react'
import { LoadProgress } from '@components'

import { MyLeaderboardCurrent } from './my-leaderboard-current'
import { MyLeaderboardRecent } from './my-leaderboard-recent'
import { useStores } from '@models'
import { MyLeaderboardMost } from './my-leaderboard-most'
import { MY_LEADERBOARD_LOADER_COLORS } from '@constants'
import { Loader } from '../components/loader/loader'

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

  const loadData = async () => {
    setLoading(true)
    await store.LeaderboardStore.fetchMyLeaderboards()
    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [])

  if (isLoading) {
    return <Loader colors={MY_LEADERBOARD_LOADER_COLORS} />
  }

  switch (props?.route?.name) {
    case 'recent':
      return <MyLeaderboardRecent onRefresh={loadData}/>
    case 'current':
      return <MyLeaderboardCurrent onRefresh={loadData}/>
    case 'most':
      return <MyLeaderboardMost onRefresh={loadData}/>
    default:
      return null
  }
}
