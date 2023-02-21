import React from 'react'
import { View } from 'react-native'

import { CustomImage, CustomText } from '@components'
import { convertNumberToCommasKLC, CustomSvg, Device, images } from '@utils'
import { colors } from '@theme'

import { styles } from './user-rank.styles'

interface UserRankProps {
  rank: number
  username: string
  prize: any
  points: number
  isPodium: boolean
}

export const UserRank: React.FunctionComponent<UserRankProps> = ({ rank, username, prize, points, isPodium }) => {
  return (
    <>
      <CustomSvg.Svg height={56} width={Device.screenWidth - 40}>
        <CustomSvg.Defs>
          <CustomSvg.LinearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
            <CustomSvg.Stop offset="0" stopColor={colors.palette.purpleBA} stopOpacity="1" />
            <CustomSvg.Stop offset="1" stopColor={colors.palette.purple99} stopOpacity="1" />
          </CustomSvg.LinearGradient>
        </CustomSvg.Defs>
        <CustomSvg.Rect rx={8} ry={8} x="0" y="0" width="100%" height="56" fill="url(#grad)" />
      </CustomSvg.Svg>
      <View style={styles.LinearGradientContainer}>
        <View style={styles.LinearGradientContentContainer}>
          <View style={styles.FistItemRowContent}>
            <CustomText style={styles.LinearGradientText}>{rank ?? 'N/R'}</CustomText>
          </View>
          <View style={styles.SecondItemRowContent}>
            <CustomText style={styles.LinearGradientText} numberOfLines={1} ellipsizeMode={'tail'}>
              {username}{' '}
            </CustomText>
          </View>
          <View style={styles.ThirdItemRowContent}>
            <CustomText style={styles.LinearGradientText}>{convertNumberToCommasKLC(points, true, false) ?? '-'}</CustomText>
          </View>
          <View style={styles.FourthItemRowContent}>
            <CustomImage source={images['image_buyIn_icon']} style={styles.PrizeIcon} />
            {prize === '' ? (
              <CustomText style={styles.LinearGradientText}>{'\u20B9'} 0</CustomText>
            ) : (
              <CustomText style={styles.LinearGradientText}>
                {'\u20B9'}
                {isPodium ? prize : convertNumberToCommasKLC(prize.split(' ')[0], true, false)}
              </CustomText>
            )}
          </View>
        </View>
      </View>
    </>
  )
}
