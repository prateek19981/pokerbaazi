import React from 'react'
import { convertNumberToCommasKLC, DATE_FORMAT, getCountDownTime, getFormattedDate } from '@baazi-games/js-common-utils'
import { CustomGradient, CustomImage, CustomText, CustomTouchableOpacity, CustomView, GradientText } from '@components'
import { Text, View } from 'react-native'

import { images } from '@utils'

import { styles } from './winner-default.styles'
import { useNavigation } from '@react-navigation/native'

interface WinnersDefaultProps {
  promotion: any
  topUsers: any
  isPodium: boolean
  showEmptyComponentInList: boolean
  leaderboardTypeDetails: any
  onUserPress: (data: any) => void
  currentUser?: any
  stakesGroup?: any
  gameFormat?: any
}

const LeaderboardButton = (props) => {
  const { navigation, gameType, startingIn, isAfterStartTime, isIntervalActive, goBackRoute, groupId, promotionType, selectedPromotionIndex, stakesGroup, overrideParams, gameFormat } = props
  const handleButton = () => {
    navigation.navigate('LeaderboardInfo', {
      gameType,
      startingIn,
      isIntervalActive,
      isAfterStartTime,
      leaderBoardFinished: false,
      goBackRoute,
      groupId,
      promotionType,
      selectedPromotionIndex,
      overrideParams,
      stakesGroup,
      gameFormat
    })
  }
  return <CustomTouchableOpacity style={styles.TableLeaderboardButton} onPress={handleButton}>
  <CustomImage source={images['leaderboard_button']} height={50} width={50} />
</CustomTouchableOpacity>
}

const getCountDown = (startTime, endTime) => {
  const endDate = Date.now() + (startTime > endTime ? 86400000 : 0)
  return getCountDownTime(`${getFormattedDate(endDate, DATE_FORMAT.YYYY_MM_DD)} ${endTime}`)
}

const WinnersDefault = (props: WinnersDefaultProps) => {
  const { leaderboardTypeDetails, currentUser } = props
  const { promotionName } = props?.promotion || {}
  const pointsCriteria = leaderboardTypeDetails.pointCriteria !== 'coins' ? 'POINTS' : 'COINS'
  const navigation = useNavigation()

  const { rank = '', points = '', prize = '' } = currentUser
  const { startTime, endTime, promotionIcon, prizePool, paidPlaces } = leaderboardTypeDetails
  const countDownTime = getCountDown(startTime, endTime)

  return (
    <CustomView style={styles.Container}>
      <CustomImage source={{ uri: promotionIcon }} height={100} width={100} />
      <CustomText style={styles.TitleText}>{promotionName.toUpperCase()}</CustomText>
      {/* <CustomText style={styles.Description}>Play & Earn Now!</CustomText> */}

      <View style={styles.PrizeContainer}>
        <CustomImage source={images['image_small_cup_3d_icon']} height={30} width={30} />
        <CustomText style={styles.PrizeText}>{'PRIZE '}</CustomText>
        <GradientText style={styles.PrizeMoney}>
          {'\u20B9'} {convertNumberToCommasKLC(prizePool, false, true)}
        </GradientText>
        <CustomText style={styles.PrizeText}><CustomText style={styles.PrizeTextDivider}>|</CustomText> RANKS </CustomText>
        <GradientText style={styles.PrizeMoney}>{paidPlaces}</GradientText>
      </View>

      <View style={styles.Divider} />

      <View style={[styles.rowDirection, styles.myInfoPadding]}>
        <View style={styles.infoSection}>
          {rank ? <GradientText style={styles.TitleText}>#{rank}</GradientText> : <CustomText style={styles.TitleText}>N/A</CustomText> }
          <View style={styles.rowDirection}>
            <CustomImage source={images['image_rank_icon']} height={20} width={20} resizeMode="contain" />
            <CustomText style={styles.Description}>{' My RANK'}</CustomText>
          </View>
        </View>
        <View style={styles.InfoDivider}></View>
        <View style={styles.infoSection}>
          <CustomText style={styles.TitleText}>{convertNumberToCommasKLC(points)}</CustomText>
          <View style={styles.rowDirection}>
            <CustomImage source={images['image_coin_stack_icon']} height={20} width={20} resizeMode="contain"/>
            <CustomText style={styles.Description}>{` My ${pointsCriteria}`}</CustomText>
          </View>
        </View>
        <View style={styles.InfoDivider}></View>
        <View style={[styles.infoSection, styles.WinningContainer]}>
          <CustomText style={styles.TitleText}>{'\u20B9'} {convertNumberToCommasKLC(prize)}</CustomText>
          <View style={styles.rowDirection}>
            <CustomImage source={images['image_cash']} height={20} width={20} resizeMode="contain" />
            <CustomText style={styles.Description}>{' My WINNINGS'}</CustomText>
          </View>
        </View>
      </View>
      <View style={styles.TimeContainer}>
        <Text style={styles.TimeText}>ENDS IN </Text>
        <Text style={styles.CountDownTimeText}>{countDownTime}</Text>
      </View>

      <CustomGradient colors={['#21D9BD', '#44A527']} useAngle={true} angle={45} style={[styles.rowDirection, styles.activeBadge]}>
        <CustomImage source={images['image_is_active']} height={10} width={20} resizeMode="contain" />
        <CustomText style={styles.TimeText}>LIVE</CustomText>
      </CustomGradient>

      <LeaderboardButton navigation={navigation} {...props}/>
    </CustomView>
  )
}

export default WinnersDefault
