import React, { useCallback, useEffect, useState } from 'react'
import { ActivityIndicator, Alert, FlatList, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, CustomText, IconHighlightActiveTable, ScreenHeader } from '@components'
import { AudioPlayer, convertNumberToCommasKLC, Device, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { Icon, useTheme } from '@theme'
import { translate } from '@translate'
import { GameVariants, LOBBY_ID } from '@constants'

import { AOFGamesModalProps } from './home-aof-games-item-modal.props'
import { makeStyles } from './home-aof-games-item-modal.styles'

const ITEM_HEIGHT = 65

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

export const HomeAofGamesItemModal: React.FunctionComponent<AOFGamesModalProps> = observer(props => {
  const { item } = props.route.params
  const { gameId } = item || {}
  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const itemTables = store.HomeAOFTablesListModelStore.filteredList
  const loading = store.HomeAOFTablesListModelStore.isLoading
  const openTablesRoomIds = store.PokerTables.openTablesRoomIds

  const [isFetchingData, setFetchingData] = useState(true)

  const scrollViewRef = React.useRef(null)

  const gameTitle = gameId ? GameVariants[gameId].toUpperCase() : ''

  const navigateToTableNavigator = async (item?) => {
    // Go back to HomeCashGames to close model/popup.
    // Otherwise, it's it will display over the game table!
    AudioPlayer.playClickSound()
    if (item?.isPrivate) {
      Alert.alert('Private Table', translate(`homeCashGame.thisIsPrivateTable`))
    } else {
      navigation.goBack()

      await store.AuthStore.joinMainLobby()
      navigation.navigate('SwitchTabs', {
        screen: 'PokerTableMain',
        params: {
          openTableIds: [item && {
            id: item.roomName,
            roomId: item.roomName,
            serverAddress: item.serverAddress,
            lobbyId: LOBBY_ID.ALL_IN_OR_FOLD,
            gameId: item.miniGameTypeId,
            uniquePlayerId: item.tableId,
            zoomConfigId: item.configId,
            startingPlayerChips: 0,
            newGameEngine: true,
            numberOfSeats: 4,
            isSitOutDummyTable: false,
            isDummy: false
          }],
          disableAnimation: true,
        }
      })
    }
  }

  useEffect(() => {
    (async () => {
      await store.HomeAOFTablesListModelStore.getTableList(item.configId)
      setFetchingData(false)
    })()
  }, [])

  useEffect(() => {

    return () => {
      store.HomeCashGamesTables.clearList()
    }
  }, [])

  const getRightComponent = () => (
    <CustomText style={styles.RightComponent}>
      {itemTables.length ? `${itemTables.length} table${itemTables.length > 1 ? 's' : ''}` : `No table`}
    </CustomText>
  )

  const getItemLayout = useCallback((data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }, [ITEM_HEIGHT])

  const _renderListItem = ({ item }) => {
    const averageStackValue = item.averageStack
    const currentPlayersCount = item.joinedUserCount
    const maxPlayersCount = item.tableSize
    const isRIT = item.runItTwice
    const minBuyIn = item.minBuyIn
    const isAnonymous = item.isAnonymous
    const isOpenTable = openTablesRoomIds.includes(item.roomId)

    return (
      <CardView
        isTouchable={true}
        onPress={async () => {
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
        }}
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
              {isRIT && (<CustomImage source={images['rit_icon']} height={13} width={32}/>)}
            </View>
            <CustomText style={styles.TableDetailsValuesRit}>{isRIT ? 'Run it Twice' : '' }</CustomText>
          </View>
          <View style={styles.TableDetailsContainer}>
            <View style={styles.TableContentIcon}>
              {isAnonymous && (<CustomImage source={images['anonymous_available_icon']} height={17} width={16}/>)}
            </View>
            <CustomText style={styles.TableDetailsValuesMiddle}>{isAnonymous ? 'Anonymous' : ''}</CustomText>
          </View>
          <View style={styles.TableDetailsContainer}>
            <View style={styles.MinBuyinContainer}>
              <CustomImage style={styles.MinBuyinIcon} source={images['stakes_icon']} height={18} width={18} />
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
        <View style={styles.FlatListContainer}>{renderFlatListContent()}</View>
    )
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader
        rightComponent={getRightComponent()}
        title={gameTitle}
        containerStyle={styles.HeaderContainer}
        isModal={true}
      />
      <View style={styles.ContentContainer}>
        <View style={styles.ModalWrapper}>
          <View style={styles.ModalHeaderContainer}>
            <View style={styles.ModalHeaderContent}>
              <View style={styles.ModalHeaderContentValues}>
                <CustomImage source={images['blinds_icon']} height={18} width={18}/>
                <CustomText style={styles.ContentValue}>
                  {item && convertNumberToCommasKLC(item.smallBlind, true, false, false, false)}/{item && convertNumberToCommasKLC(item.bigBlind, true, false, false, false)}
                </CustomText>
              </View>
              <CustomText style={styles.ContentText}>Blinds</CustomText>
            </View>
            <View style={styles.ModalHeaderContent}>
              <View style={styles.ModalHeaderContentValues}>
                <CustomImage source={images['player_logo_icon']} height={18} width={18} />
                <CustomText style={styles.ContentValue}>
                  {item && item.playersCount}
                  {item && item.playersCount > 0}
                </CustomText>
              </View>
              <CustomText style={styles.ContentText}>Playing</CustomText>
            </View>
            <View style={styles.ModalHeaderContent}>
              <View style={styles.ModalHeaderContentValues}>
                <CustomImage source={images['stakes_icon']} height={18} width={18} />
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
