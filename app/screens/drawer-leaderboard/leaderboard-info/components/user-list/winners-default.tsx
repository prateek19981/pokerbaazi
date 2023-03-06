import React from 'react'
import { convertNumberToCommasKLC, getCountDownTime, getFormattedDate } from '@baazi-games/js-common-utils'
import { CustomImage, CustomText, CustomTouchableOpacity, GradientText, Icon, IconAvatar } from '@components'
import { ImageBackground, Text, View } from 'react-native'
import backDrop from '../../../assets/leaderboard-info-prize-bg.png'
import StakeBackground from '../../../assets/winner-info-micro-back.svg'
import WinnerGlow from '../../../assets/leaderboard-winner-glow.svg'
import Podium from '../../../assets/leaderboard-podium.svg'

import Arrow from '../../../assets/gradient-arrow.svg'

import { fonts } from '@theme'
import { images, DATE_FORMAT } from '@utils'

import { styles } from './winner-default.styles'
import { STAKES_IMAGE_BACKGROUND } from '@constants'

const getCountDown = (startTime, endTime) => {
  const endDate = Date.now() + (startTime > endTime ? 86400000 : 0)
  const countDownTime = getCountDownTime(`${getFormattedDate(endDate, DATE_FORMAT.YYYY_MM_DD)} ${endTime}`)
  return countDownTime
}

interface WinnersDefaultProps {
  topUsers: any
  isPodium: boolean
  showEmptyComponentInList: boolean
  leaderboardTypeDetails: any
  onUserPress: (data: any) => void
  stakesGroup: string
}

const AvatarInfo = ({ avatar, points, winning, size, marginTop }) => {
  const marginStyle = { marginBottom: -marginTop }
  const sizeStyle = { height: size, width: size }
  return (
    <View style={[styles.Avatar, marginStyle]}>
      {/* <IconAvatar icon={avatar.image} style={{ height: size, width: size, marginBottom: 20 }} /> */}
      <CustomImage source={images['image_avatar_1']} style={[styles.AvatarImage, sizeStyle]} />
      <CustomText style={styles.Nametext}>{avatar?.username.toUpperCase()}</CustomText>
      <CustomText style={styles.PointsText}>{points}</CustomText>
      <GradientText style={styles.PrizeText}>
        {'\u20B9'} {winning}
      </GradientText>
    </View>
  )
}

export const WinnersDefault = (props: WinnersDefaultProps) => {
  const { topUsers, isPodium, showEmptyComponentInList, leaderboardTypeDetails, onUserPress, stakesGroup } = props

  const { intervals } = leaderboardTypeDetails
  const points = leaderboardTypeDetails.pointCriteria !== 'COINS' ? 'POINTS' : 'COINS'

  const countDownTime = getCountDown(intervals[0]?.startTime, intervals[0]?.endTime)

  return (
    <ImageBackground source={images[STAKES_IMAGE_BACKGROUND[stakesGroup].winnerBackground]} style={styles.Container}>
      <WinnerGlow />
      <View style={styles.Podium}>
        <Podium />
      </View>

      <View style={styles.AvatarInfo}>
        <AvatarInfo
          avatar={topUsers?.rank2}
          points={points + convertNumberToCommasKLC(topUsers?.rank2?.points, true, false) ?? '-'}
          winning={isPodium ? topUsers?.rank2?.prize : convertNumberToCommasKLC(topUsers?.rank2?.prize.split(' ')[0], true, false)}
          size={40}
          marginTop={80}
        />
        <AvatarInfo
          avatar={topUsers?.rank1}
          points={points + convertNumberToCommasKLC(topUsers?.rank1?.points, true, false) ?? '-'}
          winning={isPodium ? topUsers?.rank1?.prize : convertNumberToCommasKLC(topUsers?.rank1?.prize.split(' ')[0], true, false)}
          size={70}
          marginTop={0}
        />
        <AvatarInfo
          avatar={topUsers?.rank3}
          points={points + convertNumberToCommasKLC(topUsers?.rank3?.points, true, false) ?? '-'}
          winning={isPodium ? topUsers?.rank3?.prize : convertNumberToCommasKLC(topUsers?.rank3?.prize.split(' ')[0], true, false)}
          size={40}
          marginTop={100}
        />
      </View>

      <View style={styles.TimeContainer}>
        <Text style={styles.TimeText}>ENDS IN </Text>
        <Text style={[styles.TimeText, { fontFamily: fonts.bold }]}>{countDownTime}</Text>
      </View>
    </ImageBackground>
  )
}
