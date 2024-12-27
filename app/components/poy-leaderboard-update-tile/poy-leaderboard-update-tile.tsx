import { getAvatarIcon, getImage } from '@assets'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { convertNumberToCommasKLC } from '@services'
import { useTheme } from '@theme'
import { addCommasToNumber, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React from 'react'
import { CustomButton } from '../custom-button'
import { CustomImage, CustomImageBackground, CustomText, CustomView } from '../custom-native-components'
import { IconAvatar } from '../icon-avatar'
import { UpDownArrow } from '../up-down-arrow'
import { makeStyles } from './poy-leaderboard-update-tile.style'

interface PoyLeaderboardUpdateTileProps {
  userName: string
  state: string
  points: number
  rank: number
  itmMessage: string
  motivationalMsg: string
  rankJump: number
  scoreJump: number
  prizeAmount: string
  avatarImage: number
  isInItm: boolean
  showPoyButton?: boolean
}
export const PoyLeaderboardUpdateTile: React.FC<PoyLeaderboardUpdateTileProps> = (props: PoyLeaderboardUpdateTileProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const navigation = useNavigation()
  const {
    userName,
    state,
    points,
    rank,
    itmMessage,
    motivationalMsg,
    rankJump,
    scoreJump,
    prizeAmount,
    avatarImage,
    showPoyButton,
    isInItm
  } = props
  const store = useStores()
  const { poyLeaderboardConfig } = store.AppStaticConfigStore
  const { homeScreenModal } = poyLeaderboardConfig
  const getRankBackground = (): string => {
    if (rankJump < 0) return 'image_rank_red_bg'
    else if (rankJump > 0) return 'image_rank_green_bg'
    else return 'image_rank_orange_bg'
  }
  const getRankImage = (): string => {
    if (rankJump < 0) return 'image_rank_down'
    else if (rankJump > 0) return 'image_rank_up'
    else return 'image_rank_no_change'
  }

  const rankBackground = getRankBackground()
  const rankImage = getRankImage()

  return (
    <CustomView style={styles.MainContainer}>
      <CustomView style={[styles.FlexRow, styles.JustifyInBetween]}>
        <CustomView style={styles.FlexRow}>
          <IconAvatar icon={getAvatarIcon(avatarImage)} style={styles.Avatar} showRing={true} />
          <CustomView>
            <CustomText style={styles.UserNameText}>{userName}</CustomText>
            <CustomText style={styles.StateText}>{state}</CustomText>
          </CustomView>
        </CustomView>
        <CustomImageBackground style={styles.RankBackground} source={getImage(rankBackground)} resizeMode={'stretch'}>
          <CustomImage source={getImage(rankImage)} style={styles.RankIcon} />
          <CustomView>
            <CustomText style={styles.RankChangeText}>{rankJump === 0 ? 'NO' : `${rankJump > 0 ? '+' : ''}${rankJump}`}</CustomText>
            <CustomText style={styles.RankChangeSubText}>{rankJump === 0 ? 'Update' : rankJump > 0 ? 'Rank Up' : 'Rank Down'}</CustomText>
          </CustomView>
        </CustomImageBackground>
      </CustomView>
      <CustomView style={[styles.FlexRow, styles.MarginRight16]}>
        <CustomView style={[styles.FlexRow, styles.PointsContainer, styles.MarginRight]}>
          <CustomImage source={getImage('image_points')} style={styles.PointsIcon} />
          <CustomView>
            <CustomText style={styles.PointsHeader}>POY Points</CustomText>
            <CustomView style={styles.FlexRow}>
              <CustomText style={styles.PointsValue}>{points}</CustomText>
              <UpDownArrow jumpValue={scoreJump} />
            </CustomView>
          </CustomView>
        </CustomView>
        <CustomView style={[styles.FlexRow, styles.PointsContainer]}>
          <CustomImage source={getImage('image_rank')} style={styles.PointsIcon} />
          <CustomView>
            <CustomText style={styles.PointsHeader}>Rank</CustomText>
            <CustomView style={styles.FlexRow}>
              <CustomText style={styles.PointsValue}>{addCommasToNumber(rank)}</CustomText>
              <UpDownArrow jumpValue={rankJump} />
            </CustomView>
          </CustomView>
        </CustomView>
      </CustomView>
      {isInItm && (
        <CustomView style={[styles.InTheMoneyContainer, styles.MarginRight16]}>
          <CustomView style={styles.ItmHeader}>
            <CustomImage source={getImage('image_sparkle')} style={styles.SparkleImage} />
            <CustomText style={styles.ItmHeaderText}>{homeScreenModal?.itmTitle}</CustomText>
            <CustomImage source={getImage('image_sparkle')} style={styles.SparkleImage} />
          </CustomView>
          <CustomText style={styles.CashAmount}>
            {'₹' + convertNumberToCommasKLC(String(prizeAmount || '0')?.split(' ')[0], true, false)}
          </CustomText>
          <CustomView style={styles.InfoMessageContainer}>
            <CustomText style={styles.InfoMessageText}>{itmMessage}</CustomText>
          </CustomView>
          <CustomImage source={getImage('image_coin_star')} style={styles.CoinImageLeft} />
          <CustomImage source={getImage('image_coin_star')} style={styles.CoinImageRight} />
        </CustomView>
      )}
      {rankJump === 0 && !isInItm && (
        <CustomView style={[styles.MessageContainer, styles.MarginRight16]}>
          <CustomText style={styles.MessageText}>{motivationalMsg}</CustomText>
        </CustomView>
      )}
      {showPoyButton && (
        <CustomButton
          title={poyLeaderboardConfig?.navigationButtonText}
          titleStyle={styles.ButtonTitleStyle}
          containerStyle={styles.ButtonStyle}
          onPress={() => {
            trackEventCleverTap(TRACK_EVENTS.POY_PAGE_CLICKED, store?.AuthStore, { cta: poyLeaderboardConfig?.navigationButtonText })
            navigation.navigate('PoyLeaderboardInfo')
          }}
        />
      )}
    </CustomView>
  )
}
