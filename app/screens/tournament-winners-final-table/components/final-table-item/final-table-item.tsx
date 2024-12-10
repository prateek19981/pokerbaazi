import { ACTIVE_AVATAR } from '@constants'
import { useNavigation } from '@react-navigation/native'
import { convertNumberToCommasKLC } from '@utils'
import { CustomFastText, CustomImage, CustomPressable, CustomView, Icon, IconAvatar } from '@components'
import { colors } from '@theme'
import { translate } from '@translate'
import React, {JSX} from 'react'
import { styles } from './final-table-item.styles'
import { images } from '@utils'
import { getAvatarIcon, SVGS } from '@assets'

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

const renderTournamentRankBadge = (rank: number): JSX.Element | null => {
  if (rank > 3 || rank < 1) return null
  return (
    <CustomView style={styles.RankBadge}>
      {rank === 1 ? <SVGS.FirstRank /> : rank === 2 ? <SVGS.SecondRank /> : <SVGS.ThirdRank />}
    </CustomView>
  )
}

export const FinalTableItem = (props: FinalTableItemProps): JSX.Element => {
  const { fullName, dealDone, image, amount, rank, username, userId, avatarExternalImage } = props
  const navigation = useNavigation()

  const onPressTableItem = (): void => {
    navigation.navigate('DrawerMyCareer', { activeTab: 3, userId: userId, userName: fullName, from: 'TournamentWinnersFinalTable' })
  }

  return (
    <CustomPressable onPress={onPressTableItem} style={styles.Container}>
      <CustomView style={styles.ImageContainer}>
        {avatarExternalImage
          ? (
            <CustomImage source={{ uri: avatarExternalImage }} style={styles.Image} />
          )
          : (
            <IconAvatar icon={getAvatarIcon(image)} activeAvatar={ACTIVE_AVATAR.INTERNAL} style={styles.Image} />
          )}
      </CustomView>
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
            <CustomImage source={images.image_games_tournament_entry} style={styles.Cash} />
            <CustomFastText
              style={styles.Prize}
            >{`${translate('common.rupee')}${convertNumberToCommasKLC(amount, true, false)}`}</CustomFastText>
          </CustomView>
        </CustomView>
      </CustomView>
      {dealDone
        ? (
          <CustomView style={styles.DealIconContainer}>
            <CustomImage style={styles.DealIcon} resizeMode={'cover'} source={images.image_deal} />
          </CustomView>
        )
        : (
          <></>
        )}
      {renderTournamentRankBadge(rank)}
    </CustomPressable>
  )
}
