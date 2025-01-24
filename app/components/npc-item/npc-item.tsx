import { getImage } from '@assets'
import { CustomImage, CustomLinearGradient, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './npc-item.styles'
interface IMedals {
  total: number
  gold: number
  silver: number
  bronze: number
}
export interface IUserData {
  userId: number
  rank: number
  img: number
  activeAvatar: string
  avatarExternalImage?: string
  location: string
  username: string
  points: number
  prize: number
  leaderboardId: number
  isKycDone?: boolean
  isQualified?: boolean
  medals?: IMedals
}

interface NpcItemProps {
  containerStyle?: ObjectType
  isStateLb?: boolean
  onMedalPress: FunctionType
  item: IUserData
  isCurrentUser?: boolean
  isRenderFromBottom?: boolean
  onUsernamePress: (userData: IUserData) => void
  onStatePress: (userData: IUserData) => void
  isLeaderboardEnded: boolean
}

export const NpcItem = React.memo((props: NpcItemProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const {
    containerStyle,
    isStateLb,
    onMedalPress,
    item,
    isCurrentUser,
    isRenderFromBottom,
    onUsernamePress,
    onStatePress,
    isLeaderboardEnded
  } = props

  const gradientColors = [colors.palette.yellow24, colors.palette.black05, colors.palette.yellow28]

  const hitSlop = { top: 10, bottom: 10, right: 10, left: 10 }

  const showGoldenCard = isStateLb || item.isQualified
  const Container = isRenderFromBottom || !showGoldenCard ? CustomView : CustomLinearGradient

  const showBottomMessage = isStateLb && !isRenderFromBottom && item.rank === 1
  const customRankStyle = !item.isQualified && item.rank ? styles.RankContainerCenter : {}
  return (
    <CustomView style={[styles.BoxContainer, showBottomMessage && styles.BoxContainerPadding]}>
      {showBottomMessage && (
        <CustomView style={styles.CardBottomBox}>
          <CustomText style={styles.CardBottomText}>
            {isLeaderboardEnded ? 'Rank 1 Secured - ₹2L Prize Unlocked' : 'Rank 1 from each state on India Leaderboard wins ₹2L'}
          </CustomText>
        </CustomView>
      )}
      <Container
        colors={gradientColors}
        style={[styles.Container, showGoldenCard && styles.normalCardStyle, containerStyle]}
        start={{ x: 0.974, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        <CustomView style={styles.FirstRow}>
          <CustomView style={styles.RowJustifyBetween}>
            <CustomTouchableOpacity
              testID={`actual-player-name-${isStateLb ? 'state' : 'india'}-${item.rank || 'NA'}${isRenderFromBottom ? '-self' : ''}`}
              hitSlop={hitSlop}
              onPress={() => onUsernamePress(item)}
            >
              <CustomText style={styles.Title}>{`${item.username}${isCurrentUser ? '(You)' : ''}`}</CustomText>
            </CustomTouchableOpacity>
            <CustomTouchableOpacity
              style={[styles.RowCenter, isStateLb && styles.PositionRank]}
              hitSlop={hitSlop}
              disabled={!item.points}
              onPress={() => {
                onMedalPress(item)
              }}
            >
              <CustomText
                style={styles.TotalScore}
                testID={`actual-score-${isStateLb ? 'state' : 'india'}-${item.rank || 'NA'}${isRenderFromBottom ? '-self' : ''}`}
              >
                {item.points || !isRenderFromBottom ? item.points : 'NA'}
              </CustomText>
              {!!item.points && <Icon name={'table-arrow-down'} size={10} color={colors.palette.white} />}
            </CustomTouchableOpacity>
          </CustomView>
        </CustomView>
        <CustomView style={styles.SecondRow}>
          <CustomView style={[styles.RankContainer, customRankStyle]}>
            <CustomText
              style={[styles.Rank, isCurrentUser && !item.rank && styles.PositionTop]}
              testID={`actual-leaderboard-rank-${isStateLb ? 'state' : 'india'}-${item.rank || 'NA'}${isRenderFromBottom ? '-self' : ''}`}
            >
              {item.rank || 'NA'}
            </CustomText>
          </CustomView>
          <CustomView style={styles.RowJustifyBetween}>
            {!isStateLb && (
              <CustomTouchableOpacity hitSlop={hitSlop} onPress={() => onStatePress(item)}>
                <CustomText
                  style={styles.StateText}
                  testID={`state-name-${isStateLb ? 'state' : 'india'}-${item.rank || 'NA'}${isRenderFromBottom ? '-self' : ''}`}
                >
                  {item.location}
                </CustomText>
              </CustomTouchableOpacity>
            )}
            <CustomView
              style={styles.RowCenter}
              testID={`player-medals-${isStateLb ? 'state' : 'india'}-${item.rank || 'NA'}${isRenderFromBottom ? '-self' : ''}`}
            >
              <CustomImage
                source={getImage('image_npc_medal_gold')}
                style={[styles.MedalIcon, styles.MedalIconMarginNone]}
                resizeMode={'contain'}
              />
              <CustomText style={styles.IndividualScoreText}>{item.rank || !isRenderFromBottom ? item.medals?.gold || 0 : 'NA'}</CustomText>
              <CustomImage source={getImage('image_npc_medal_silver')} style={styles.MedalIcon} resizeMode={'contain'} />
              <CustomText style={styles.IndividualScoreText}>
                {item.rank || !isRenderFromBottom ? item.medals?.silver || 0 : 'NA'}
              </CustomText>
              <CustomImage source={getImage('image_npc_medal_bronze')} style={styles.MedalIcon} resizeMode={'contain'} />
              <CustomText style={styles.IndividualScoreText}>
                {item.rank || !isRenderFromBottom ? item.medals?.bronze || 0 : 'NA'}
              </CustomText>
            </CustomView>
          </CustomView>
        </CustomView>
      </Container>
      {item.isQualified && <CustomImage source={getImage('image_npc_list_plane_badge')} style={styles.PlaneBadge} />}
    </CustomView>
  )
})
