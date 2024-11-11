import { Winner } from '@baazi-games/js-api-services/src/types/api-types.ts'
import { ACTIVE_AVATAR } from '@constants'
import { WinnersListData } from '@services'
import React, { FC, memo, useRef } from 'react'
import { ScrollView, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomFastText, CustomImage, CustomShadowedView, CustomTouchableOpacity, IconAvatar } from '@components'
import { useStores } from '@models'
import { convertNumberToCommasKLC, DATE_FORMAT, Device, formatDate, images } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from '../lobby-winners.styles'
import { getAvatarIcon, getImage, getLbRankImage } from '@assets'

interface ILobbyWinnerCardProps {
  item: WinnersListData
  showBuyInToolTip: (pageY: number, pageX: number, height: number) => void
}

interface IWinnerRankProps {
  rank: number
}

const WinnerRank: FC<IWinnerRankProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const rank = Number(props.rank)

  if ([1, 2, 3].includes(rank)) {
    return <CustomImage source={getLbRankImage(rank)} style={styles.RankImage} resizeMode={'contain'} />
  }

  return (
    <CustomFastText style={styles.Rank}>Rank #{rank}</CustomFastText>
  )
}

const LobbyWinnerCardComponent: FC<ILobbyWinnerCardProps> = (props) => {

  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const { item, showBuyInToolTip } = props

  const dealContainerRef = useRef<Array<TouchableOpacity | null>>([])

  const onWinnerPress = useRef((winner: Winner) => {
    if (Device.isFull) {
      navigation.navigate('DrawerMyCareer', {
        userId: winner.winnerId,
        userName: winner.userName,
        from: 'LobbyWinnerCard'
      })
    } else {
      store.AppBannersStore.showBanner(true)
    }
  }).current

  const onRankPress = useRef((winner: Winner, index: number) => {
    if (winner.dealDone) {
      dealContainerRef.current[index]?.measure((_x: number, _y: number, _width: number, height: number, pageX: number, pageY: number) => {
        showBuyInToolTip(pageY, pageX, height)
      })
    } else {
      onWinnerPress(winner)
    }
  }).current

  return (
    <CustomShadowedView style={styles.CardViewContainer}>
      <View style={styles.TourneyDetailContainer}>
        <CustomFastText style={styles.TourneyName} ellipsizeMode={'tail'} numberOfLines={1}>{item.tournamentName}</CustomFastText>
        <CustomFastText style={styles.TourneyDate}>{formatDate(item.date, DATE_FORMAT.Do_MMM)}</CustomFastText>
      </View>
      <View style={styles.MiddleCard}>
        <View style={styles.TourneyAmountContainer}>
          <CustomImage style={styles.TotalPrize} source={getImage('tournament_icon_default')} />
          <CustomFastText style={styles.TourneyAmount}>{'\u20B9'}{convertNumberToCommasKLC(item.prize, true, false)}</CustomFastText>
        </View>
        <ScrollView
          horizontal={true}
          style={styles.InnerCardContainer}
          contentContainerStyle={styles.InnerCardContentContainer}
          showsHorizontalScrollIndicator={false}
        >
          {item.winners.map((winner: Winner, i: number) => (
            <CustomTouchableOpacity key={`${winner.rank}-${winner.userName}`} style={styles.InnerCard} onPress={() => onWinnerPress(winner)}>
              <CustomTouchableOpacity
                ref={(ref) => { dealContainerRef.current[i] = ref }}
                style={styles.RankContainer}
                onPress={() => onRankPress(winner, i)}
              >
                <WinnerRank rank={winner.rank} />
                {winner.dealDone && <CustomImage source={images.image_deal_icon} style={styles.DealIcon} resizeMode={'contain'} />}
              </CustomTouchableOpacity>
              <View style={styles.PH}>
                <CustomFastText style={styles.UserName} numberOfLines={1} ellipsizeMode={'tail'}>
                  {winner.userName}
                </CustomFastText>
                <View>
                  <IconAvatar icon={getAvatarIcon(winner.image)} activeAvatar={winner.activeAvatar as ACTIVE_AVATAR} avatarExternalImage={winner.avatarExternalImage} style={styles.Avatar} />
                </View>
              </View>

              <View style={styles.InnerCardBottom}>
                <CustomFastText style={styles.WinningAmount}>
                  Won
                  <CustomFastText style={[styles.WinningAmount, styles.WinningAmountPrize]}>
                    {` ${'\u20B9'}${convertNumberToCommasKLC(winner.amount, true, false)}`}
                  </CustomFastText>
                </CustomFastText>
              </View>
            </CustomTouchableOpacity>
          )
          )}
        </ScrollView>
      </View>
    </CustomShadowedView>
  )
}

export const LobbyWinnerCard = memo(LobbyWinnerCardComponent)
