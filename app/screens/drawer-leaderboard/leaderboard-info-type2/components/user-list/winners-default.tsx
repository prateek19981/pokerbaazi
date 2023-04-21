import React, { useCallback } from 'react'
import { checkIsAfter, convertNumberToCommasKLC, DATE_FORMAT, getCountDownTime, getDateInUTC, getFormattedDate } from '@baazi-games/js-common-utils'
import { CustomGradient, CustomImage, CustomLottieView, CustomText, CustomTouchableOpacity, GradientText } from '@components'
import { ImageBackground, Text, View, StyleSheet, TextStyle } from 'react-native'
import backDrop from '../../../assets/leaderboard-info-type2-backdrop.png'

import { fonts } from '@theme'
import { images } from '@utils'

import { styles } from './winner-default.styles'
import { useNavigation } from '@react-navigation/native'
import Treasure from '../../../assets/lottie/treasure-lottie.json'

interface WinnersDefaultProps {
  promotion: any
  topUsers: any
  isPodium: boolean
  showEmptyComponentInList: boolean
  leaderboardTypeDetails: any
  onUserPress: (data: any) => void
  currentUser?: any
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
  const countDownTime = getCountDownTime(`${getFormattedDate(endDate, DATE_FORMAT.YYYY_MM_DD)} ${endTime}`)
  return countDownTime
}

const WinnersDefault = (props: WinnersDefaultProps) => {
  const { leaderboardTypeDetails, currentUser } = props
  const { promotionName, promotionPrizePool } = props?.promotion || {}
  const pointsCriteria = leaderboardTypeDetails.pointCriteria !== 'coins' ? 'POINTS' : 'COINS'
  const navigation = useNavigation()

  const { rank = '', points = '', prize = '' } = currentUser
  const { intervals, startTime, endTime } = leaderboardTypeDetails
  const countDownTime = getCountDown(startTime, endTime)

  return (
    <ImageBackground source={backDrop} style={styles.Container}>
      <CustomLottieView style={styles.LottieImage} source={Treasure} autoPlay loop />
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
        <Text style={[styles.TimeText, { fontFamily: fonts.bold }]}>{countDownTime}</Text>
      </View>

      {/* {countDownTime && isActive && !isAfterEndDate ? <View style={styles.TimeContainer}>
        <Text style={styles.TimeText}>ENDS IN </Text>
        <Text style={[styles.TimeText, { fontFamily: fonts.bold }]}>{countDownTime}</Text>
      </View> : null
      } */}

      <CustomGradient colors={['#21D9BD', '#44A527']} useAngle={true} angle={45} style={[styles.rowDirection, styles.activeBadge]}>
        <CustomImage source={images['image_is_active']} height={10} width={20} resizeMode="contain" />
        <CustomText style={styles.TimeText}>LIVE</CustomText>
      </CustomGradient>

      <CustomTouchableOpacity style={styles.TableLeaderboardButton} onPress={null}>
        <CustomImage source={images['leaderboard_button']} height={50} width={50} />
      </CustomTouchableOpacity>

      <LeaderboardButton navigation={navigation} {...props}/>
    </ImageBackground>
  )
}

export default WinnersDefault
