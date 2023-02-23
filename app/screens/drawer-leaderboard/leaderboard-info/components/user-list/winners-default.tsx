import React from 'react'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { CustomImage, CustomText, CustomTouchableOpacity, GradientText, Icon, IconAvatar } from '@components'
import { ImageBackground, Text, View } from 'react-native'
import backDrop from '../../../assets/leaderboard-info-prize-bg.png'
import WinnerGlow from '../../../assets/leaderboard-winner-glow.svg'
import Podium from '../../../assets/leaderboard-podium.svg'

import Arrow from '../../../assets/gradient-arrow.svg'

import { fonts } from '@theme'
import { images } from '@utils'

import { styles } from './winner-default.styles'
interface WinnersDefaultProps {
  topUsers: any
  isPodium: boolean
  showEmptyComponentInList: boolean
  leaderboardTypeDetails: any
  onUserPress: (data: any) => void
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
  const { topUsers, isPodium, showEmptyComponentInList, leaderboardTypeDetails, onUserPress } = props
  const points = leaderboardTypeDetails.pointCriteria !== 'COINS' ? 'POINTS' : 'COINS'
  return (
    <ImageBackground source={backDrop} style={styles.Container}>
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
          marginTop={70}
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
          marginTop={120}
        />
      </View>

      <View style={styles.buttonsContainer}>
        <CustomTouchableOpacity style={styles.PreviousIconContainer}>
          <Arrow />
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.NextIconContainer}>
          <Arrow />
        </CustomTouchableOpacity>
      </View>

      <View style={styles.TimeContainer}>
        <Text style={styles.TimeText}>ENDS IN </Text>
        <Text style={[styles.TimeText, { fontFamily: fonts.bold }]}>9m</Text>
      </View>
    </ImageBackground>
  )
}
