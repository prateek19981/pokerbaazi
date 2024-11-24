import { useNavigation } from '@react-navigation/native'
import React, { FC, ReactElement } from 'react'

import { getAvatarIcon, SVGS } from '@assets'
import { CardView, CustomText, CustomView, IconAvatar } from '@components'
import { StoreRef } from '@models'
import { useTheme } from '@theme'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

import { makeStyles } from './game-career-player-rank-list-item.styles.ts'

interface GameCareerPlayerRankListProps {
  source?: string
  playerDetails: {
    userId: number
    rank: number
    avatarId: number
    userName: string
    location: string
    skillScore: number
  }
}

export const GameCareerPlayerRankListItem: FC<GameCareerPlayerRankListProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { source = '', playerDetails } = props
  const navigation = useNavigation()

  const getTopRankIcon = (rank: number): ReactElement => {
    switch (rank) {
      case 1:
        return <SVGS.PlayerCareerRank1/>
      case 2:
        return <SVGS.PlayerCareerRank2/>
      case 3:
        return <SVGS.PlayerCareerRank3/>
      default:
        return <></>
    }
  }

  const onCardPress = (id: number, name: string, score: number, rank: number): void => {
    trackEventCleverTap(TRACK_EVENTS.SKILL_SCORE_SEARCH, StoreRef.store?.AuthStore, { screen_name: source, skill_score: score, skill_score_rank: rank}, true)
    navigation.navigate('DrawerMyCareer', {
      userId: id,
      userName: name,
      from: 'GameCareerSearch'
    })
  }

  return (
    <CardView
      isTouchable={true}
      style={styles.Container}
      key={playerDetails.rank}
      onPress={() => onCardPress(playerDetails.userId, playerDetails.userName, playerDetails.skillScore, playerDetails.rank)}
    >
      <CustomView style={styles.InnerContainer}>
        <CustomView style={styles.RankContainer}>
          {playerDetails.rank <= 3
            ? getTopRankIcon(playerDetails.rank)
            : <CustomText style={styles.PlayerRank}>{playerDetails.rank}</CustomText>
          }
        </CustomView>
        <CustomView style={styles.IconNameLocationContainer}>
          <IconAvatar icon={getAvatarIcon(playerDetails.avatarId)} showRing={true} style={styles.Avatar} />
          <CustomView style={styles.PlayerDetails}>
            <CustomText style={styles.PlayerName}>{playerDetails.userName}</CustomText>
            <CustomText style={styles.PlayerState}>{playerDetails.location}</CustomText>
          </CustomView>
          <CustomText style={styles.PlayerScore}>{playerDetails.skillScore}</CustomText>
        </CustomView>
      </CustomView>
    </CardView>

  )
}
