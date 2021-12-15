import * as React from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ActivityIndicator, Alert, Animated, FlatList, InteractionManager, Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CardView, CustomImage, Header } from '../../components'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

import { makeStyles } from './home-cash-games-item-modal.styles'
import { CashGamesModalProps } from './home-cash-games-item-modal.props'
import { convertNumberToCommasKLC, Device, images, trackCustomEvent, trackEventCleverTap } from '@utils'

import { colors, Icon, useTheme } from '@theme'
import { translate } from '@translate'
import { IconHighlightActiveTable } from '../../components/icon-highlight-active-table/icon-highlight-active-table'
import { GameVariants } from '@constants'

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

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const itemTables = store.HomeCashGamesTables.filteredList
  const filters = store.HomeCashGamesTables.filterDetails
  const loading = store.HomeCashGamesTables.isLoading
  const openTablesRoomIds = store.PokerTables.openTablesRoomIds

  const [isFetchingData, setFetchingData] = useState(true)

  const scrollViewRef = React.useRef(null)

  const buttons = useRef(arrFilters.map(({ key }) => new Animated.Value(filters[key] ? 1 : 0))).current

  const gameTitle = gameId ? GameVariants[gameId].toUpperCase() : ''

  const navigateToTableNavigator = (item?) => {
    // Go back to HomeCashGames to close model/popup.
    // Otherwise it's it will display over the game table!
    // navigation.navigate('HomeCashGames')
    trackCustomEvent(
      store.AuthStore,
      translate(`trackingEventNames.cashTableSelected`),
      {
        averageStack: item.averageStack,
        bigBlind: item.bigBlind,
        currentPlayersCount: item.currentPlayersCount,
        maxPlayersCount: item.maxPlayersCount,
        miniGameTypeId: item.gameType,
        runItTwice: item.runItTwice,
        straddle: item.straddle,
        isPrivate: item.isPrivate,
        isAnonymous: item.isAnonymous
      },
    )
    if (item?.isPrivate) {
      Alert.alert('Private Table', translate(`homeCashGame.thisIsPrivateTable`))
    } else {
      navigation.goBack()

      navigation.navigate('SwitchTabs', {
        screen: 'PokerTableMain',
        params: {
          openTableIds: [item && {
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
          disableAnimation: true,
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
  }, [store.isLobbyConnected])

  useEffect(() => {

    return () => {
      store.HomeCashGamesTables.clearList()
    }
  }, [])

  const getLeftComponent = () => (
    <TouchableOpacity style={styles.ItemLeftHeaderContainer} onPress={() => navigation.goBack()}>
      <Icon name={'header-cross'} size={28} color={colors.palette.white} />
    </TouchableOpacity>
  )

  const getRightComponent = () => (
    <View style={styles.ItemRightHeaderContainer}>
      <Text style={styles.RightComponent}>
        {itemTables.length ? `${itemTables.length} table${itemTables.length > 1 ? 's' : ''}` : `No table`}
      </Text>
    </View>
  )

  const getCenterComponent = () => (
    <View style={styles.ItemCenterHeaderContainer}>
      <Text style={styles.TitleText}>{gameTitle}</Text>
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
          if (store.PokerTables.canJoinTables || isOpenTable) {
            if (Device.isFree) {
              trackEventCleverTap(
                translate('trackingEventNames.gameTableOpen'),
                store.AuthStore.userNickname,
                store.AuthStore.userId,
              )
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
              {isStraddle && (<CustomImage source={images['straddle-icon']} height={16} width={16}/>)}
            </View>
            <Text style={styles.TableDetailsValuesRit}>{isStraddle ? 'Straddle' : '' }</Text>
          </View>
          <View style={styles.TableDetailsContainer}>
            <View style={styles.TableContentIcon}>
              {isRIT && (<CustomImage source={images['rit-icon']} height={13} width={32}/>)}
            </View>
            <Text style={styles.TableDetailsValuesRit}>{isRIT ? 'Run it Twice' : '' }</Text>
          </View>
          <View style={styles.TableDetailsContainer}>
            <View style={styles.TableContentIcon}>
              {isAnonymous && (<CustomImage source={images['anonymous-available-icon']} height={17} width={16}/>)}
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
          <View style={styles.ListContainer}>
            <FlatList
              ref={scrollViewRef}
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
                  <Text style={styles.TextCaption}>
                    All tables for your selected stakes are occupied, but should be available soon. How about a few hands at other stakes?
                  </Text>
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
                        color={colors.filterCrossColor}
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
          backgroundColor: colors.headerColor,
          paddingTop: Device.isAndroid ? (30 + Device.insetTop) : 30,
          height: Device.isAndroid ? (50 + Device.insetTop) : 60,
        }}
      />
      <View style={styles.ContentContainer}>
        <View style={styles.ModalWrapper}>
          <View style={styles.ModalHeaderContainer}>
            <View style={styles.ModalHeaderContent}>
              <View style={styles.ModalHeaderContentValues}>
                <CustomImage source={images['blinds-icon']} height={18} width={18}/>
                <Text style={styles.ContentValue}>
                  {item && convertNumberToCommasKLC(item.smallBlind, true, false, false, false)}/{item && convertNumberToCommasKLC(item.bigBlind, true, false, false, false)}
                </Text>
              </View>
              <Text style={styles.ContentText}>Blinds</Text>
            </View>
            <View style={styles.ModalHeaderContent}>
              <View style={styles.ModalHeaderContentValues}>
                <CustomImage source={images['player-logo-icon']} height={18} width={18} />
                <Text style={styles.ContentValue}>
                  {item && item.playersCount}
                  {item && item.playersCount > 0}
                </Text>
              </View>
              <Text style={styles.ContentText}>Playing</Text>
            </View>
            <View style={styles.ModalHeaderContent}>
              <View style={styles.ModalHeaderContentValues}>
                <CustomImage source={images['stakes-icon']} height={18} width={18} />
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
