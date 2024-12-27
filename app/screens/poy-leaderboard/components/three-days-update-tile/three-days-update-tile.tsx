import { getAvatarIcon, getImage } from '@assets'
import { CustomButton, CustomImage, CustomLinearGradient, CustomText, CustomView, IconAvatar, UpDownArrow } from '@components'
import { SECTION_NAMES } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { convertNumberToCommasKLC } from '@services'
import { useTheme } from '@theme'
import { addCommasToNumber, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React from 'react'

import { makeStyles } from './three-days-update-tile.style'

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
export const ThreeDaysUpdateTitle: React.FC<PoyLeaderboardUpdateTileProps> = (props: PoyLeaderboardUpdateTileProps) => {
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
  const { homeScreenModal, sections } = poyLeaderboardConfig
  const myPerformanceConfig = sections[SECTION_NAMES.MY_PERFORMANCE]
  const getRankChangeText = (): string => {
    if (rankJump < 0) return myPerformanceConfig.rankChange.down
    else if (rankJump > 0) return myPerformanceConfig.rankChange.up
    else return myPerformanceConfig.rankChange.no
  }
  const getPointChangeText = (): string => {
    if (scoreJump < 0) return myPerformanceConfig.pointsChange.down
    else if (scoreJump > 0) return myPerformanceConfig.pointsChange.up
    else return myPerformanceConfig.pointsChange.no
  }

  const rankChangeText = getRankChangeText()
  const pointChangeText = getPointChangeText()

  return (
    <CustomLinearGradient
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.MainContainer}
      colors={[colors.palette.blue0731, colors.palette.blue1951]}
    >
      <CustomView style={[styles.FlexRow, styles.JustifyInBetween, styles.PaddingHorizontal16]}>
        <CustomView style={styles.FlexRow}>
          <IconAvatar icon={getAvatarIcon(avatarImage)} style={styles.Avatar} showRing={true} />
          <CustomView>
            <CustomText style={styles.UserNameText}>{userName}</CustomText>
            <CustomText style={styles.StateText}>{state}</CustomText>
          </CustomView>
        </CustomView>
      </CustomView>
      <CustomView style={[styles.FlexRow, styles.PaddingHorizontal16]}>
        <CustomView style={[styles.FlexRow, styles.PointsContainer, styles.MarginRight]}>
          <CustomImage source={getImage('image_points')} style={styles.PointsIcon} />
          <CustomView>
            <CustomText style={styles.PointsHeader}>POY Points</CustomText>
            <CustomText style={styles.PointsValue}>{points}</CustomText>
          </CustomView>
        </CustomView>
        <CustomView style={[styles.FlexRow, styles.PointsContainer]}>
          <CustomImage source={getImage('image_rank')} style={styles.PointsIcon} />
          <CustomView>
            <CustomText style={styles.PointsHeader}>Rank</CustomText>
            <CustomText style={styles.PointsValue}>{addCommasToNumber(rank)}</CustomText>
          </CustomView>
        </CustomView>
      </CustomView>
      <CustomView style={[styles.ThreeDaysView, styles.PaddingHorizontal16]}>
        <CustomView style={styles.FlexRow}>
          <CustomText style={styles.SubTitleStyle}>{myPerformanceConfig.subTitle}</CustomText>
          <CustomText style={styles.SubHelpTitleStyle}>{myPerformanceConfig.subHelpTitle}</CustomText>
        </CustomView>

        <CustomView style={[styles.FlexRow, styles.ComparisonRow]}>
          <CustomView style={[styles.ChangeContainer, styles.MarginRight]}>
            <CustomText style={styles.ChangeHeader}>{pointChangeText}</CustomText>
            <CustomView style={styles.FlexRow}>
              <CustomText style={styles.ChangeValue}>{`${scoreJump > 0 ? '+' : ''}${scoreJump}`}</CustomText>
              <UpDownArrow jumpValue={scoreJump} />
            </CustomView>
          </CustomView>
          <CustomView style={styles.HorizontalLine} />
          <CustomView style={[styles.ChangeContainer, styles.MarginRight]}>
            <CustomText style={styles.ChangeHeader}>{rankChangeText}</CustomText>
            <CustomView style={styles.FlexRow}>
              <CustomText style={styles.ChangeValue}>{`${rankJump > 0 ? '+' : ''}${rankJump}`}</CustomText>
              <UpDownArrow jumpValue={rankJump} />
            </CustomView>
          </CustomView>
        </CustomView>

        {isInItm && (
          <CustomView style={styles.InTheMoneyContainer}>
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
          <CustomView style={styles.MessageContainer}>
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
    </CustomLinearGradient>
  )
}
