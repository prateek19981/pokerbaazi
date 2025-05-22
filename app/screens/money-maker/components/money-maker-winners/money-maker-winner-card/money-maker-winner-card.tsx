import React, { useCallback } from 'react'

import { styles } from './money-maker-winner-card.styles'

import { CustomImage, CustomText, CustomTouchable, CustomView, Icon, IconAvatar } from '@components'

interface WinnerCardProps {
  avatarId
  userId
  username: string
  state: string
  years: string[]
  width
  activeAvatar
  avatarExternalImage
}

import { getAvatarIcon, getImage } from '@assets'
import { colors } from '@theme'
import { useNavigation } from '@react-navigation/core'
import { useStores } from '@models'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

const WinnerCard: React.FC<WinnerCardProps> = ({
  avatarId,
  username,
  userId,
  state,
  years,
  width,
  activeAvatar,
  avatarExternalImage
}) => {

  const navigation = useNavigation()
  const store = useStores()

  const onPressNavigate = (screen: string, userId: number) => {
    trackEventCleverTap(TRACK_EVENTS.MONEYMAKER_PLAYER_CABINET_CLICKED, store.AuthStore, { username: username, user_id: userId } )
    screen && navigation.navigate(screen, { userId })
  }

  const onCardPress = useCallback(() => {
    trackEventCleverTap(TRACK_EVENTS.MONEYMAKER_PLAYER_CARD_CLICKED, store.AuthStore, { username: username, user_id: userId } )
    navigation.navigate('DrawerMyCareer', { userId: userId, userName: username, from: 'MoneyMakerWinnerCard' })
  }, [userId, username])

  return (
    <CustomView style={[styles.card, { width }]}>
      <CustomTouchable style={styles.clickableCard} onPress={onCardPress}>
        <CustomView style={[styles.ctaCard, { width }]}>
          <IconAvatar
            style={styles.avatar}
            icon={getAvatarIcon(avatarId)}
            activeAvatar={activeAvatar}
            avatarExternalImage={avatarExternalImage}
          />
          <CustomText style={styles.username} numberOfLines={1}>{username}</CustomText>
          <CustomText style={styles.state} numberOfLines={1}>{state}</CustomText>
          <CustomImage source={getImage('image_separator')} style={styles.Seperator} />
          <CustomText style={styles.years}>{years.join(', ')}</CustomText>
        </CustomView>
      </CustomTouchable>

      <CustomTouchable style={styles.cta} onPress={() => onPressNavigate('TrophyAndCabinet', userId)} >
        <CustomText style={styles.ctaText}>Visit Cabinet</CustomText>
        <Icon name={'more-arrow'} size={10} color={colors.palette.white} />
      </CustomTouchable>
    </CustomView>
  )
}

export default WinnerCard
