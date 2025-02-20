import { ACTIVE_AVATAR } from '@constants'
import { useNavigation } from '@react-navigation/native'
import { convertNumberToCommasKLC } from '@utils'
import { CustomFastText, CustomImage, CustomImageBackground, CustomPressable, CustomView, Icon, IconAvatar } from '@components'
import { translate } from '@translate'
import React from 'react'
import { styles } from './final-table-item.styles'
import { getAvatarIcon } from '@assets'
import { finalTableConfig } from '../../../winners/Config/winners-config'

export interface FinalTableItemProps {
  fullName: string
  username: string
  userId: string
  amount: number
  rank: number
  dealDone: boolean
  image: number
  activeAvatar: ACTIVE_AVATAR
  avatarExternalImage: string
}

export const FinalTableItem: React.FC<FinalTableItemProps> = (props) => {
  const { fullName, dealDone, image, amount, rank, username, userId, avatarExternalImage } = props
  const navigation = useNavigation()

  const {
    FinalTableScreen: {
      card,
      card: { arrowIcon, amountContainer, badges, rings }
    }
  } = finalTableConfig

  const onPressTableItem = (): void => {
    navigation.navigate('DrawerMyCareer', {
      activeTab: 3,
      userId,
      userName: fullName,
      from: 'WinnersFinalTable'
    })
  }

  const getRing = (r: number): string | null => {
    switch (r) {
      case 1:
        return rings.first
      case 2:
        return rings.second
      case 3:
        return rings.third
      default:
        return null
    }
  }

  const getMedal = (r: number): string | null => {
    switch (r) {
      case 1:
        return badges.first
      case 2:
        return badges.second
      case 3:
        return badges.third
      default:
        return null
    }
  }

  const shouldUseExternalAvatar = (): boolean =>
    !!avatarExternalImage && avatarExternalImage !== 'undefined' && avatarExternalImage !== 'null'

  return (
    <CustomPressable onPress={onPressTableItem} style={[styles.Container, { backgroundColor: card.containerBackgroundColor, borderColor: card.containerBorderColor}]}>
      <CustomImageBackground source={{ uri: getRing(rank) || '' }} style={styles.ImageContainerBorder}>
        <CustomView style={styles.ImageContainer}>
          {shouldUseExternalAvatar()
            ? (
              <CustomImage source={{ uri: avatarExternalImage }} style={styles.Image} />
            )
            : (
              <IconAvatar icon={getAvatarIcon(image)} activeAvatar={ACTIVE_AVATAR.INTERNAL} style={styles.Image} />
            )}
        </CustomView>
      </CustomImageBackground>
      <CustomView style={styles.UsernameContainer}>
        <CustomView style={styles.PlayerNameContainer}>
          <CustomFastText numberOfLines={2} style={[styles.PlayerName, { color: card.titleTextColor }]}>
            {fullName}
          </CustomFastText>
          <Icon name={arrowIcon.icon} size={11} color={arrowIcon.iconColor} />
        </CustomView>
        <CustomView style={styles.UserNamePrizeContainer}>
          <CustomFastText style={[styles.Username, { color: card.subTtitleTextColor }]}>{username}</CustomFastText>
          <CustomView style={styles.PrizeContainer}>
            <CustomImage resizeMode="contain" source={{ uri: amountContainer.cashIamge }} style={styles.Cash} />
            <CustomFastText style={[styles.Prize, { color: amountContainer.textColor }]}>
              {`${translate('common.rupee')}${convertNumberToCommasKLC(amount, true, false)}`}
            </CustomFastText>
          </CustomView>
        </CustomView>
      </CustomView>
      {dealDone && (
        <CustomView style={styles.DealIconContainer}>
          <CustomImage style={styles.DealIcon} resizeMode="cover" source={{ uri: card.dealImage }} />
        </CustomView>
      )}
      <CustomView style={styles.RankBadge}>
        <CustomImage style={styles.Medal} source={{ uri: getMedal(rank) || '' }} />
      </CustomView>
    </CustomPressable>
  )
}
