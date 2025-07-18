import { getAvatarIcon, getImage } from '@assets'

import {
  CustomFastText,
  CustomImage,
  CustomImageSource,
  CustomLinearGradient,
  CustomTouchableOpacity,
  CustomView,
  Icon,
  IconAvatar
} from '@components'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { convertNumberToCommasKLC } from '@services'
import { useTheme } from '@theme'
import { translate } from '@translate'
import React from 'react'
import { ViewStyle } from 'react-native'
import { makeStyles } from './poy-leaderboard-home-tile.styles'

const getRankIcon = (rank: number): CustomImageSource => {
  switch (rank) {
    case 1:
      return getImage('image_first_rank_icon')
    case 2:
      return getImage('image_second_rank_icon')
    case 3:
      return getImage('image_third_rank_icon')
    default:
      return getImage('image_first_rank_icon')
  }
}

interface PoyLeaderboardHomeTileProps {
  userName: string
  state: string
  points: number
  rank: number
  rankJump: number
  scoreJump: number
  avatarImage: number
  winning: string
  eventFunction?: () => void
  isCalledFromHome?: boolean
  containerStyle?: ViewStyle
}

export const PoyLeaderboardHomeTile: React.FC<PoyLeaderboardHomeTileProps> = (props: PoyLeaderboardHomeTileProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const navigation = useNavigation()
  const store = useStores()
  const { poyLeaderboardConfig } = store.AppStaticConfigStore
  const { homeTileMessage, entryPoints } = poyLeaderboardConfig

  const { userName, state, points, rank, avatarImage, winning, eventFunction, isCalledFromHome, containerStyle } = props
  const isInItm = winning != '' && winning != '0'
  const getMotivationalMessage = (): { top: string; bottom: string } => {
    switch (rank) {
      case 1:
        return homeTileMessage?.first
      case 2:
        return homeTileMessage?.second
      case 3:
        return homeTileMessage?.third
      default:
        if (isInItm) return homeTileMessage?.itm
        return homeTileMessage?.default
    }
  }
  const motivationalMsg = getMotivationalMessage()

  const handleNavigation = (): void => {
    eventFunction?.()
    navigation.navigate('PoyLeaderboard')
  }

  return (
    <CustomView style={[styles.Container, containerStyle]}>
      <CustomView style={styles.TopSubContainer}>
        {!isCalledFromHome && (
          <>
            <CustomView style={[styles.FlexRow, styles.JustifyInBetween, styles.PlayerOfYearView]}>
              <CustomFastText style={styles.PlayerOfYearText}>Player of the Year Leaderboard</CustomFastText>
              <CustomTouchableOpacity
                style={styles.PlayerOfYearIcon}
                onPress={handleNavigation}
                hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
              >
                <Icon name={'more-arrow'} size={10} color={colors.palette.grey845} />
              </CustomTouchableOpacity>
            </CustomView>
            <CustomLinearGradient
              style={styles.LineImageStyle}
              colors={[colors.palette.transparent, colors.palette.orange805, colors.palette.transparent]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            />
          </>
        )}
        <CustomView style={[styles.FlexRow, styles.JustifyInBetween]}>
          <CustomView style={[styles.FlexRow, styles.FlexContainer]}>
            <IconAvatar icon={getAvatarIcon(avatarImage)} style={styles.Avatar} showRing={true} />
            <CustomView style={styles.FlexContainer}>
              <CustomFastText style={styles.UserNameText} numberOfLines={1} ellipsizeMode={'tail'}>
                {userName}
              </CustomFastText>
              <CustomFastText style={styles.StateText} numberOfLines={1} ellipsizeMode={'tail'}>
                {state}
              </CustomFastText>
            </CustomView>
          </CustomView>
          <CustomView style={styles.RankBackground}>
            {rank <= 3 && <CustomImage style={styles.RankIcon} source={getRankIcon(rank)} />}
            {rank > 3 && <CustomFastText style={styles.RankValue}>{rank}</CustomFastText>}
            <CustomView style={[styles.FlexRow, styles.RankSubContainer]}>
              <CustomFastText style={styles.RankChangeSubText}>{entryPoints.rankTitle}</CustomFastText>
              {/*<UpDownArrow jumpValue={rankJump} />*/}
            </CustomView>
          </CustomView>
        </CustomView>
        <CustomView style={styles.MsgContainer}>
          <CustomView>
            <CustomFastText style={styles.TopText}>{motivationalMsg?.top}</CustomFastText>
            <CustomFastText style={styles.BottomText}>{motivationalMsg?.bottom}</CustomFastText>
          </CustomView>
          <CustomView>
            <CustomView style={[styles.FlexRow, styles.PrizeContainer]}>
              <CustomFastText style={styles.PrizeAmount}>
                {isInItm
                  ? `${translate('common.rupee')}${convertNumberToCommasKLC(String(winning || '0')?.split(' ')[0], true, false)}`
                  : 'NA'}
              </CustomFastText>
            </CustomView>
            <CustomView style={styles.FlexRow}>
              <CustomImage source={getImage('image_poy_money')} style={styles.MoneyIcon} />
              <CustomFastText style={styles.PrizeText}>Prize</CustomFastText>
            </CustomView>
          </CustomView>
        </CustomView>
      </CustomView>
      {isCalledFromHome && (
        <CustomView style={styles.BottomContainer}>
          <CustomView style={styles.FlexRow}>
            <CustomFastText style={styles.PointsText}>{entryPoints.pointTitle}</CustomFastText>
            <CustomFastText style={styles.PointsValue}>{points}</CustomFastText>
            {/*<UpDownArrow jumpValue={scoreJump} />*/}
          </CustomView>
          <CustomTouchableOpacity style={styles.FlexRow} onPress={handleNavigation}>
            <CustomFastText style={styles.PointsText}>{entryPoints.viewCta}</CustomFastText>
            <Icon name={'more-arrow'} size={10} color={colors.palette.blue04} />
          </CustomTouchableOpacity>
        </CustomView>
      )}
    </CustomView>
  )
}
