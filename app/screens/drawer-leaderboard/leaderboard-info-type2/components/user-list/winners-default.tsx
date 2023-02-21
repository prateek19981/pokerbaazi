import React from 'react'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { CustomGradient, CustomImage, CustomText, GradientText } from '@components'
import { ImageBackground, Text, View, StyleSheet, TextStyle } from 'react-native'
import backDrop from '../../../assets/leaderboard-info-type2-backdrop.png'

import { fonts } from '@theme'
import { images } from '@utils'

import { styles } from './winner-default.styles'

interface WinnersDefaultProps {
  promotion: any
  topUsers: any
  isPodium: boolean
  showEmptyComponentInList: boolean
  leaderboardTypeDetails: any
  onUserPress: (data: any) => void
}

const WinnersDefault = (props: WinnersDefaultProps) => {
  const { leaderboardTypeDetails } = props
  const { promotionName, promotionPrizePool } = props?.promotion || {}
  const points = leaderboardTypeDetails.pointCriteria !== 'COINS' ? 'POINTS' : 'COINS'
  return (
    <ImageBackground source={backDrop} style={styles.Container}>
      <CustomImage source={images['image-leaderboard-treasure']} height={80} resizeMode="contain" width={80}></CustomImage>

      <CustomText style={styles.TitleText}>{promotionName.toUpperCase()}</CustomText>
      <CustomText style={styles.Description}>Play & Earn Now!</CustomText>

      <View style={styles.PrizeContainer}>
        <CustomImage source={images['image_small_cup_icon']} height={20} width={20} />
        <CustomText style={styles.PrizeText}>{'PRIZE '}</CustomText>
        <GradientText style={styles.PrizeMoney}>
          {'\u20B9'} {convertNumberToCommasKLC(promotionPrizePool, false, true)}
        </GradientText>
      </View>

      <View style={styles.Divider} />

      <View style={[styles.rowDirection, styles.myInfoPadding]}>
        <View style={styles.infoSection}>
          <GradientText style={styles.PrizeMoney}>#47</GradientText>
          <View style={styles.rowDirection}>
            <CustomImage source={images['image_small_cup_icon']} height={20} width={20} />
            <CustomText style={styles.Description}>{'My RANK'}</CustomText>
          </View>
        </View>
        <View style={styles.infoSection}>
          <CustomText style={styles.TitleText}>4,340</CustomText>
          <View style={styles.rowDirection}>
            <CustomImage source={images['image_small_cup_icon']} height={20} width={20} />
            <CustomText style={styles.Description}>{`My ${points}`}</CustomText>
          </View>
        </View>
        <View style={styles.infoSection}>
          <CustomText style={styles.TitleText}>{'\u20B9'} 55,000</CustomText>
          <View style={styles.rowDirection}>
            <CustomImage source={images['image_small_cup_icon']} height={20} width={20} />
            <CustomText style={styles.Description}>{'My WINNINGS'}</CustomText>
          </View>
        </View>
      </View>
      <View style={styles.TimeContainer}>
        <Text style={styles.TimeText}>ENDS IN </Text>
        <Text style={[styles.TimeText, { fontFamily: fonts.bold }]}>9m</Text>
      </View>

      <CustomGradient colors={['#21D9BD', '#44A527']} useAngle={true} angle={45} style={[styles.rowDirection, styles.activeBadge]}>
        <CustomImage source={images['image_is_active']} height={10} width={20} resizeMode="contain" />
        <CustomText style={styles.TimeText}>LIVE</CustomText>
      </CustomGradient>
    </ImageBackground>
  )
}

export default WinnersDefault
