import * as React from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { View, FlatList, RefreshControl, TouchableOpacity, Text, Alert, InteractionManager } from 'react-native'
import { observer } from 'mobx-react-lite'
import {
  CustomImage,
  GenericErrorLottie,
  IconHeader,
  LoadProgress,
  ScreenHeader,
  SwipeModal,
} from '@components'
import { styles } from './home-private-games.style'
import { useStores } from '@models'
import { GameListType, LobbyType } from '../../models/constants'
import { CommonActions, useNavigation } from '@react-navigation/native'
import { colors, Icon } from '@theme'
import { Tooltip } from '../../components/tooltip/tooltip'
import { URL } from '../static-screen-urls'
import { TinyCarousel } from '../../components/tiny-carousel/tiny-carousel'
import { images } from '@utils'
import { ListItem } from './components/list-item/list-item'
import { translate } from '../../i18n'
import { Sentry } from '@services'

export interface HomePrivateGamesProps {
  navigation: any
  route: {
    params: {
      tab?: string
    }
  }
}

const createIcon = images['image_create']
const joinIcon = images['image_join']
const noResultsImage = images['image_no_private_tables']
const failedImage = images['image_no_internet']

const buttonActiveOpacity = 0.6

const customProps = {
  title: 'Private Tables',
  dropDownHeight: 100,
  dropDownWidth: 180,
}

const dropDownData = [
  {
    title: 'Leaderboards',
    IconName: 'lobby-drawer-leaderboard',
    navigateTo: 'Leaderboards',
    navigationParams: { screen: 'Cash', goBackRoute: 'HomePrivateGames', goBackRouteParams: null },
  },
  {
    title: 'How to play poker',
    IconName: 'leader-boards',
    navigateTo: 'BrowserView',
    navigationParams: { uri: URL.HOW_TO_PLAY_POKER }
  }
]

