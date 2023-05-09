import React, { useEffect, useRef } from 'react'
import { checkIsAfter, convertNumberToCommasKLC, getCountDownTime, getDateInUTC, getFormattedDate } from '@baazi-games/js-common-utils'
import { CustomImage, CustomLottieView, CustomText, CustomTouchableOpacity, GradientText, Icon, IconAvatar } from '@components'
import { AppState, AppStateStatus, ImageBackground, Text, View, ViewStyle } from 'react-native'
import Podium from '../../../assets/leaderboard-podium.svg'

import SilverRank from '../../../assets/lottie/silver-medal.json'
import BronzeRank from '../../../assets/lottie/bronze-medal.json'
import GoldRank from '../../../assets/lottie/gold-medal.json'

import { DATE_FORMAT, getAvatarIcon, images } from '@utils'

import { styles } from './winner-default.styles'
import { STAKES_IMAGE_BACKGROUND } from '@constants'

const getCountDown = (startTime, endTime, endDate) => {
  const _endDate = endDate || Date.now() + (startTime > endTime ? 86400000 : 0)
  return getCountDownTime(`${getFormattedDate(_endDate, DATE_FORMAT.YYYY_MM_DD)} ${endTime}`)
}

interface WinnersDefaultProps {
  topUsers: any
  isPodium: boolean
  showEmptyComponentInList: boolean
  leaderboardTypeDetails: any
  onUserPress: (data: any) => void
  stakesGroup: string
  renderInfoIcon?: () => void
  gameType: string
}

const AvatarInfo = ({ avatar, points, winning, size, marginTop, lottie, lottieSize, onPress }) => {
  const marginStyle = { marginBottom: -marginTop }
  const avatarImage = { height: size, width: size, marginBottom: 15 }
  const lottieStyle = { height: size + (lottieSize || 90), width: size + (lottieSize || 90), position: 'absolute' } as ViewStyle
  const userImage = getAvatarIcon(avatar?.img)
  const lottieRef = useRef(null)

  function handleAppStateChange(nextAppState: AppStateStatus) {
    if (nextAppState === 'active') {
      lottieRef.current?.play()
    }
  }

  useEffect(() => {
    const subscription = AppState.addEventListener('change', handleAppStateChange)
    return () => {
      subscription.remove()
    }
  }, [])

  const lottieRef = useRef(null)

  function handleAppStateChange(nextAppState: AppStateStatus) {
    if (nextAppState === 'active') {
      lottieRef.current?.play()
    }
  }

  useEffect(() => {
    const subscription = AppState.addEventListener('change', handleAppStateChange)
    return () => {
      subscription.remove()
    }
  }, [])

  return (
    <CustomTouchableOpacity activeOpacity={0.8} style={[styles.Avatar, marginStyle]} onPress={() => onPress(avatar)}>
      {winning ? <View style={styles.AvatarInner}>
      <View style={styles.AvatarContainer}>
        <CustomLottieView ref={lottieRef} style={lottieStyle} source={lottie} autoPlay loop progress={1}/>
        <CustomLottieView ref={lottieRef} style={lottieStyle} source={lottie} autoPlay loop progress={1}/>
        <CustomImage source={images[userImage]} style={avatarImage} />
      </View>
      <CustomText style={styles.Nametext}>{avatar?.username.toUpperCase()}</CustomText>
      <CustomText style={styles.PointsText}>{points}</CustomText>
      <GradientText style={styles.PrizeText}>
        {'\u20B9'} {winning}
      </GradientText>
      </View> : null }
    </CustomTouchableOpacity>
  )
}

export const WinnersDefault = (props: WinnersDefaultProps) => {
  const { topUsers, isPodium, leaderboardTypeDetails, onUserPress, stakesGroup, renderInfoIcon, gameType } = props
  const { isActive, endDate, startTime, endTime } = leaderboardTypeDetails
  const points = leaderboardTypeDetails.pointCriteria !== 'coins' ? 'POINTS ' : 'COINS '

  const countDownTime = getCountDown(startTime, endTime, gameType === 'tournament' ? endDate : null)
  const currentDate = getDateInUTC(new Date(), true)
  const end = getDateInUTC(new Date(`${endDate} ${endTime}`), true)
  const isAfterEndDate = checkIsAfter(currentDate, end)

  return (
    <ImageBackground source={images[STAKES_IMAGE_BACKGROUND[stakesGroup].winnerBackground]} style={styles.Container}>

      {renderInfoIcon && <View style={styles.InfoIconContainer}>{renderInfoIcon()}</View>}

      <View style={styles.AvatarInfo}>
          <CustomImage source={ images['image_sun_rays']} height={200} width={200} style={styles.GlowContainer}/>
          <AvatarInfo
            avatar={topUsers?.rank2}
            points={points + convertNumberToCommasKLC(topUsers?.rank2?.points, true, false) ?? '-'}
            winning={isPodium ? topUsers?.rank2?.prize : convertNumberToCommasKLC(topUsers?.rank2?.prize.split(' ')[0], true, false)}
            size={40}
            marginTop={60}
            lottie={SilverRank}
            onPress={onUserPress}
          />

        <AvatarInfo
          avatar={topUsers?.rank1}
          points={points + convertNumberToCommasKLC(topUsers?.rank1?.points, true, false) ?? '-'}
          winning={isPodium ? topUsers?.rank1?.prize : convertNumberToCommasKLC(topUsers?.rank1?.prize.split(' ')[0], true, false)}
          size={60}
          lottieSize={100}
          marginTop={0}
          lottie={GoldRank}
          onPress={onUserPress}
        />
        <AvatarInfo
          avatar={topUsers?.rank3}
          points={points + convertNumberToCommasKLC(topUsers?.rank3?.points, true, false) ?? '-'}
          winning={isPodium ? topUsers?.rank3?.prize : convertNumberToCommasKLC(topUsers?.rank3?.prize.split(' ')[0], true, false)}
          size={40}
          marginTop={80}
          lottie={BronzeRank}
          onPress={onUserPress}
        />
      </View>

      <View style={styles.Podium}>
        <Podium />
      </View>

      {countDownTime && isActive && !isAfterEndDate && gameType !== 'tournament' ? <View style={styles.TimeContainer}>
      {countDownTime && isActive && !isAfterEndDate && gameType !== 'tournament' ? <View style={styles.TimeContainer}>
        <Text style={styles.TimeText}>ENDS IN </Text>
        <Text style={styles.CountDownTimeText}>{countDownTime}</Text>
      </View> : null
      }
    </ImageBackground>
  )
}
