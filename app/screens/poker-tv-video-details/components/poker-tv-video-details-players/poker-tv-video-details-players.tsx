import React from 'react'
import { CustomView } from '@components'
import { styles } from './poker-tv-video-details-players.styles'
import { PokerTvPlayers } from '../../../poker-tv-home/components'

interface PokerTvVideoDetailPlayersProps {
  from: string // 'poker_tv | 'learn'
  playerData: any[]
  groupType?: 'category' | 'tag' | 'player'
  groupId?: number
}

export const PokerTvVideoDetailPlayers: React.FC<PokerTvVideoDetailPlayersProps> = React.memo(
  ({ from, groupType, groupId, playerData }) => {
    const title = 'Meet The Players'
    return (
      <CustomView style={styles.PlayerContainer}>
        <PokerTvPlayers
          testID={`video-details-${from}-${groupType}-players`}
          playersData={playerData}
          title={title}
          groupType={groupType}
          groupId={groupId}
          screenName="PokerTvVideoDetails"
          imageContainerStyle={styles.ImageContainer}
        />
      </CustomView>
    )
  })