export const HomePrivateGames: React.FunctionComponent<HomePrivateGamesProps> = observer(props => {
  const navigation = useNavigation()
  const store = useStores()
  const openTablesRoomIds = store.PokerTables.openTablesRoomIds
  const privateTablesListBanners = store?.AppConfigStore?.banners?.privateTablesList
  const tooltipRef = useRef(null)
  const { isLoading, isFailed, isTimeout, list, maxTableCount } = store.HomePrivateGames

  const [isRefreshing, setRefreshing] = useState(false)

  const self = useRef({
    isLoading,
    isRefreshing,
    id: 0,
  }).current

  self.isLoading = isLoading
  self.isRefreshing = isRefreshing

  const fetchData = useRef(async () => {
    await store.HomePrivateGames.fetch(GameListType.cashGame)
  }).current

  const getTableList = async() => {
    try {
      setRefreshing(true)
      await fetchData()
    } finally {
      setRefreshing(false)
    }
  }

  useEffect(() => {
    if (store.PokerTables.isTransitionComplete) {
      store.PokerTables.setTransitionComplete(false)
    }
  }, [])

  useEffect(() => {
    (async () => {
      await fetchData()
    })()

    return () => {
      store.HomePrivateGames.clearList()
    }
  }, [])

  const renderHeaderComponent = () => {
    return (
      <View style={styles.MarginHelper} />
    )
  }

  const handleDeletePrivateTable = useRef(async() => {
    try {
      await store.HomePrivateGames.deletePrivateTable(self.id)
    } catch (error) {
      Sentry.log(`Handle to delete private table: ${JSON.stringify({ error })}`)
      // console.log('Error in deleting private table')
    }
  }).current

  const show = useRef((id) => {
    self.id = id
    // modalRef.current.show()
    Alert.alert(
      translate(`privateTable.deletePrivateTableTitle`),
      translate(`privateTable.deletePrivateTable`),
      [
        {
          text: 'Yes',
          onPress: () => { handleDeletePrivateTable().then(() => {}) },
          style: 'default',
        },
        {
          text: 'No',
          onPress: () => {},
          style: 'destructive',
        },
      ],
    )
  }).current

  const navigateToTableNavigator = (item?) => {
    navigation.navigate('SwitchTabs', {
      screen: 'PokerTableMain',
      params: {
        openTableIds: [{
          id: item.id,
          roomId: item.roomId,
          serverId: item.serverId,
          tourneyId: 1,
          gameType: item.gameId,
          lobbyId: item.lobbyId,
          serverUrl: item.serverUrl,
          gameId: item.gameId,
          gameTitle: item.gameId ? translate(`gameVariants.variant-${item.gameId}`).toUpperCase() : ''
        }]
      }
    })
  }

  const handleJoinPrivateTable = async (inviteCode: string) => {

    const data = await store.HomePrivateGames.joinPrivateTable(inviteCode, true)
    if (data.table) {
      const isOpenTable = openTablesRoomIds.includes(data.table.roomId)
      if (store.PokerTables.canJoinTables || isOpenTable) {
        navigateToTableNavigator(data.table)
      } else {
        Alert.alert(
          translate(`commonMessage.maximumTableOpened`),
          translate(`commonMessage.3TablesAllowed`),
          [
            { text: translate(`commonMessage.gotoMyTables`), onPress: () => { navigateToTableNavigator(data.table) } },
            { text: translate(`commonMessage.continue`), onPress: () => { } },
          ],
        )
      }
    } else {
      Alert.alert('Error', data.message || 'Unable to open table. Please try again later.')
    }
  }

  useEffect(() => {
    if (store.PokerTables.isTransitionComplete) {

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

        })
      })
    }
  }, [store.PokerTables.isTransitionComplete])

  const renderListItem = ({ item }) => {
    return (
      <ListItem
        item={item}
        isTouchable={true}
        isPlaceholder={!!item.isPlaceholder}
        sharePrivateTable={() => { navigation.navigate('HomePrivateGamesShareTableModal', { item }) }}
        modalShow={show}
        onPress={async () => { await handleJoinPrivateTable(item.inviteCode) }}
      />
    )
  }

  const getEmptyComponent = () => {
    return (
      <GenericErrorLottie
        title={translate(`emptyStateMessages.noPrivateTablesHeading`)}
        detail={translate(`emptyStateMessages.noPrivateTablesAvailable`)}
        actionText={translate(`emptyStateMessages.actionTextCreatePrivateTable`)}
        lottieSource={noResultsImage}
        isLottie={false}
        isImage={true}
        onPress={() => { navigation.navigate('HomePrivateGamesCreateTableModal') }}
      />
    )
  }

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      {dropDownData.map(({ IconName, title, navigateTo, navigationParams }, index) => (
        <TouchableOpacity
          key={`key-${index}`}
          activeOpacity={buttonActiveOpacity}
          style={styles.DropDownItem}
          onPress={() => { navigateTo && navigation.navigate(navigateTo, { title, ...navigationParams }); tooltipRef.current.toggleTooltip() } }
        >
          <Icon name={IconName} size={16} />
          <Text style={styles.DropDownText}>{title}</Text>
        </TouchableOpacity>
      ))}
    </View>
  )

  const getRightComponent = () => (
    <>
      <IconHeader icon="header-wallet"
        color={colors.palette.white}
        onPress={() => navigation.navigate('Cashier')}
        size={24}
        style={[styles.TableRoundButton, styles.IconWallet]}/>
      <Tooltip
        skipAndroidStatusBar={true}
        ref={tooltipRef}
        containerStyle={styles.DropDownContainer}
        backgroundColor={colors.palette.white}
        overlayColor={colors.palette.transparent}
        popover={renderPopover()}
        height={customProps.dropDownHeight}
        width={customProps.dropDownWidth}
      >
        <IconHeader icon="header-more"
          color={colors.palette.white}
          size={24}
          style={[styles.TableRoundButton, styles.IconMore]}/>
      </Tooltip>
    </>
  )

  const handleNavigateToCreateTableModal = () => {
    if (list.length < maxTableCount) {
      navigation.navigate('HomePrivateGamesCreateTableModal')
    } else {
      Alert.alert('Info', translate(`privateTable.maxTableCreatedMsg`))
    }
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader
        rightComponent={getRightComponent()}
        title={customProps.title}
        showTitleDropDown
        onBackButtonPress={() => {
          navigation.dispatch((state) => (
            CommonActions.reset({
              ...state,
              history: []
            })))
          navigation.navigate('LobbyNavigator')
        }}
      />
      <View style={styles.MarginHelper} />
      <TinyCarousel tournamentBanners={privateTablesListBanners} />
      <View style={styles.ActionButtonWrapper} >
        <TouchableOpacity onPress={handleNavigateToCreateTableModal} activeOpacity={0.5} style={styles.ActionButton} >
          <Text style={styles.ButtonText}>Create Private Table</Text>
          <CustomImage source={createIcon} style={styles.Icon} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => { navigation.navigate('HomePrivateGamesJoinTableModal') }} activeOpacity={0.5} style={styles.ActionButton}>
          <Text style={styles.ButtonText}>{translate(`privateTable.joinPrivateTableTitle`)}</Text>
          <CustomImage source={joinIcon} style={styles.Icon} />
        </TouchableOpacity>
      </View>
      {isLoading
        ? <LoadProgress visible={true} />
        : isFailed
          ? <GenericErrorLottie
            detail={translate(`emptyStateMessages.noInternetAvailable`)}
            actionText={translate(`emptyStateMessages.actionTextTryAgain`)}
            lottieSource={failedImage}
            isLottie={false}
            isImage={true}
            onPress={fetchData}
          />
          : <FlatList
            data={list}
            renderItem={renderListItem}
            bounces={true}
            maxToRenderPerBatch={20}
            overScrollMode={'always'}
            keyExtractor={(item, index) => `${index}`}
            ListHeaderComponent={renderHeaderComponent}
            refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={getTableList} />}
            ListEmptyComponent={getEmptyComponent}
            contentContainerStyle={styles.ContentContainer}
          />}
    </View>
  )
})
