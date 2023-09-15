import React from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { AnimationType, CustomImage, CustomText, CustomTouchable, Icon } from '@components'
import { GameLobbyUtils, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { GameVariants, LOBBY_ID } from '@constants'
import { makeStyles } from './quick-join.styles'
import { HomeCashGamesItemInterface } from '../../../../components/game-list/cash-games/cash-game-list-item/cash-game-list-item.props'
import { FadeInRight } from 'react-native-reanimated'

interface QuickJoinProps {
  item: HomeCashGamesItemInterface
  buyInModalRef: any
  aofModalRef: any
}

export const QuickJoin: React.FunctionComponent<QuickJoinProps> = props => {
  const { item, aofModalRef, buyInModalRef } = props
  const store = useStores()

  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const onQuickJoin = () => {
    trackEventCleverTap(TRACK_EVENTS.QUICK_JOIN_EVENT, store.AuthStore, {
      list_type: item.listType,
      game_type: GameVariants[item.gameId],
      big_blind: item.bigBlind,
    })
    if (item.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD) {
      aofModalRef.current.show(item)
    } else {
      GameLobbyUtils.handleJoinGame(item, store, navigation, buyInModalRef)
    }
  }

  return (
    <View style={styles.QuickJoinContainer}>
      <CustomTouchable
        onPress={onQuickJoin}
        style={styles.QuickJoinButton}
        animationType={AnimationType.OPACITY}
        useRn={false}
        animated={true}
        entering={FadeInRight.delay(500)}
      >
        <CustomImage source={images.image_filter_fast} style={styles.QuickJoinImage} />
        <CustomText style={styles.QuickJoinText}>Quick Join</CustomText>
        <Icon name={'ios-arrow-forward'} color={colors.palette.whiteFF} size={14} />
      </CustomTouchable>
    </View>
  )
}
