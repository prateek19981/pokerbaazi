import { getAvatarIcon, getImage } from '@assets'

import {
  CustomImage,
  CustomImageBackground,
  CustomLinearGradient,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  IconAvatar,
  UpDownArrow
} from '@components'
import { useNavigation } from '@react-navigation/native'
import { convertNumberToCommasKLC } from '@services'
import { colors } from '@theme'
import { translate } from '@translate'
import React, { useRef } from 'react'
import { makeStyles } from './poy-player-card.style'

interface PoyPlayerCardProps {
  index: number
  userName: string | undefined
  state: string | undefined
  winning: string | undefined
  rankJump: number | undefined
  avatarImage: number | undefined
  points: number | undefined
  scoreJump: number | undefined
  userId: number | undefined
}

export const PoyPlayerCard = (props: PoyPlayerCardProps) => {
  const styles = makeStyles()
  const backgroundImages = ['image_first_card_bg', 'image_second_card_bg', 'image_third_card_bg', 'image_more_card']
  const { index, userName, state, winning, rankJump, avatarImage, points, scoreJump, userId } = props
  const navigation = useNavigation()

  const onMorePress = (): void => {
    navigation.navigate('PoyLeaderboardInfo')
  }
  const onWinnerPress = useRef((winner: { userId; userName }) => {
    navigation.navigate('DrawerMyCareer', {
      userId: winner.userId,
      userName: winner.userName,
      from: 'LobbyWinnerCard'
    })
  }).current

  if (index < 3)
    return (
      <CustomTouchableOpacity onPress={() => onWinnerPress({ userId, userName })}>
        <CustomImageBackground
          source={getImage(backgroundImages[index])}
          style={[styles.Container, !index && styles.MarginLeft]}
          contentFit={'stretch'}
        >
          <>
            <UpDownArrow jumpValue={rankJump} contentStyle={{ ...styles.ChangeIcon, ...styles.OuterArrow }} />
            <CustomView style={styles.AvatarContainer}>
              <IconAvatar style={styles.Avatar} icon={getAvatarIcon(avatarImage)} showRing={true} />
              <CustomLinearGradient
                colors={[colors.palette.blue040F, colors.palette.blue0E27]}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={styles.PointsContainer}
              >
                <CustomText style={styles.Points}>{points}</CustomText>
                <UpDownArrow jumpValue={scoreJump || 0} contentStyle={styles.ChangeIcon} />
              </CustomLinearGradient>
            </CustomView>
            <CustomView>
              <CustomText style={styles.UserNameText} numberOfLines={1} ellipsizeMode={'tail'}>
                {userName}
              </CustomText>
              <CustomText style={styles.UserNameText} numberOfLines={1} ellipsizeMode={'tail'}>
                {state}
              </CustomText>
            </CustomView>
            <CustomImage source={getImage('image_separator')} style={styles.Seperator} />
            <CustomText style={styles.Prize}>
              {translate('common.rupee')}{convertNumberToCommasKLC(String(winning || '0')?.split(' ')[0], true, false)}
            </CustomText>
          </>
        </CustomImageBackground>
      </CustomTouchableOpacity>
    )
  else
    return (
      <CustomImageBackground
        source={getImage(backgroundImages[index])}
        style={[styles.Container, !index && styles.MarginLeft]}
        contentFit={'stretch'}
      >
        <CustomTouchableOpacity onPress={onMorePress} style={styles.ImageContainer}>
          <CustomImage source={getImage('image_more_card_icon')} style={styles.MoreIcon} />
        </CustomTouchableOpacity>
      </CustomImageBackground>
    )
}
