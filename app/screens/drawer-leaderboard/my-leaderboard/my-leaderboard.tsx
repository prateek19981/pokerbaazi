import React, { useEffect, useState } from 'react'

import { MyLeaderboardCurrent } from './my-leaderboard-current'
import { MyLeaderboardRecent } from './my-leaderboard-recent'
import { useStores } from '@models'
import { MyLeaderboardMost } from './my-leaderboard-most'
import { MY_LEADERBOARD_LOADER_COLORS } from '@constants'
import { GenericLoader } from '../components/generic-loader/generic-loader'

export interface LeaderboardsProps {
  navigation: any
  route: {
    name: string
    params: {
      tab?: string
      goBackRoute?: string
      goBackRouteParams?: string
    }
  }
}

export const MyLeaderboard: React.FunctionComponent = (props:LeaderboardsProps) => {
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
    return <GenericLoader colors={MY_LEADERBOARD_LOADER_COLORS} />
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
