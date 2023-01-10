import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ActivityIndicator, Alert, Animated, FlatList, View } from 'react-native'
import { StackActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CustomAnimatedText,
  CustomImage,
  CustomPressable,
  CustomText,
  CustomTouchableOpacity,
  IconHighlightActiveTable,
  ScreenHeader,
} from '@components'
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

const GameTag = (props:any) => {
  const { styles, isDark, item } = props

  let showCustomTag = false
  let imageTag = ''
  if (item?.isTurbo) {
    showCustomTag = true
    imageTag = isDark ? 'image_turbo_tag_dark' : 'image_turbo_tag_light'
  } else if (item?.maxPlayersCount === 2) {
    showCustomTag = true
    imageTag = isDark ? 'image_heads_up_tag_dark' : 'image_heads_up_tag_light'
  }

  return showCustomTag ? (
    <View style={styles.TurboContainer}>
      <CustomImage resizeMode={'contain'} source={images[imageTag]} width={77} height={22}/>
    </View>
  ) : null
}

const GameTagBg = (props:any) => {
  const { styles, item } = props

  return item?.isTurbo
    ? <CustomImage resizeMode={'contain'} style={styles.TurboBackgroundImg} source={images['image_turbo_tag_bg']} />
    : null
}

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

  const scrollViewRef = React.useRef(null)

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

  const _renderListItem = ({ item, index }) => {
    const averageStackValue = item.averageStack
    const currentPlayersCount = item.currentPlayersCount
    const maxPlayersCount = item.maxPlayersCount
    const runItTwice = newGameEngine ? isRit : item.runItTwice
    const minBuyIn = item.minBuyIn
    const isAnonymous = item.isAnonymous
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
      <CustomPressable
        useRn={true}
        cardView={true}
        onPress={onPress}
        style={styles.CardContainerWrapper}
      >
        <View style={styles.CardContainer}>
          {isOpenTable && <IconHighlightActiveTable icon={'white'} iconDirection={'right'} />}
          <GameTag styles={styles} isDark={isDark} item={item} />
          <View style={styles.TableDetailsContainer}>
            <CustomText style={styles.TableDetails}>{convertNumberToCommasKLC(averageStackValue, true, false, true)}</CustomText>
            <CustomText style={styles.TableDetailsValues}>Avg Stack</CustomText>
          </View>
          <View style={styles.TableDetailsContainer}>
            <View style={styles.TableContentIcon}>
              {runItTwice && (<CustomImage source={images['rit_icon']} height={13} width={32}/>)}
            </View>
            <CustomText style={styles.TableDetailsValuesRit}>{runItTwice ? 'Run it Twice' : '' }</CustomText>
          </View>
          <View style={styles.TableDetailsContainer}>
            <View style={styles.TableContentIcon}>
              {isAnonymous && (<CustomImage source={images['anonymous_available_icon']} height={17} width={16}/>)}
            </View>
            <CustomText style={styles.TableDetailsValuesMiddle}>{isAnonymous ? 'Anonymous' : ''}</CustomText>
          </View>
          <View style={styles.TableDetailsContainer}>
            <View style={styles.MinBuyinContainer}>
              <EntryIcon width={16} height={16} style={styles.ContentIconSvgRow}/>
              <CustomText style={styles.TableDetails}>{item?.minBuyIn && convertNumberToCommasKLC(minBuyIn, true, false, true)}</CustomText>
            </View>
            <CustomText style={styles.TableDetailsValues}>Min Buy-in</CustomText>
          </View>
          <View style={styles.TableDetailsContainer}>
            <CustomText style={styles.TableDetails}>
              {item && currentPlayersCount}/{item && maxPlayersCount}
            </CustomText>
            <CustomText style={styles.TableDetailsValues}>Players</CustomText>
          </View>
          <View style={styles.BottomTableDetailsContainer}>
            <Icon name={'more-arrow'} size={10} color={isDark ? colors.palette.white : colors.palette.black00}/>
          </View>
          <GameTagBg styles={styles} item={item} />
        </View>
      </CustomPressable>
    )
  }

  const renderFlatListContent = () => {
    if (!loading && !isFetchingData) {
      return (
        <>
          <View style={styles.ListContainer}>
            <FlatList
              ref={scrollViewRef}
              initialNumToRender={10}
              windowSize={2}
              maxToRenderPerBatch={10}
              contentContainerStyle={[styles.FlatListContentContainer, !itemTables.length && styles.FlatListContainerHeight]}
              style={styles.FlatListStyle}
              data={itemTables}
              bounces={true}
              scrollEnabled={!loading}
              overScrollMode={'always'}
              renderItem={_renderListItem}
              ListHeaderComponent={() => <View style={styles.FlatListContainer} />}
              ListHeaderComponentStyle={{}}
              ListFooterComponent={() => <View style={styles.FooterContainer} />}
              keyExtractor={item => item.id.toString()}
              extraData={item}
              getItemLayout={getItemLayout}
              ListEmptyComponent={
                <View style={styles.EmptyList}>
                  <CustomText style={styles.TextCaption}>
                    All tables for your selected stakes are occupied, but should be available soon. How about a few hands at other stakes?
                  </CustomText>
                </View>
              }
            />
          </View>
        </>
      )
    }
    return <ActivityIndicator size="large" animating={true} color={colors.inverseLoaderColor} />
  }

  const renderContent = () => {
    return (
      <>
        {arrFilters.length
          ? <View style={styles.FilterButtonContainer}>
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
          : null
        }
        <View style={styles.FlatListContainer}>{renderFlatListContent()}</View>
      </>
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
      <View style={styles.ContentContainer}>
        <View style={styles.ModalWrapper}>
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
          {renderContent()}
        </View>
      </View>
    </View>
  )
})
