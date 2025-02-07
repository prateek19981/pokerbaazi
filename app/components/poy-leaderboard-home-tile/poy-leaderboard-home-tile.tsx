import { getAvatarIcon, getImage, ImageType } from '@assets'

import { CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity, CustomView, Icon, IconAvatar } from '@components'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { convertNumberToCommasKLC } from '@services'
import { useTheme } from '@theme'
import { translate } from '@translate'
import React from 'react'
import { ViewStyle } from 'react-native'
import { makeStyles } from './poy-leaderboard-home-tile.styles'

interface PoyLeaderboardHomeTileProps {
  userName: string
  state: string
  points: number
  rank: number
  rankJump: number
  scoreJump: number
  avatarImage: number
  winning: string
  eventFunction?: FunctionType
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

  const { userName, state, points, rank, avatarImage, winning, eventFunction = (): void => {}, isCalledFromHome, containerStyle } = props
  const getRankIcon = (): ImageType => {
    switch (rank) {
      case 1:
        return 'image_first_rank_icon'
      case 2:
        return 'image_second_rank_icon'
      case 3:
        return 'image_third_rank_icon'
      default:
        return 'image_first_rank_icon'
    }
  }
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

  const handleNavigation = () => {
    eventFunction()
    navigation.navigate('PoyLeaderboard')
  }

  return (
    <CustomView style={[styles.Container, containerStyle]}>
      <CustomImageBackground
        source={getImage(isCalledFromHome ? 'image_poy_home_tile_bg' : 'poy_leaderboard_career_tile')}
        style={styles.TopSubContainer}
      >
        {!isCalledFromHome && (
          <>
            <CustomView style={[styles.FlexRow, styles.JustifyInBetween, styles.PlayerOfYearView]}>
              <CustomText style={styles.PlayerOfYearText}>Player of the Year Leaderboard</CustomText>
              <CustomTouchableOpacity
                style={styles.PlayerOfYearIcon}
                onPress={handleNavigation}
                hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
              >
                <Icon name={'more-arrow'} size={10} color={colors.palette.greyD3D} />
              </CustomTouchableOpacity>
            </CustomView>
            <CustomImage style={styles.LineImageStyle} source={getImage('poy_leaderboard_card_line')} />
          </>
        )}
        <CustomView style={[styles.FlexRow, styles.JustifyInBetween]}>
          <CustomView style={styles.FlexRow}>
            <IconAvatar icon={getAvatarIcon(avatarImage)} style={styles.Avatar} showRing={true} />
            <CustomView>
              <CustomText style={styles.UserNameText} numberOfLines={1} ellipsizeMode={'tail'}>
                {userName}
              </CustomText>
              <CustomText style={styles.StateText} numberOfLines={1} ellipsizeMode={'tail'}>
                {state}
              </CustomText>
            </CustomView>
          </CustomView>
          <CustomImageBackground source={getImage('image_rank_bg')} style={styles.RankBackground}>
            {rank <= 3 && <CustomImage style={styles.RankIcon} source={getImage(getRankIcon())} />}
            {rank > 3 && <CustomText style={styles.RankValue}>{rank}</CustomText>}
            <CustomView style={[styles.FlexRow, styles.RankSubContainer]}>
              <CustomText style={styles.RankChangeSubText}>{entryPoints.rankTitle}</CustomText>
              {/*<UpDownArrow jumpValue={rankJump} />*/}
            </CustomView>
          </CustomImageBackground>
        </CustomView>
        <CustomImageBackground source={getImage('image_message_bg')} style={styles.MsgContainer} resizeMode="stretch">
          <CustomView>
            <CustomText style={styles.TopText}>{motivationalMsg?.top}</CustomText>
            <CustomText style={styles.BottomText}>{motivationalMsg?.bottom}</CustomText>
          </CustomView>
          <CustomView>
            <CustomView style={[styles.FlexRow, styles.PrizeContainer]}>
              <CustomText style={styles.PrizeAmount}>
                {isInItm
                  ? `${translate('common.rupee')}${convertNumberToCommasKLC(String(winning || '0')?.split(' ')[0], true, false)}`
                  : 'NA'}
              </CustomText>
            </CustomView>
            <CustomView style={styles.FlexRow}>
              <CustomImage source={getImage('image_poy_money')} style={styles.MoneyIcon} />
              <CustomText style={styles.PrizeText}>Prize</CustomText>
            </CustomView>
          </CustomView>
        </CustomImageBackground>
      </CustomImageBackground>
      {isCalledFromHome && (
        <CustomView style={styles.BottomContainer}>
          <CustomView style={styles.FlexRow}>
            <CustomText style={styles.PointsText}>{entryPoints.pointTitle}</CustomText>
            <CustomText style={styles.PointsValue}>{points}</CustomText>
            {/*<UpDownArrow jumpValue={scoreJump} />*/}
          </CustomView>
          <CustomTouchableOpacity style={styles.FlexRow} onPress={handleNavigation}>
            <CustomText style={styles.PointsText}>{entryPoints.viewCta}</CustomText>
            <Icon name={'more-arrow'} size={10} color={colors.palette.greyD3D} />
          </CustomTouchableOpacity>
        </CustomView>
      )}
    </CustomView>
  )
}
