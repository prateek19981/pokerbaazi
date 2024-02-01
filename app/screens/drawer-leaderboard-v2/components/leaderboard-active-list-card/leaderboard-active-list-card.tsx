import React, { useEffect } from 'react'
import { View } from 'react-native'

import { images } from '@utils'
import { useTheme } from '@theme'
import { formatRank } from '../../drawer-leaderboard.utils'
import { makeStyles } from './leaderboard-active-list-card.styles'
import { addCommasToNumber, convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import Animated, { interpolate, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import {
  CustomImage,
  CustomImageBackground,
  CustomShadowedView,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  Icon,
  Tooltip,
} from '@components'
import { LeaderboardActiveListCardProps } from './leaderboard-active-list-card.props'
import { PaidPlaces } from '../paid-places/paid-places'

export const LeaderboardActiveListCard: React.FC<LeaderboardActiveListCardProps> = (props: LeaderboardActiveListCardProps) => {
  const {
    title,
    tooltipText,
    stakeGroup = 'micro',
    prizePool,
    winnings,
    endsIn,
    paidPlaces,
    coins,
    rank,
    interval,
    onPress,
    tooltipVisible = false,
  } = props
  const { colors } = useTheme()
  const styles = makeStyles(colors, stakeGroup, rank ? 137 : 96)
  const position = useSharedValue(250)
  const animatedRight = useAnimatedStyle(() => {
    const opacity = interpolate(position.value, [150, 0], [0, 1])
    return {
      right: position.value,
      position: 'absolute',
      borderRadius: 16,
      opacity,
    }
  })

  useEffect(() => {
    position.value = withTiming(0, { duration: 400 })
  }, [])

  return (
    <CustomShadowedView>
      <CustomTouchableOpacity activeOpacity={0.6} style={styles.CardContainer} onPress={onPress}>
        <View style={styles.innerContainer1}>
          <View style={[styles.TopLeftContainer, !rank && styles.PaddedTopLeftContainer]}>
            <CustomText style={styles.Title} ellipsizeMode={'tail'} numberOfLines={1}>
              {title}
            </CustomText>
            {tooltipVisible && (
              <Tooltip
                skipAndroidStatusBar={true}
                backgroundColor={colors.palette.blue04}
                overlayColor={colors.palette.transparent}
                popover={<CustomText style={styles.TooltipText}>{tooltipText}</CustomText>}
                closeOnlyOnBackdropPress={true}
                containerStyle={styles.ToolTipContainerStyle}
              >
                <View hitSlop={{ top: 8, left: 8, right: 8, bottom: 8 }}>
                  <Icon name="info-icon-big" color={colors.palette.gre7A7} size={15} style={styles.TooltipIcon} />
                </View>
              </Tooltip>
            )}
          </View>
          <View style={styles.BottomLeftContainer}>
            {!!rank && (
              <View style={[styles.Row, styles.MarginB10]}>
                <View style={styles.Col}>
                  <CustomText style={styles.Heading1}>My Winnings</CustomText>
                  <CustomView style={styles.Wrapper}>
                    <CustomImage source={images['image_cash']} style={styles.Icon} />
                    <CustomText style={styles.Amount}>{addCommasToNumber(winnings)}</CustomText>
                  </CustomView>
                </View>
                <View style={styles.Col}>
                  <CustomText style={styles.Heading1}>My Coins</CustomText>
                  <CustomView style={styles.Wrapper}>
                    <CustomImage source={images['image_leaderboard_coins']} style={styles.Icon3} />
                    <CustomText style={styles.Amount}>{convertNumberToCommasKLC(coins, true, false)}</CustomText>
                  </CustomView>
                </View>
              </View>
            )}
            <View style={styles.Row}>
              <CustomView style={styles.Wrapper}>
                <CustomImage source={images['image_trophy']} style={styles.Icon} />
                <CustomText style={styles.Prize}>₹{addCommasToNumber(prizePool)}</CustomText>
              </CustomView>
              <PaidPlaces paidPlaces={paidPlaces} />
            </View>
          </View>
        </View>
        <Animated.View style={[animatedRight, styles.RightContainer]}>
          <View style={styles.Triangle} />
          {!!rank && (
            <View style={styles.BadgeContainer}>
              <CustomImageBackground source={images['image_leaderboard_badge']} style={styles.Badge}>
                <CustomText style={styles.Rank}>{formatRank(rank)}</CustomText>
              </CustomImageBackground>
              <View style={styles.BadgeRank}>
                <CustomText style={styles.MyRank}>My Rank</CustomText>
              </View>
            </View>
          )}
          <View style={[styles.BottomRestContainer, !rank && styles.VerticalCenter]}>
            <CustomView style={styles.StopwatchContainer}>
              <Icon name={'stopwatch'} style={styles.Stopwatch} />
              <CustomText style={styles.EndsIn}>{endsIn}</CustomText>
            </CustomView>
            <CustomView style={styles.Interval}>
              <CustomText style={styles.IntervalText}>({interval})</CustomText>
            </CustomView>
          </View>
          <View style={styles.Button}>
            <CustomText style={styles.ButtonText}>{'Active now'}</CustomText>
            <Icon name={'ios-arrow-forward'} style={styles.ForwardArrow} />
          </View>
        </Animated.View>
      </CustomTouchableOpacity>
    </CustomShadowedView>
  )
}
