import React from 'react'
import { convertNumberToCommasKLC, CustomSvg, Device, images } from '@utils'
import { colors } from '@theme'
import { Text, View } from 'react-native'
import { styles } from './user-rank.styles'
import { CustomImage } from '@components'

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
            <CustomSvg.Stop offset="0" stopColor={colors.palette.blue01} stopOpacity="1" />
            <CustomSvg.Stop offset="1" stopColor={colors.palette.cyan2C} stopOpacity="1" />
          </CustomSvg.LinearGradient>
        </CustomSvg.Defs>
        <CustomSvg.Rect rx={6} ry={6} x="0" y="0" width="100%" height="56" fill="url(#grad)" />
      </CustomSvg.Svg>
      <View style={styles.LinearGradientContainer}>
        <View style={styles.LinearGradientContentContainer}>
          <View style={styles.FistItemRowContent}>
            <Text style={styles.LinearGradientText}>{rank ?? 'N/R'}</Text>
          </View>
          <View style={styles.SecondItemRowContent}>
            <Text style={styles.LinearGradientText} numberOfLines={1} ellipsizeMode={'tail'}>
              {username}{' '}
            </Text>
          </View>
          <View style={styles.ThirdItemRowContent}>
            <Text style={styles.LinearGradientText}>{convertNumberToCommasKLC(points, true, false) ?? '-'}</Text>
          </View>
          <View style={styles.FourthItemRowContent}>
            <CustomImage source={images['image_buyIn_icon']} style={styles.PrizeIcon} />
            {prize === '' ? (
              <Text style={styles.LinearGradientText}>{'\u20B9'} 0</Text>
            ) : (
              <Text style={styles.LinearGradientText}>
                {'\u20B9'}
                {isPodium ? prize : convertNumberToCommasKLC(prize.split(' ')[0], true, false)}
              </Text>
            )}
          </View>
        </View>
      </View>
    </>
  )
}
