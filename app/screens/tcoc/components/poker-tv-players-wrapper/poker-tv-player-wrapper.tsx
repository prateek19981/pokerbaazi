import { useStores } from '@models'
import { PokerTvPlayers } from '../../../poker-tv-home/components'
import React, { useEffect, useState } from 'react'
import { TRACK_EVENTS } from '@utils'

interface PokerTvPlayerWrapperProps {
  title: string
  count: number
  groupId: number
}

interface PlayerData {
  id: string
  name: string
  thumbnailUrl: string
  totalCount: number
}

export const PokerTvPlayerWrapper: React.FC<PokerTvPlayerWrapperProps> = ({ title, count, groupId = 1 }) => {
  const [players, setPlayers] = useState<PlayerData[]>([])
  const store = useStores()

  useEffect(() => {
    const fetchData = async () => {
      const data = await store.PokerTvStore.fetchPokerTvPlayersData('category', groupId, 'poker_tv', 'en')
      if (data){
        setPlayers(data)
      }
    }

    fetchData()
  }, [])

  return (
    <PokerTvPlayers
      testID="tcoc-players"
      playersData={players}
      title={title}
      screenName="TCOC"
      count={count}
      placeholder='Search by Players'
      clickEvent={TRACK_EVENTS.TCOC_HOMESCREEN_ITEM_CLICKED}
      groupId={groupId}
      groupType='category'
    />
  )
}
