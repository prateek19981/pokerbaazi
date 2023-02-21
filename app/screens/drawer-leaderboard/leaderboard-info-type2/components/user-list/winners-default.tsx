import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'

import LeaderboardTwo from '../../../assets/winner-two-icon.svg'
import LeaderboardOne from '../../../assets/winner-one-icon.svg'
import LeaderboardThree from '../../../assets/winner-three-icon.svg'

import { CustomGradient, CustomImage, CustomText, CustomTouchableOpacity, GradientText, Icon, IconAvatar } from '@components'
import { ImageBackground, Text, View } from 'react-native'
import backDrop from '../../../assets/leaderboard-info-type2-backdrop.png'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

import Arrow from '../../../assets/gradient-arrow.svg'
import EditTime from '../../../assets/edit-time.svg'
import { colors, fonts } from '@theme'
import { CustomSvg, images } from '@utils'

interface WinnersDefaultProps {
  promotion: any
  topUsers: any
  isPodium: boolean
  showEmptyComponentInList: boolean
  leaderboardTypeDetails: any
  onUserPress: (data: any) => void
}

export const WinnersDefault = (props: WinnersDefaultProps) => {
  const { topUsers, isPodium, showEmptyComponentInList, leaderboardTypeDetails, onUserPress } = props
  const {promotionName, promotionPrizePool } = props?.promotion
  const points = leaderboardTypeDetails.pointCriteria !== 'COINS' ? 'POINTS' : 'COINS'
  return (
    <ImageBackground source={backDrop} style={styles.Container}>
      <CustomImage source={images['image-leaderboard-treasure']} height={80} resizeMode="contain" width={80}></CustomImage>

      <CustomText style={styles.TitleText}>{promotionName.toUpperCase()}</CustomText>
      <CustomText style={styles.Description}>Play & Earn Now!</CustomText>

      <View style={styles.PrizeContainer}>
        <CustomImage source={images['image_small_cup_icon']} height={20} width={20} />
        <CustomText style={styles.PrizeText}>{'PRIZE '}</CustomText>
        <GradientText style={styles.PrizeMoney}>{'\u20B9'} {convertNumberToCommasKLC(promotionPrizePool, false, true)}</GradientText>
      </View>

      <View style={styles.Divider} />

      <View style={[styles.rowDirection,styles.myInfoPadding]}>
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
            <CustomText style={styles.Description}>{'My COINS'}</CustomText>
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

      <CustomGradient colors={['#21D9BD','#44A527']} 
      useAngle={true} angle={45}
      style={[styles.rowDirection,styles.activeBadge]}>
        <CustomImage source={images['image_is_active']} height={10} width={20} resizeMode="contain"/>
        <CustomText style={styles.TimeText}>LIVE</CustomText>
      </CustomGradient>
    </ImageBackground>
  )
}

export const styles = StyleSheet.create({
  Container: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop:40
  },
  rowDirection:{
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'center'
  },
  infoSection:{
    justifyContent:'center',
    flex:1,
    alignItems:'center'
  },
  myInfoPadding:{
    paddingVertical: 15,
  },
  TimeText: {
    fontSize: 12,
    color: colors.background,
    fontFamily: fonts.regular,
  },
  TitleText: {
    fontSize: 18,
    color: colors.text,
    fontFamily: fonts.medium,
    paddingVertical: 2,
  },
  Description: {
    fontSize: 12,
    color: colors.palette.gray,
    fontFamily: fonts.regular,
    paddingVertical: 2,
  },
  PointsText: {
    fontSize: 10,
    color: colors.dim,
    fontFamily: fonts.regular,
  },
  PrizeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:'center',
    paddingBottom:15
  },
  PrizeText: {
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.palette.greyBDB,
    paddingVertical: 2,
    paddingHorizontal: 5,
  } as TextStyle,
  PrizeMoney: {
    fontFamily: fonts.bold,
    fontSize: 20,
    paddingVertical: 2,
  } as TextStyle,
  TimeContainer: {
    position: 'absolute',
    right: 0,
    top: 0,
    backgroundColor: colors.palette.redA80,
    flexDirection: 'row',
    paddingHorizontal: 15,
    padding: 5,
  },
  Divider: {
    height: 1,
    width: '100%',
    backgroundColor: colors.palette.black26,
  },
  activeBadge:{
    position:'absolute',
    top:0,
    left: 0,
    borderBottomLeftRadius:4,
    borderBottomRightRadius:4,
    padding:2,
    paddingRight:10
  }
})
