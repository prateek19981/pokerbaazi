import React, { ReactElement, useEffect, useRef } from 'react'
import { AppState, AppStateStatus, ImageBackground, View, ViewStyle } from 'react-native'

import { checkIsAfter, convertNumberToCommasKLC, getCountDownTime, getDateInUTC, getFormattedDate, DATE_FORMAT, images, isNumber } from '@utils'
import { CustomFastText, CustomImage, CustomLottieView, CustomText, CustomTouchableOpacity, CustomView, GradientText } from '@components'
import { ACTIVE_AVATAR, STAKES_IMAGE_BACKGROUND } from '@constants'
import { getAvatarIcon, getAvatarImage, Lotties } from '@assets'

import Podium from '../../../assets/leaderboard-podium.svg'

import { styles } from './winner-default.styles'

const getCountDown = (startTime: number, endTime: number, endDate: number) => {
  const _endDate = endDate || Date.now() + (startTime > endTime ? 86400000 : 0)
  return getCountDownTime(`${getFormattedDate(_endDate, DATE_FORMAT.YYYY_MM_DD)} ${endTime}`)
}

interface WinnersDefaultProps {
  topUsers: ObjectType
  isPodium: boolean
  showEmptyComponentInList: boolean
  leaderboardTypeDetails: any
  onUserPress: (data: any) => void
  stakesGroup: string
  renderInfoIcon?: () => ReactElement
  gameType: string
}

const AvatarInfo = ({ avatar, points, winning, isPodium, size, marginTop, lottie, lottieSize = 90, onPress }) => {
  const lottieRef = useRef(null)

  const marginStyle = { marginBottom: -marginTop }
  const avatarImage = { height: size, width: size, marginBottom: 15, borderRadius: size / 2, overflow: 'hidden' } as ViewStyle
  const lottieStyle = { height: size + lottieSize, width: size + lottieSize, position: 'absolute' } as ViewStyle
  console.log(avatar?.img)
  const userImage = getAvatarIcon(avatar?.img)
  const userActiveAvatar = avatar?.activeAvatar
  const userAvatarExternalImage = avatar?.avatarExternalImage
  const userIconSource = (userActiveAvatar === ACTIVE_AVATAR.EXTERNAL && userAvatarExternalImage && userAvatarExternalImage.length > 0) ? { uri: userAvatarExternalImage } : getAvatarImage(userImage)

  const isPrizeNumber = isNumber(winning)
  const prizeText = isPodium ? winning : `${convertNumberToCommasKLC(winning?.split(' ')[0], true, false)}`

  const handleAppStateChange = (nextAppState: AppStateStatus) => {
    if (nextAppState === 'active') {
      lottieRef.current?.play()
    }
  }

  useEffect(() => {
    const subscription = AppState.addEventListener('change', handleAppStateChange)
    return () => subscription.remove()
  }, [])

  return (
    <CustomTouchableOpacity activeOpacity={0.8} style={[styles.Avatar, marginStyle]} onPress={() => onPress(avatar)}>
      {
        winning ? (
          <View style={styles.AvatarInner}>
            <View style={styles.AvatarContainer}>
              <CustomLottieView ref={lottieRef} style={lottieStyle} source={lottie} autoPlay loop progress={1}/>
              <CustomView style={avatarImage}>
                <CustomImage source={userIconSource} style={styles.AvatarImg} />
              </CustomView>
            </View>
            <CustomText style={styles.NameText}>{avatar?.username?.toUpperCase()}</CustomText>
            <CustomText style={styles.PointsText}>{points}</CustomText>
            <GradientText style={styles.PrizeText}>
              {isPrizeNumber ? '\u20B9 ' : ''}{prizeText}
            </GradientText>
          </View>
        ) : null
      }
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
          isPodium={isPodium}
          winning={topUsers?.rank2?.prize}
          size={40}
          marginTop={60}
          lottie={Lotties.LeaderboardSilverMedal}
          onPress={onUserPress}
        />

        <AvatarInfo
          avatar={topUsers?.rank1}
          points={points + convertNumberToCommasKLC(topUsers?.rank1?.points, true, false) ?? '-'}
          winning={topUsers?.rank1?.prize}
          isPodium={isPodium}
          size={45} // relatively scaled size (44.44), as to lottie size.
          lottieSize={100}
          marginTop={0}
          lottie={Lotties.LeaderboardGoldMedal}
          onPress={onUserPress}
        />

        <AvatarInfo
          avatar={topUsers?.rank3}
          points={points + convertNumberToCommasKLC(topUsers?.rank3?.points, true, false) ?? '-'}
          winning={topUsers?.rank3?.prize}
          isPodium={isPodium}
          size={40}
          marginTop={80}
          lottie={Lotties.LeaderboardBronzeMedal}
          onPress={onUserPress}
        />
      </View>

      <View style={styles.Podium}>
        <Podium />
      </View>

      {countDownTime && isActive && !isAfterEndDate && gameType !== 'tournament' ? <View style={styles.TimeContainer}>
        <CustomFastText style={styles.TimeText}>ENDS IN </CustomFastText>
        <CustomFastText style={styles.CountDownTimeText}>{countDownTime}</CustomFastText>
      </View> : null
      }
    </ImageBackground>
  )
}
