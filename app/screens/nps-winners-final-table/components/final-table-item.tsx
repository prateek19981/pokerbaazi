
import React from 'react'
import { ACTIVE_AVATAR } from '@constants'
import { useNavigation } from '@react-navigation/native'
import { convertNumberToCommasKLC, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { CustomFastText, CustomImage, CustomImageBackground, CustomImageSource, CustomPressable, CustomView, Icon, IconAvatar } from '@components'
import { colors } from '@theme'
import { translate } from '@translate'
import { styles } from './final-table-item.styles'
import { images } from '@utils'
import { getAvatarIcon, getImage } from '@assets'
import { useStores } from '@models'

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
  tournamentId: number
  tournamentName: string
}

const getMedal = (rank: number): CustomImageSource|null => {
  switch (rank) {
    case 1:
      return getImage('nps_gold_medal')
    case 2:
      return getImage('nps_silver_medal')
    case 3:
      return getImage('nps_bronze_medal')
    default:
      return null
  }
}

const getRing = (rank: number): CustomImageSource|null => {
  switch (rank) {
    case 1:
      return getImage('gold_ring')
    case 2:
      return getImage('silver_ring')
    case 3:
      return getImage('bronze_ring')
    default:
      return null
  }
}

export const FinalTableItem = (props: FinalTableItemProps) => {
  const store = useStores()
  const { fullName, dealDone, image, amount, rank, username, activeAvatar, userId, avatarExternalImage, tournamentId, tournamentName } = props
  const navigation = useNavigation()

  const onPressTableItem = () => {
    navigation.navigate('DrawerMyCareer', { activeTab: 3, userId: userId, userName: fullName, from: 'NPSWinnersFinalTable' })

    trackEventCleverTap(TRACK_EVENTS.NPS_WINNER_USER_CLICKED, store.AuthStore, {
      userId: userId,
      userName: username,
      rank: rank,
      win_amount: amount,
      tournamentName,
      tournamentId,
      action: 'winner_clicked'
    })
  }

  return (
    <CustomPressable onPress={onPressTableItem} style={styles.Container}>
      <CustomImageBackground source={getRing(rank)} style={styles.ImageContainerBorder}
      >
        <CustomView style={styles.ImageContainer}>
          {
            activeAvatar === ACTIVE_AVATAR.EXTERNAL
              ? <CustomImage source={{ uri: avatarExternalImage }} style={styles.Image} />
              : <IconAvatar icon={getAvatarIcon(image)} activeAvatar={ACTIVE_AVATAR.INTERNAL} style={styles.Image} />
          }
        </CustomView>
      </CustomImageBackground>
      <CustomView style={styles.UsernameContainer}>
        <CustomView style={styles.PlayerNameContainer}>
          <CustomFastText numberOfLines={2} style={styles.PlayerName}>
            {fullName}
          </CustomFastText>
          <Icon name={'more-arrow'} size={11} color={colors.palette.greyBDB} />
        </CustomView>
        <CustomView style={styles.UserNamePrizeContainer}>
          <CustomFastText style={styles.Username}>{username}</CustomFastText>
          <CustomView style={styles.PrizeContainer}>
            <CustomImage resizeMode={'contain'} source={images.image_wpt_cash_icon} style={styles.Cash} />
            <CustomFastText
              style={styles.Prize}
            >{`${translate('common.rupee')}${convertNumberToCommasKLC(amount, true, false)}`}</CustomFastText>
          </CustomView>
        </CustomView>
      </CustomView>
      {dealDone
        ? (
          <CustomView style={styles.DealIconContainer}>
            <CustomImage style={styles.DealIcon} resizeMode={'cover'} source={getImage('nps_deal')} />
          </CustomView>
        )
        : (
          <></>
        )}
      <CustomView style={styles.RankBadge}>
        <CustomImage style={styles.Medal} source={getMedal(rank)}/>
      </CustomView>
    </CustomPressable>
  )
}
