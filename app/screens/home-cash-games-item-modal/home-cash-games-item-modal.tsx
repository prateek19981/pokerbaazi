import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ActivityIndicator, Alert, Animated, FlatList, View } from 'react-native'
import { StackActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CashGameTableListItem, CustomAnimatedText, CustomImage, CustomText, CustomTouchableOpacity, ScreenHeader } from '@components'
import { AudioPlayer, convertNumberToCommasKLC, Device, images, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { Icon, useTheme } from '@theme'
import { translate } from '@translate'
import { GameVariants, LOBBY_ID } from '@constants'

import { CashGamesModalProps } from './home-cash-games-item-modal.props'
import { makeStyles } from './home-cash-games-item-modal.styles'
import PlayersIcon from '../../components/common-assets/tournament-players-icon.svg'
import EntryIcon from '../../components/common-assets/tournament-entry-icon.svg'

const arrFiltersOldGame = [
  // { title: 'Heads Up', key: 'headsUp' },
  { title: '🔥 Turbo Tables', key: 'turbo' },
  { title: 'Compulsory Run It Twice', key: 'runItTwice' },
  { title: 'Hide Full', key: 'hideFullTables' }
]

const arrFiltersNewGame = [
]

const ITEM_HEIGHT = 65

const ANIMATION_DURATION = 250

export const HomeCashGamesItemModal: React.FunctionComponent<CashGamesModalProps> = observer(props => {
  const { item, gameType = 1 } = props.route.params
  const { gameId, newGameEngine, isRit, listType } = item || {}
  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const arrFilters = newGameEngine ? arrFiltersNewGame : arrFiltersOldGame

  const itemTables = newGameEngine ? store.HomeCashGamesTables.filteredListNewGame : store.HomeCashGamesTables.filteredList
  const filters = store.HomeCashGamesTables.filterDetails
  const loading = store.HomeCashGamesTables.isLoading
  const openTablesRoomIds = store.PokerTables.openTablesRoomIds

  const [isFetchingData, setFetchingData] = useState(true)

  const buttons = useRef(arrFilters.map(({ key }) => new Animated.Value(filters[key] ? 1 : 0))).current

  const gameTitle = gameId ? GameVariants[gameId].toUpperCase() : ''

  const navigateToTableNavigator = async(item?) => {
    // Go back to HomeCashGames to close model/popup.
    // Otherwise, it's it will display over the game table!
    AudioPlayer.playClickSound()
    if (item) {
      trackCustomEventFirebase(TRACK_EVENTS.CASH_TABLE_SELECTED, store.AuthStore,
        {
          averageStack: item.averageStack,
          bigBlind: item.bigBlind,
          currentPlayersCount: item.currentPlayersCount,
          maxPlayersCount: item.maxPlayersCount,
          miniGameTypeId: item.gameType,
          runItTwice: item.runItTwice,
          straddle: item.straddle,
          isPrivate: item.isPrivate,
          isAnonymous: item.isAnonymous,
          gameType: GameVariants[item.gameType],
          listType,
          screenName: store.NavigationState.currentRouteName || ""
        },
      )
    }
    if (item?.isPrivate) {
      Alert.alert('Private Table', translate(`homeCashGame.thisIsPrivateTable`))
    } else {

      // navigation.goBack()

      const params = {
        id: item.id,
        roomId: item.roomId,
        serverId: item.serverId,
        tourneyId: item.tourneyId,
        gameType: item.gameType,
        lobbyId: LOBBY_ID.RING_GAME,
        serverUrl: item.serverUrl,
        numberOfSeats: item.maxPlayersCount,
        newGameEngine,
        gameId,
        gameTitle,
        isSitOutDummyTable: false,
        isDummy: false,
        startingPlayerChips: 0,
        uniquePlayerId: item.uniquePlayerId,
        zoomConfigId: item.zoomConfigId,
        serverAddress: item.serverAddress,
      }

      if (item.newGameEngine) {
        await store.AuthStore.joinMainLobby()
      }
      navigation.navigate('PokerTableMain', {
        openTableIds: [item && params],
        disableAnimation: true,
      })

      navigation.dispatch(StackActions.popToTop())

    }
  }

  useEffect(() => {
    if (item.newGameEngine) {
      (async () => {
        await store.HomeCashGamesTables.getTableList(item.configId, item.lobbyId)
        setFetchingData(false)
      })()
    }
  }, [])

  useEffect(() => {
    (async () => {
      if (store.isLobbyConnected && !item.newGameEngine) {
        await store.HomeCashGamesTables.getCashGameTableList(item.gameId, gameType, item.coinType, item.bigBlind)
        setFetchingData(false)
      }
    })()
  }, [store.isLobbyConnected])

  useEffect(() => {

    return () => {
      store.HomeCashGamesTables.clearList()
    }
  }, [])

  const getRightComponent = () => (
    <CustomText style={styles.RightComponent}>
      {itemTables.length ? `${itemTables.length} table${itemTables.length > 1 ? 's' : ''}` : ``}
    </CustomText>
  )

  const getTitleComponent = () => (
    <View style={styles.CenterComponent}>
      <CustomText style={styles.CenterComponentText}>{gameTitle}</CustomText>
      {
        (isRit && newGameEngine)
          ? <View style={styles.RITBadge}>
              <CustomImage source={images['rit_icon']} height={10} width={27}/>
            </View>
          : null
      }
    </View>
  )

  const getItemLayout = useCallback((data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }, [ITEM_HEIGHT])

  const renderItem = ({ item }) => {
    const isOpenTable = openTablesRoomIds.includes(item.roomId)

    const onPress = async () => {
      if (store.PokerTables.canJoinTables || isOpenTable) {
        if (Device.isFree) {
          trackEventCleverTap(TRACK_EVENTS.GAME_TABLE_OPEN, store.AuthStore)
        }
        navigateToTableNavigator(item)
      } else {
        Alert.alert(
          translate(`commonMessages.maximumTableOpened`),
          translate(`commonMessages.3TablesAllowed`),
          [
            { text: translate(`commonMessages.gotoMyTables`), onPress: () => { navigateToTableNavigator() } },
            { text: translate(`commonMessages.continue`), onPress: () => { } }
          ]
        )
      }
    }

    return (
      <CashGameTableListItem
        onPress={onPress}
        isOpenTable={isOpenTable}
        isTurbo={item?.isTurbo}
        maxPlayersCount={item.maxPlayersCount}
        averageStackValue={item.averageStack}
        runItTwice={newGameEngine ? isRit : item.runItTwice}
        isAnonymous={item.isAnonymous}
        minBuyIn={item?.minBuyIn}
        currentPlayersCount={item.currentPlayersCount}
      />
    )
  }

  const ListEmptyComponent = () => (
    <View style={styles.EmptyList}>
      <CustomText style={styles.TextCaption}>
        All tables for your selected stakes are occupied, but should be available soon. How about a few hands at other stakes?
      </CustomText>
    </View>
  )

  const ListHeaderComponent = () => (
    <View style={styles.FlatListContainer} />
  )

  const ListFooterComponent = () => (
    <View style={styles.FooterContainer} />
  )

  const TableListing = () => {
    if (!loading && !isFetchingData) {
      return (
        <FlatList
          contentContainerStyle={[styles.FlatListContainer, !itemTables.length && styles.FlatListContainerHeight]}
          data={itemTables}
          bounces={true}
          scrollEnabled={!loading}
          showsVerticalScrollIndicator={false}
          overScrollMode={'always'}
          renderItem={renderItem}
          ListHeaderComponent={ListHeaderComponent}
          ListFooterComponent={ListFooterComponent}
          keyExtractor={item => item.id.toString()}
          extraData={item}
          getItemLayout={getItemLayout}
          ListEmptyComponent={ListEmptyComponent}
          initialNumToRender={10}
          windowSize={2}
          maxToRenderPerBatch={10}
        />
      )
    }
    return <ActivityIndicator size="large" animating={true} color={colors.inverseLoaderColor} />
  }

  const FiltersContainer = () => {
    return arrFilters.length ? (
      <View style={styles.FilterButtonContainer}>
        {arrFilters.map(({ title, key }, index) => {
          const animatedValue = buttons[index]

          const titleColor = animatedValue.interpolate({
            inputRange: [0, 1],
            outputRange: [String(styles.TableButtonTitle.color), String(styles.ButtonTitleChecked.color)],
          })

          const borderColor = animatedValue.interpolate({
            inputRange: [0, 1],
            outputRange: [String(styles.ButtonBorder.borderColor), String(styles.ButtonBorderChecked.borderColor)],
          })

          const iconWidth = animatedValue.interpolate({
            inputRange: [0, 1],
            outputRange: [0, 16],
          })

          const iconContainerStyle = {
            width: iconWidth,
            opacity: animatedValue,
            transform: [{ scale: animatedValue }],
          }

          const handleFilterButtonPress = () => {
            const currentValue = filters[key]

            Animated.timing(buttons[index], {
              duration: ANIMATION_DURATION,
              useNativeDriver: false,
              toValue: currentValue ? 0 : 1,
            }).start(() => {
              filters.set(key, !currentValue)
            })
          }

          return (
            <CustomTouchableOpacity
              key={'button-' + index}
              style={styles.ButtonContainer}
              onPress={() => setTimeout(handleFilterButtonPress, 0)}
            >
              <Animated.View style={styles.ButtonBackground}>
                <Animated.View style={[styles.ButtonBorder, { borderColor }]}>
                  <CustomAnimatedText style={[styles.TableButtonTitle, { color: titleColor }]}>{title}</CustomAnimatedText>
                  <Animated.View style={[styles.IconContainer, iconContainerStyle]}>
                    <Icon
                      name={'header-cross-filled'}
                      style={styles.TableRoundButton}
                      color={colors.filterCrossColor}
                      size={14}
                    />
                  </Animated.View>
                </Animated.View>
              </Animated.View>
            </CustomTouchableOpacity>
          )
        })}
      </View>
    ) : null
  }

  const ModalHeader = () => {
    return (
      <View style={styles.ModalHeader}>
        <View style={[styles.ModalHeaderContainer, newGameEngine && styles.ModalHeaderContainerNewGame]}>
          <View style={styles.ModalHeaderContent}>
            <View style={styles.ModalHeaderContentValues}>
              <CustomImage source={images['image_games_chip']} height={14} width={14} style={styles.ContentIconSvg}/>
              <CustomText style={styles.ContentValue}>
                {item && convertNumberToCommasKLC(item.smallBlind, true, false, false, false)}/{item && convertNumberToCommasKLC(item.bigBlind, true, false, false, false)}
              </CustomText>
            </View>
            <CustomText style={styles.ContentText}>Blinds</CustomText>
          </View>
          <View style={styles.ModalHeaderContent}>
            <View style={styles.ModalHeaderContentValues}>
              <PlayersIcon width={14} height={14} style={styles.ContentIconSvg} />
              <CustomText style={styles.ContentValue}>
                {item?.playersCount || 0}
              </CustomText>
            </View>
            <CustomText style={styles.ContentText}>Playing</CustomText>
          </View>
          <View style={styles.ModalHeaderContent}>
            <View style={styles.ModalHeaderContentValues}>
              <EntryIcon width={14} height={14} style={styles.ContentIconSvg} />
              <CustomText style={styles.ContentValue}>{item && convertNumberToCommasKLC(item.minBuyIn, true, false, true)}</CustomText>
            </View>
            <CustomText style={[styles.ContentText, styles.AlignSelf]}>Min Buy-in</CustomText>
          </View>
        </View>
        <FiltersContainer />
      </View>
    )
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader
        rightComponent={getRightComponent()}
        centerComponent={getTitleComponent()}
        containerStyle={styles.HeaderContainer}
        isModal={true}
      />
      <ModalHeader />
      <TableListing />
    </View>
  )
})
