import { getAvatarIcon, getAvatarImage, getImage, ImageType } from '@assets'
import { CustomFastText, CustomImage, CustomView } from '@components'
import { ACTIVE_AVATAR } from '@constants'
import { useTheme } from '@theme'
import React, { useMemo } from 'react'
import { ImageBackground, View } from 'react-native'
import { makeStyles } from './list-item.styles'

const calculateItemData = (rank) => {
  let cardBg: ImageType = 'image_nps_lb_first_card'
  let rankIcon: ImageType = 'nps_badge_1'
  if (rank === 1) {
    cardBg = 'image_nps_lb_first_card'
    rankIcon = 'nps_badge_1'
  } else if (rank === 2) {
    cardBg = 'image_nps_lb_second_card'
    rankIcon = 'nps_badge_2'
  } else if (rank === 3) {
    cardBg = 'image_nps_lb_third_card'
    rankIcon = 'nps_badge_3'
  } else {
    cardBg = 'image_nps_lb_other_card'
  }
  return { cardBg, rankIcon }
}
interface IListItem {
  rank: number
  username: string
  location: string
  points: number
  img: number
  activeAvatar?: string
  avatarExternalImage?: string
  finalTable: boolean
}

const ListItem: React.FC<IListItem> = (props: IListItem) => {
  const { rank, username, location, points, img, activeAvatar, avatarExternalImage, finalTable } = props
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { cardBg, rankIcon } = useMemo(() => calculateItemData(rank), [rank])
  const userImage = getAvatarIcon(img)
  const userActiveAvatar = activeAvatar
  const userAvatarExternalImage = avatarExternalImage
  const userIconSource =
    userActiveAvatar === ACTIVE_AVATAR.EXTERNAL && userAvatarExternalImage && userAvatarExternalImage.length > 0
      ? { uri: userAvatarExternalImage }
      : getAvatarImage(userImage)

  return (
    <ImageBackground resizeMode={'contain'} style={styles.CardContainer} source={getImage(cardBg)}>
      <CustomView style={styles.UserInnerContainer}>
        <CustomView style={styles.RankBox}>
          <CustomFastText style={styles.TextParagraph}>{rank > 3 ? rank : ' '}</CustomFastText>
        </CustomView>

        <CustomView style={styles.AvatarImgBox}>
          <CustomImage source={userIconSource} style={styles.AvatarImg} />
        </CustomView>

        <View style={styles.SecondItemRowContent}>
          <CustomFastText style={styles.TextPrimary} numberOfLines={1} ellipsizeMode={'tail'}>
            {username || '-'}
          </CustomFastText>
          {location && (
            <CustomFastText style={styles.StatePrimary} numberOfLines={1} ellipsizeMode={'tail'}>
              {location}
            </CustomFastText>
          )}
        </View>
        {finalTable && <CustomImage source={getImage('image_nps_lb_qualifier')} style={styles.QualifierStyle} />}
        <CustomFastText style={styles.TextPrimaryBlack}>{points}</CustomFastText>
        {rank <= 3 && <CustomImage source={getImage(rankIcon)} style={styles.RankIconStyle} />}
      </CustomView>
    </ImageBackground>
  )
}

export default ListItem
