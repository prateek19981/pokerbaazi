import React, { useCallback } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { CustomImageBackground, CustomFastText, CustomView, CustomImage, IconAvatar, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'
import { images, convertNumberToCommasKLC } from '@utils'

import { styles } from './money-maker-winner-tile.styles'
import { getAvatarIcon } from '@assets'
import { ACTIVE_AVATAR } from '@constants'

interface MoneyMakerWinnerTileProps {
  prizeAmount: string
  winnerName: string
  rank: number
  avatarId: number
  activeAvatar: ACTIVE_AVATAR
  avatarExternalImage: string
  winnerId: number
}

export const MoneyMakerWinnerTile: React.FC<MoneyMakerWinnerTileProps> = observer((props) => {
  const { prizeAmount = 0, winnerName, rank, avatarId, activeAvatar, avatarExternalImage, winnerId } = props
  const store = useStores()
  const navigation = useNavigation()

  const onPress = useCallback(() => {
    navigation.navigate('DrawerMyCareer', { userId: winnerId, userName: winnerName, from: 'MoneyMakerWinnerTile' })
  }, [winnerId, winnerName])

  switch (rank.toString()) {
    case '1':
      return (
        <CustomTouchableOpacity onPress={onPress} style={styles.GoldenContainer}>
          <CustomImage style={styles.GoldenMedal} source={images.medal_rank_1} />
          <CustomImageBackground style={styles.GoldenAvatarRing} source={images.money_maker_gold_ring}>
            <CustomView style={styles.GoldenAvatarContainer}>
              <IconAvatar style={styles.GoldenAvatarImage} icon={getAvatarIcon(avatarId)} activeAvatar={activeAvatar} avatarExternalImage={avatarExternalImage} />
            </CustomView>
          </CustomImageBackground>
          <CustomImageBackground style={styles.GoldenNameContainer} source={images.gold_label}>
            <CustomFastText style={styles.GoldenWinnerName} numberOfLines={1}>
              {winnerName}
            </CustomFastText>
          </CustomImageBackground>

          <CustomView style={styles.GoldenPrizeContainer}>
            <CustomFastText style={styles.GoldenPrizeAmount}>{`₹${convertNumberToCommasKLC(prizeAmount, true, false, false, true)}`}</CustomFastText>
          </CustomView>
        </CustomTouchableOpacity>
      )
    case '2':
      return (
        <CustomTouchableOpacity onPress={onPress} style={styles.SilverContainer}>
          <CustomImage style={styles.SilverMedal} source={images.medal_rank_2} />
          <CustomImageBackground style={styles.SmallAvatarRings} source={images.money_maker_silver_ring}>
            <CustomView style={styles.SmallAvatarContainer}>
              <IconAvatar style={styles.SmallAvatarImage} icon={getAvatarIcon(avatarId)} activeAvatar={activeAvatar} avatarExternalImage={avatarExternalImage} />
            </CustomView>
          </CustomImageBackground>
          <CustomImageBackground style={styles.SmallNameContainer} source={images.silver_label}>
            <CustomFastText style={styles.SilverWinnerName} numberOfLines={1}>
              {winnerName}
            </CustomFastText>
          </CustomImageBackground>

          <CustomView style={styles.SilverPrizeContainer}>
            <CustomFastText style={styles.SmallPrizeAmount}>{`₹${convertNumberToCommasKLC(prizeAmount, true, false, false, true)}`}</CustomFastText>
          </CustomView>
        </CustomTouchableOpacity>
      )
    case '3':
      return (
        <CustomTouchableOpacity onPress={onPress} style={styles.BronzeContainer}>
          <CustomImage style={styles.BronzeMedal} source={images.medal_rank_3} />
          <CustomImageBackground style={styles.SmallAvatarRings} source={images.money_maker_bronze_ring}>
            <CustomView style={styles.SmallAvatarContainer}>
              <IconAvatar style={styles.SmallAvatarImage} icon={getAvatarIcon(avatarId)} activeAvatar={activeAvatar} avatarExternalImage={avatarExternalImage} />
            </CustomView>
          </CustomImageBackground>
          <CustomImageBackground style={styles.SmallNameContainer} source={images.bronze_label}>
            <CustomFastText style={styles.BronzeWinnerName} numberOfLines={1}>
              {winnerName}
            </CustomFastText>
          </CustomImageBackground>

          <CustomView style={styles.BronzePrizeContainer}>
            <CustomFastText style={styles.SmallPrizeAmount}>{`₹${convertNumberToCommasKLC(prizeAmount, true, false, false, true)}`}</CustomFastText>
          </CustomView>
        </CustomTouchableOpacity>
      )
    default:
      return null
  }
})
