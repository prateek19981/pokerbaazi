import * as React from 'react'
import { useEffect, useRef, useCallback, useState } from 'react'
import { ActivityIndicator, Alert, Animated, FlatList, InteractionManager, Text, TouchableOpacity, View } from 'react-native'
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg'
import { Header } from 'react-native-elements'
import { DrawerActions, useNavigation } from '@react-navigation/native'

import { CardView, CustomImage } from '../../components'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

import { styles } from './home-cash-games-item-modal.styles'
import { CashGamesModalProps } from './home-cash-games-item-modal.props'
import Presets from './home-cash-games-item-modal.presets'
import { convertNumberToCommasKLC, Device, images } from '@utils'

import { colors, Icon } from '@theme'
import { translate } from '../../i18n'
import { IconHighlightActiveTable } from '../../components/icon-highlight-active-table/icon-highlight-active-table'

const BlindsIcon = images['blinds-icon']
const PlayerLogo = images['player-logo-icon']
const StakesIcon = images['stakes-icon']
const Anonymous = images['anonymous-available-icon']
const Rit = images['rit-icon']
const Straddle = images['straddle-icon']

const arrFilters = [
  { title: 'Heads Up', key: 'headsUp' },
  { title: 'Run it twice', key: 'runItTwice' },
  { title: 'Hide full tables', key: 'hideFullTables' }
]

const ITEM_HEIGHT = 65

enum lobbyId {
  cashGames = 1,
  tournaments,
  sitGo,
  privateTables,
  moneyMakers,
  instantCashGames,
  playMoneyRingGames,
  playMoneyTournament,
  freeroll,
  ofc,
}

const ANIMATION_DURATION = 250

