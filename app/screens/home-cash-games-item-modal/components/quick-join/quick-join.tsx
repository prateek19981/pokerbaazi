import React from 'react'
import { View } from 'react-native'
import { FadeInRight } from 'react-native-reanimated'

import { AnimationType, CustomImage, CustomText, CustomTouchable, Icon } from '@components'
import { GameLobbyUtils, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { GameVariants, LOBBY_ID } from '@constants'

import { makeStyles } from './quick-join.styles'
import { COIN_TYPE } from '@services'

interface QuickJoinProps {
  item: CashGameGroupType
}

export const QuickJoin: React.FunctionComponent<QuickJoinProps> = (props) => {
  const { item } = props
  const store = useStores()
  const isAutoJoinEnabled = store.AppStaticConfigStore.cashGameConfig?.ngeListingConfig?.isAutoJoinEnabled

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const onQuickJoin = (): void => {
    trackEventCleverTap(TRACK_EVENTS.QUICK_JOIN_EVENT, store.AuthStore, {
      list_type: item.listType,
      game_type: GameVariants[item.gameId],
      big_blind: item.bigBlind
    })
    if (item.coinType !== COIN_TYPE.PRACTICE && store.AppStateStore.shouldShowRGModal()) {
      store.AppStateStore.showRGModal(false, undefined, item.smallBlind, item.bigBlind, item.gameId)
      return
    }
    if (item.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD) {
      store.BuyinModalStore.setAofModalData(item)
    } else {
      GameLobbyUtils.handleJoinGame(item)
    }
  }

  if (item.onlyBombPot || !isAutoJoinEnabled) {
    return null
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
