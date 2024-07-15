import React from 'react'
import { convertNumberToCommasKLC, DATE_FORMAT, getCountDownTime, getFormattedDate } from '@baazi-games/js-common-utils'
import { CustomLinearGradient, CustomImage, CustomText, CustomTouchableOpacity, CustomView, GradientText, CustomFastText } from '@components'
import { GestureResponderEvent, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { images } from '@utils'

import { styles } from './winner-default.styles'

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
  onLeaderboardButtonPress?: any
}

const LeaderboardButton = (props: { onLeaderboardButtonPress: (event: GestureResponderEvent) => void }) => {
  return (
    <CustomTouchableOpacity style={styles.TableLeaderboardButton} onPress={props.onLeaderboardButtonPress}>
      <CustomImage source={images['leaderboard_button']} height={50} width={50} />
    </CustomTouchableOpacity>
  )
}

const getCountDown = (startTime: number, endTime: number) => {
  const endDate = Date.now() + (startTime > endTime ? 86400000 : 0)
  return getCountDownTime(`${getFormattedDate(endDate, DATE_FORMAT.YYYY_MM_DD)} ${endTime}`)
}

const WinnersDefault = (props: WinnersDefaultProps) => {
  const { leaderboardTypeDetails, currentUser } = props
  const pointsCriteria = leaderboardTypeDetails.pointCriteria !== 'coins' ? 'Points' : 'Coins'
  const navigation = useNavigation()

  const { rank = '', points = '', prize = '' } = currentUser
  const { startTime, endTime, promotionIcon, prizePool, paidPlaces, promotionName = '' } = leaderboardTypeDetails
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
        <CustomText style={styles.PrizeText}><CustomText style={styles.PrizeTextDivider}>|</CustomText> PAID </CustomText>
        <GradientText style={styles.PrizeMoney}>{paidPlaces}</GradientText>
      </View>

      <View style={styles.Divider} />

      <View style={[styles.rowDirection, styles.myInfoPadding]}>
        <View style={styles.infoSection}>
          {rank ? <GradientText style={styles.TitleText}>#{rank}</GradientText> : <CustomText style={styles.TitleText}>N/R</CustomText> }
          <View style={styles.rowDirection}>
            <CustomImage source={images['image_rank_icon']} height={16} width={16} contentFit={'contain'} />
            <CustomText style={styles.Description}>{' My Rank'}</CustomText>
          </View>
        </View>
        <View style={styles.InfoDivider}></View>
        <View style={styles.infoSection}>
          <CustomText style={styles.TitleText}>{convertNumberToCommasKLC(points)}</CustomText>
          <View style={styles.rowDirection}>
            <CustomImage source={images.image_games_chip} height={16} width={16} contentFit={'contain'}/>
            <CustomText style={styles.Description}>{` My ${pointsCriteria}`}</CustomText>
          </View>
        </View>
        <View style={styles.InfoDivider}></View>
        <View style={[styles.infoSection, styles.WinningContainer]}>
          <CustomText style={styles.TitleText}>{'\u20B9'} {convertNumberToCommasKLC(prize)}</CustomText>
          <View style={styles.rowDirection}>
            <CustomImage source={images.image_games_tournament_entry} height={16} width={16} contentFit={'contain'} />
            <CustomText style={styles.Description}>{' My Winnings'}</CustomText>
          </View>
        </View>
      </View>
      {countDownTime ? <View style={styles.TimeContainer}>
        <CustomFastText style={styles.TimeText}>ENDS IN </CustomFastText>
        <CustomFastText style={styles.CountDownTimeText}>{countDownTime}</CustomFastText>
      </View> : null}
      <CustomLinearGradient colors={['#21D9BD', '#44A527']} useAngle={true} angle={45} style={[styles.rowDirection, styles.activeBadge]}>
        <CustomImage source={images['image_is_active']} height={10} width={20} contentFit={'contain'} />
        <CustomText style={styles.TimeText}>LIVE</CustomText>
      </CustomLinearGradient>

      <LeaderboardButton navigation={navigation} {...props}/>
    </CustomView>
  )
}

export default WinnersDefault
