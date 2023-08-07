import React from 'react'
import { MyLeaderboardTab } from './my-leaderboard-tab'
import { useStores } from '@models'
import { MY_LEADERBOARD_LOADER_COLORS } from '@constants'
import { GenericLoader } from '../leaderboard-components/generic-loader/generic-loader'
import { observer } from 'mobx-react-lite'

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

export const MyLeaderboard: React.FunctionComponent = observer((props:LeaderboardsProps) => {
  const store = useStores()

  const { isLoading, myRecentLeaderboards, myMostLeaderboards, myCurrentLeaderboards } = store.LeaderboardStore

  const refreshData = async () => {
    await store.LeaderboardStore.fetchMyLeaderboards()
  }

  const getLeaderboards = () => {
    switch (props?.route?.name) {
      case 'recent':
        return myRecentLeaderboards
      case 'current':
        return myCurrentLeaderboards
      case 'most':
        return myMostLeaderboards
      default:
        return []
    }
  }

  if (isLoading) {
    return <GenericLoader colors={MY_LEADERBOARD_LOADER_COLORS} />
  }

  return <MyLeaderboardTab data={getLeaderboards()} onRefresh={refreshData}/>
})
