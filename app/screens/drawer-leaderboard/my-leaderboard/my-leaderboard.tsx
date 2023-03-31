import React, { useEffect, useState } from 'react'
import { LoadProgress } from '@components'

import { MyLeaderboardCurrent } from './my-leaderboard-current'
import { MyLeaderboardRecent } from './my-leaderboard-recent'
import { useStores } from '@models'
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

  const loadData = async () => {
    setLoading(true)
    await store.LeaderboardStore.fetchMyLeaderboards()
    setLoading(false)
  }

  useEffect(() => {
    // (async () => {
    //   setLoading(true)
    //   await store.LeaderboardStore.fetchMyLeaderboards()
    //   setLoading(false)
    // })()

    loadData()
  }, [])

  if (isLoading) {
    return <LoadProgress />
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
