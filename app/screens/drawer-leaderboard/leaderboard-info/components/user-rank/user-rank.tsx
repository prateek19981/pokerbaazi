import React from 'react'
import { View, ViewStyle } from 'react-native'

import { CustomGradient, CustomImage, CustomImageBackground, CustomText } from '@components'
import { convertNumberToCommasKLC, CustomSvg, Device, images } from '@utils'

import { styles } from './user-rank.styles'
import { LEADERBOARD_INFO_COLOR_CONFIG, STAKES_IMAGE_BACKGROUND } from '@constants'

interface UserRankProps {
  rank: number
  username: string
  prize: any
  points: number
  isPodium: boolean,
  stakesGroup: string,
  style?: ViewStyle
}

export const UserRank: React.FunctionComponent<UserRankProps> = ({ rank, username, prize, points, isPodium, stakesGroup = 'high', style }) => {
  const stopColor1 = LEADERBOARD_INFO_COLOR_CONFIG[stakesGroup]?.userRankGradient[0]
  const stopColor2 = LEADERBOARD_INFO_COLOR_CONFIG[stakesGroup]?.userRankGradient[1]
  return (
    <>
      <CustomGradient start={{ x: 0.5, y: 0 }} end={{ x: 1, y: 1 }} style={[styles.LinearGradientContainer, style]} colors={[stopColor1, stopColor2]}>
      {/* <View style={styles.LinearGradientContainer}> */}
        <View style={styles.LinearGradientContentContainer}>
          <View style={styles.FistItemRowContent}>
            <CustomText style={styles.LinearGradientText}>{rank ? `#${rank}` : 'N/R'}</CustomText>
          </View>
          <View style={styles.SecondItemRowContent}>
            <CustomText style={styles.LinearGradientText} numberOfLines={1} ellipsizeMode={'tail'}>
              {username}{' '}
            </CustomText>
          </View>
          <View style={styles.ThirdItemRowContent}>
            <CustomText style={styles.LinearGradientText}>{convertNumberToCommasKLC(points, true, false) ?? '-'}</CustomText>
          </View>
          <CustomImageBackground source={images[STAKES_IMAGE_BACKGROUND[stakesGroup]?.rankBackground]} resizeMode="stretch" style={styles.FourthItemRowContent}>
          <CustomImage source={images['image_buyIn_icon']} style={styles.PrizeIcon} />
            {prize === '' ? (
              <CustomText style={styles.LinearGradientText}>{'\u20B9'} 0</CustomText>
            ) : (
              <CustomText style={styles.LinearGradientText}>
                {'\u20B9'}
                {isPodium ? prize : convertNumberToCommasKLC(prize.split(' ')[0], true, false)}
              </CustomText>
            )}
          </CustomImageBackground>
        </View>
      {/* </View> */}
      </CustomGradient>
    </>
  )
}