export const HomeCashGamesItemModal: React.FunctionComponent<CashGamesModalProps> = observer(props => {
  const { item, gameType = 1 } = props.route.params
  const { gameId } = item || {}
  const store = useStores()
  const navigation = useNavigation()

  const itemTables = store.HomeCashGamesTables.filteredList
  const filters = store.HomeCashGamesTables.filterDetails
  const loading = store.HomeCashGamesTables.isLoading
  const openTablesRoomIds = store.PokerTables.openTablesRoomIds

  const [isFetchingData, setFetchingData] = useState(true)

  const badgeColors = gameId && Presets[gameId]
  const scrollViewRef = React.useRef(null)

  const buttons = useRef(arrFilters.map(({ key }) => new Animated.Value(filters[key] ? 1 : 0))).current

  const handleOnScroll = (event) => {}

  const gameTitle = gameId ? translate(`gameVariants.variant-${gameId}`).toUpperCase() : ''

  const navigateToTableNavigator = (item) => {
    // Go back to HomeCashGames to close model/popup.
    // Otherwise it's it will display over the game table!
    // navigation.navigate('HomeCashGames')
    if (item.isPrivate) {
      Alert.alert('Private Table', 'This is a private table please try to open some other table.')
    } else {
      navigation.navigate('SwitchTabs', {
        screen: 'PokerTableMain',
        params: {
          openTableIds: [{
            id: item.id,
            roomId: item.roomId,
            serverId: item.serverId,
            tourneyId: item.tourneyId,
            gameType: item.gameType,
            lobbyId: lobbyId.cashGames,
            serverUrl: item.serverUrl,
            gameId,
            gameTitle
          }],

          // Need to disable navigation animation so that
          // hiding modal dialog unveils game table.
          disableAnimation: true
        }
      })
    }
  }

  useEffect(() => {
    if (store.isLobbyConnected) {
      InteractionManager.runAfterInteractions(async () => {
        await store.HomeCashGamesTables.getCashGameTableList(item.gameId, gameType, item.coinType, item.bigBlind)
        setFetchingData(false)
      })
    }
  }, [gameType, item.bigBlind, item.coinType, item.gameId, store.isLobbyConnected])

  useEffect(() => {
    if (store.PokerTables.isTransitionComplete) {
      // Hides modal in an animated manner, unveiling
      // game table.
      navigation.goBack()

      // Wait till modal dialog completes hiding.
      InteractionManager.runAfterInteractions(() => {
        // Disable stack navigation animations.
        navigation.setOptions({ stackAnimation: 'none' })

        // Wait till animations actualy disable.
        requestAnimationFrame(() => {

          // Go back to lobby home, so that when we
          // choose to 'Go back to Lobby', we don't
          // have to animate navigation through an
          // already open 'Cash Games'.
          navigation.goBack()

          // Re-enable stack navigator animations.
          navigation.setOptions({ stackAnimation: 'default' })

          // Clear cash games list.
          store.HomeCashGamesTables.clearList()
        })
      })
    }
  }, [store.PokerTables.isTransitionComplete])

  const getLeftComponent = () => (
    <TouchableOpacity style={styles.ItemLeftHeaderContainer} onPress={() => navigation.goBack()}>
      <Icon name={'header-cross'} size={28} color={colors.palette.white} />
    </TouchableOpacity>
  )

  const getRightComponent = () => (
    <View style={styles.ItemRightHeaderContainer}>
      <Text style={{ fontSize: 14, color: colors.palette.white }}>
        {itemTables.length ? `${itemTables.length} table${itemTables.length > 1 ? 's' : ''}` : `No table`}
      </Text>
    </View>
  )

  const getCenterComponent = () => (
    <View style={styles.ItemCenterHeaderContainer}>
      <Text style={styles.TitleText}>{item.gameTitle}</Text>
    </View>
  )

  const getItemLayout = useCallback((data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }, [ITEM_HEIGHT])

  const _renderListItem = ({ item }) => {
    const averageStackValue = item.averageStack
    const currentPlayersCount = item.currentPlayersCount
    const maxPlayersCount = item.maxPlayersCount
    const isRIT = item.runItTwice
    const isStraddle = item.straddle
    const isAnonymous = item.isAnonymous
    const isOpenTable = openTablesRoomIds.includes(item.roomId)

    return (
      <CardView
        isTouchable={true}
        onPress={async () => {
          if (store.PokerTables.canJoinTables) {
            navigateToTableNavigator(item)
          } else {
            Alert.alert(
              'Maximum Tables Opened',
              'You are only allowed to open 3 tables at a time',
              [
                { text: 'Go to my tables', onPress: () => { navigateToTableNavigator(item) } },
                { text: 'Continue', onPress: () => { } }
              ]
            )
          }
        }}
        style={styles.CardContainerWrapper}
      >
        <View style={styles.CardContainer}>
          {isOpenTable && <IconHighlightActiveTable icon={'white'} iconDirection={'right'} />}
          <View style={styles.TableDetailsContainer}>
            <Text style={styles.TableDetails}>{convertNumberToCommasKLC(averageStackValue, true, false, true)}</Text>
            <Text style={styles.TableDetailsValues}>Avg Stack</Text>
          </View>
          <View style={styles.TableDetailsContainer}>
            <View style={styles.TableContentIcon}>
              {isStraddle && (<CustomImage source={Straddle} height={16} width={16}/>)}
            </View>
            <Text style={styles.TableDetailsValuesRit}>{isStraddle ? 'Straddle' : '' }</Text>
          </View>
          <View style={styles.TableDetailsContainer}>
            <View style={styles.TableContentIcon}>
              {isRIT && (<CustomImage source={Rit} height={13} width={32}/>)}
            </View>
            <Text style={styles.TableDetailsValuesRit}>{isRIT ? 'Run it Twice' : '' }</Text>
          </View>
          <View style={styles.TableDetailsContainer}>
            <View style={styles.TableContentIcon}>
              {isAnonymous && (<CustomImage source={Anonymous} height={17} width={16}/>)}
            </View>
            <Text style={styles.TableDetailsValuesMiddle}>{isAnonymous ? 'Anonymous' : ''}</Text>
          </View>
          <View style={styles.TableDetailsContainer}>
            <Text style={styles.TableDetails}>
              {item && currentPlayersCount}/{item && maxPlayersCount}
            </Text>
            <Text style={styles.TableDetailsValues}>Players</Text>
          </View>
          <View style={styles.BottomTableDetailsContainer}>
            <View style={styles.Arrow} onStartShouldSetResponder={() => true} />
          </View>
        </View>
      </CardView>
    )
  }

  const renderFlatListContent = () => {
    if (!loading && !isFetchingData) {
      return (
        <>
          <Svg style={styles.Gradient} pointerEvents="none">
            <Defs>
              <LinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor="#ffffff" stopOpacity="1" />
                <Stop offset="1" stopColor="#ffffff" stopOpacity="0" />
              </LinearGradient>
            </Defs>
            <Rect x="0" y="0" width="100%" height="100%" fill="url(#grad)" />
          </Svg>
          <View>
            <FlatList
              ref={scrollViewRef}
              contentContainerStyle={[styles.FlatListContentContainer, !itemTables.length && styles.FlatListContainerHeight]}
              style={styles.FlatListStyle}
              onScroll={handleOnScroll}
              data={itemTables}
              bounces={true}
              scrollEnabled={!loading}
              overScrollMode={'always'}
              renderItem={_renderListItem}
              ListHeaderComponent={() => <View style={styles.FlatListContainer} />}
              ListHeaderComponentStyle={{}}
              ListFooterComponent={() => <View style={styles.FooterContainter} />}
              keyExtractor={item => item.id.toString()}
              extraData={item}
              getItemLayout={getItemLayout}
              ListEmptyComponent={
                <View style={styles.EmptyList}>
                  <Text style={styles.TextCaption}>There are no tables</Text>
                </View>
              }
            />
          </View>
        </>
      )
    }
    return <ActivityIndicator size="large" animating={true} color={colors.palette.black30} />
  }

  const renderContent = () => {
    return (
      <>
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

            const iconOpacity = animatedValue
            const iconScale = animatedValue

            const iconContainerStyle = {
              width: iconWidth,
              opacity: iconOpacity,
              transform: [{ scale: iconScale }],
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
              <TouchableOpacity
                key={'button-' + index}
                style={styles.ButtonContainer}
                activeOpacity={0.75}
                onPress={() => setTimeout(handleFilterButtonPress, 0)}
              >
                <Animated.View style={styles.ButtonBackground}>
                  <Animated.View style={[styles.ButtonBorder, { borderColor }]}>
                    <Animated.Text style={[styles.TableButtonTitle, { color: titleColor }]}>{title}</Animated.Text>
                    <Animated.View style={[styles.IconContainer, iconContainerStyle]}>
                      <Icon
                        name={'header-cross-filled'}
                        style={styles.TableRoundButton}
                        color={colors.palette.blue04}
                        size={14}
                      />
                    </Animated.View>
                  </Animated.View>
                </Animated.View>
              </TouchableOpacity>
            )
          })}
        </View>
        <View style={styles.FlatListContainer}>{renderFlatListContent()}</View>
      </>
    )
  }

  return (
    <View style={styles.Container}>
      <Header
        leftComponent={getLeftComponent()}
        centerComponent={getCenterComponent()}
        rightComponent={getRightComponent()}
        containerStyle={{
          backgroundColor: colors.palette.blue04,
          paddingTop: Device.isAndroid ? (30 + Device.insetTop) : 30,
          height: Device.isAndroid ? (50 + Device.insetTop) : 60,
        }}
      />
      <View style={styles.ContentContainer}>
        <View style={styles.ModalWrapper}>
          <View style={styles.ModalHeaderContainer}>
            <View style={styles.ModalHeaderContent}>
              <View style={styles.ModalHeaderContentValues}>
                <CustomImage source={BlindsIcon} height={18} width={18}/>
                <Text style={styles.ContentValue}>
                  {item && convertNumberToCommasKLC(item.smallBlind, true, false, true)}/{item && convertNumberToCommasKLC(item.bigBlind, true, false, true)}
                </Text>
              </View>
              <Text style={styles.ContentText}>Blinds</Text>
            </View>
            <View style={styles.ModalHeaderContent}>
              <View style={styles.ModalHeaderContentValues}>
                <CustomImage source={PlayerLogo} height={18} width={18} />
                <Text style={styles.ContentValue}>
                  {item && item.playersCount}
                  {item && item.playersCount > 0}
                </Text>
              </View>
              <Text style={styles.ContentText}>Playing</Text>
            </View>
            <View style={styles.ModalHeaderContent}>
              <View style={styles.ModalHeaderContentValues}>
                <CustomImage source={StakesIcon} height={18} width={18} />
                <Text style={styles.ContentValue}>{item && convertNumberToCommasKLC(item.minBuyIn, true, false, true)}</Text>
              </View>
              <Text style={[styles.ContentText, styles.AlignSelf]}>Min Buy-in</Text>
            </View>
          </View>
          {renderContent()}
        </View>
      </View>
    </View>
  )
})
