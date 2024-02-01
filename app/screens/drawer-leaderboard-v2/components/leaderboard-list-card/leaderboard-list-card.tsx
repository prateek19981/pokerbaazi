import React, { useEffect } from 'react'
import { TouchableOpacity, View } from 'react-native'
import Animated, { interpolate, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'

import { useTheme } from '@theme'
import { CustomImage, CustomImageBackground, CustomShadowedView, CustomText, Icon, Tooltip } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'

import { makeStyles } from './leaderboard-list-card.styles'
import { TimeContainer } from '../time-container/time-container'
import { LeaderboardListCardProps } from '../../types'
import { formatRank, getTitle } from '../../drawer-leaderboard.utils'
import { PaidPlaces } from '../paid-places/paid-places'

export const LeaderboardListCard: React.FC<LeaderboardListCardProps> = ({
  isUpcoming,
  prizePool,
  gameType,
  stakesGroup,
  paidPlaces,
  stake,
  interval,
  eventStartDate,
  startsIn,
  winnings,
  rank,
  coins,
  onPress,
  animate = true,
  tooltipVisible = false
}) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors, stakesGroup)

  const store = useStores()
  const { filteredStakes } = store.LeaderboardStore

  const offset = useSharedValue(animate ? -250 : -10)

  const animatedRight = useAnimatedStyle(() => {
    const opacity = interpolate(offset.value, [150, 0], [0, 1])
    return {
      transform: [{ translateX: offset.value }],
      borderRadius: 10,
      opacity,
    }
  })

  useEffect(() => {
    if (animate) {
      offset.value = withTiming(-10, { duration: 300 })
    }
  }, [])

  return (
    <CustomShadowedView>
      <TouchableOpacity activeOpacity={0.7} style={styles.CardContainer} onPress={onPress}>
        {/* {Left View} */}
        <View style={styles.innerContainer1}>
          <View style={styles.TopLeftContainer}>
            <CustomText style={styles.CardNameText} ellipsizeMode={'tail'} numberOfLines={1}>
              {getTitle({ gameType, stakesGroup })}
            </CustomText>
            {tooltipVisible && (
              <Tooltip
                skipAndroidStatusBar={true}
                backgroundColor={colors.palette.blue04}
                overlayColor={colors.palette.transparent}
                popover={<CustomText style={styles.TooltipText}>{stake || filteredStakes[stakesGroup]}</CustomText>}
                closeOnlyOnBackdropPress={true}
                containerStyle={styles.ToolTipContainerStyle}
              >
                <View hitSlop={{ top: 8, left: 8, right: 8, bottom: 8 }} style={styles.TooltipIcon}>
                  <Icon name="info-icon-big" color={colors.palette.gre7A7} size={14} />
                </View>
              </Tooltip>
            )}
          </View>

          <View style={isUpcoming ? styles.BottomLeftPrizePoolContainer : styles.BottomLeftContainer}>
            {isUpcoming ? (
              <View style={styles.UpcomingInfoContainer}>
                <View style={styles.PrizePoolContainer}>
                  <CustomImage style={styles.PrizePoolImage} source={images.image_trophy} />
                  <CustomText style={styles.PrizePoolText}>₹{convertNumberToCommasKLC(prizePool)}</CustomText>
                </View>

                <PaidPlaces paidPlaces={paidPlaces} containerStyle={styles.PaidPlacesContainer} />
              </View>
            ) : (
              <TimeContainer showDate={true} date={eventStartDate} interval={interval} />
            )}
          </View>
        </View>
        {/* {Left View} */}

        {/* {Right View} */}
        <Animated.View style={[animatedRight, styles.RightContainer]}>
          <View style={styles.triangle} />
          <View style={styles.TopRightContainer}>
            {isUpcoming ? (
              <>
                <Icon name={'stopwatch'} style={styles.Stopwatch} />
                <CustomText style={styles.Time}>{startsIn}</CustomText>
              </>
            ) : (
              <>
                {!!rank && (
                  <>
                    <View style={styles.BadgeContainer}>
                      <CustomImageBackground source={images['image_leaderboard_badge']} style={styles.Badge}>
                        <CustomText style={styles.Rank}>{formatRank(rank)}</CustomText>
                      </CustomImageBackground>
                      <View style={styles.BadgeRank}>
                        <CustomText style={styles.MyRank}>My Rank</CustomText>
                      </View>
                    </View>
                    <View style={styles.MyCoinsContainer}>
                      <CustomText style={styles.MyCoinsTitle}>My Coins</CustomText>
                      <View style={styles.BottomLeftPrizePoolContainer}>
                        <CustomImage source={images['image_leaderboard_coins']} style={styles.CoinIcon} />
                        <CustomText style={styles.MyCoins}>{convertNumberToCommasKLC(coins, true, false)}</CustomText>
                      </View>
                    </View>
                  </>
                )}
              </>
            )}
          </View>
          <View style={styles.BottomRightContainer}>
            <View style={styles.BottomOverlay} />
            {isUpcoming ? (
              <TimeContainer isBackgroundDark={true} showDate={false} interval={interval} />
            ) : (
              <View>
                <CustomText style={styles.MyWinningsText}>My Winnings</CustomText>
                <View style={styles.MyWinningContainer}>
                  <View style={styles.MyWinningIconContainer}>
                    <CustomImage style={styles.CashIcon} source={images.image_cash} />
                  </View>
                  <CustomText style={styles.MyWinningsAmount}>{convertNumberToCommasKLC(winnings || 0, false, true)}</CustomText>
                </View>
              </View>
            )}
          </View>
        </Animated.View>
        {/* {Right View} */}
      </TouchableOpacity>
    </CustomShadowedView>
  )
}
