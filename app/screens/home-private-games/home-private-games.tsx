import * as React from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { View, FlatList, RefreshControl, TouchableOpacity, Text, Alert, InteractionManager } from 'react-native'
import { observer } from 'mobx-react-lite'
import { CustomImage, IconHeader, InternetError, LoadProgress, ScreenHeader, SwipeModal } from '@components'
import { styles } from './home-private-games.style'
import { useStores } from '@models'
import { GameListType, LobbyType } from '../../models/constants'
import { useNavigation } from '@react-navigation/native'
import { colors, Icon } from '@theme'
import { Tooltip } from 'react-native-elements'
import { URL } from '../static-screen-urls'
import { TinyCarousel } from '../../components/tiny-carousel/tiny-carousel'
import { images } from '@utils'
import { ListItem } from './components/list-item/list-item'
import { translate } from '../../i18n'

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

const buttonActiveOpacity = 0.6

const customProps = {
  title: 'Private Tables',
  dropDownHeight: 100,
  dropDownWidth: 180,
}

const dropDownData = [
  {
    title: 'Leaderboards',
    IconName: 'leader-boards',
    navigateTo: 'TournamentLeaderboard',
    uri: URL.HOW_TO_PLAY_POKER,
  },
  {
    title: 'How to play poker',
    IconName: 'leader-boards',
    navigateTo: 'BrowserView',
    uri: URL.HOW_TO_PLAY_POKER,
  }
]

export const HomePrivateGames: React.FunctionComponent<HomePrivateGamesProps> = observer(props => {
  const navigation = useNavigation()
  const store = useStores()
  const privateTablesListBanners = store.AppConfigStore.banners.tournamentList
  const tooltipRef = useRef(null)
  const modalRef = useRef(null)
  const { isLoading, isFailed, isTimeout, list } = store.HomePrivateGames

  const [isRefreshing, setRefreshing] = useState(false)

  const self = useRef({
    isLoading,
    isRefreshing,
    unsubscribe: null,
    id: 0,
    show: false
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

  const hide = useRef(() => {
    self.show = false
    modalRef.current.hide()
  }).current

  const handleDeletePrivateTable = useRef(async() => {
    try {
      await store.HomePrivateGames.deletePrivateTable(self.id)
    } catch (e) {
      // console.log('Error in deleting private table')
    }
  }).current

  const show = useRef((id) => {
    self.id = id
    // modalRef.current.show()
    Alert.alert(
      'Delete Private Table',
      'Are you sure you want to delete this table?',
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

  const navigateToTableNavigator = (item) => {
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
        }],

        // Need to disable navigation animation so that
        // hiding modal dialog unveils game table.
        disableAnimation: true
      }
    })
  }

  const handleJoinPrivateTable = async (inviteCode: string) => {

    const data = await store.HomePrivateGames.joinPrivateTable(inviteCode, true)
    if (data.table) {
      if (store.PokerTables.canJoinTables) {
        navigateToTableNavigator(data.table)
      } else {
        Alert.alert(
          'Maximum Tables Opened',
          'You are only allowed to open 3 tables at a time',
          [
            { text: 'Go to my tables', onPress: () => { navigateToTableNavigator(data.table) } },
            { text: 'Continue', onPress: () => { } },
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
        sharePrivateTable={() => { navigation.navigate('SharePrivateTableModal', { item }) }}
        modalShow={show}
        onPress={async () => { await handleJoinPrivateTable(item.inviteCode) }}
      />
    )
  }

  const getEmptyComponent = () => {
    return (
      <View style={styles.EmptyView} >
        <Text style={styles.EmptyText} >
          You have not created any private table yet. {'\n'}
          Create one and start inviting your friends.
        </Text>
      </View>
    )
  }

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      {dropDownData.map(({ IconName, title, navigateTo, uri }, index) => (
        <TouchableOpacity
          key={`key-${index}`}
          activeOpacity={buttonActiveOpacity}
          style={styles.DropDownItem}
          onPress={() => { navigateTo &&
          navigation.navigate(navigateTo, { uri: uri, title: title }); tooltipRef.current.toggleTooltip() } }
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
        // skipAndroidStatusBar={true}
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

  return (
    <View style={styles.Container}>
      <ScreenHeader
        rightComponent={getRightComponent()}
        title={customProps.title}
        showTitleDropDown
      />
      {/* <SwipeModal */}
      {/*  ref={modalRef} */}
      {/*  animationOffset={0} */}
      {/*  onBackdropPress={hide} */}
      {/*  showHeader={false} */}
      {/* > */}
      {/*  <View style={styles.ContentWrapper}> */}
      {/*    <View style={styles.Content}> */}
      {/*      <View style={styles.InfoWrapper}> */}
      {/*        <Text style={styles.DeletePriTableText} >Delete Private Table</Text> */}
      {/*        <Text style={styles.MessageText}>Are you sure you want to delete this table?</Text> */}
      {/*      </View> */}
      {/*      <View style={styles.ButtonWrapper}> */}
      {/*        <TouchableOpacity style={styles.ModalButton} onPress={hide}> */}
      {/*          <Text style={styles.ModalButtonText} >No</Text> */}
      {/*        </TouchableOpacity> */}
      {/*        <TouchableOpacity style={styles.ModalButton} onPress={handleDeletePrivateTable}> */}
      {/*          <Text style={styles.ModalButtonText}>Yes</Text> */}
      {/*        </TouchableOpacity> */}
      {/*      </View> */}
      {/*    </View> */}
      {/*  </View> */}
      {/* </SwipeModal> */}
      <View style={styles.MarginHelper} />
      <TinyCarousel tournamentBanners={privateTablesListBanners} />
      <View style={styles.ActionButtonWrapper} >
        <TouchableOpacity onPress={() => { navigation.navigate('CreatePrivateTableModal') }} activeOpacity={0.5} style={styles.ActionButton} >
          <Text style={styles.ButtonText}>Create Private Table</Text>
          <CustomImage source={createIcon} style={styles.Icon} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => { navigation.navigate('JoinPrivateTableModal') }} activeOpacity={0.5} style={styles.ActionButton}>
          <Text style={styles.ButtonText}>Join Private Table</Text>
          <CustomImage source={joinIcon} style={styles.Icon} />
        </TouchableOpacity>
      </View>
      {isLoading
        ? <LoadProgress visible={true} />
        : isFailed
          ? <InternetError onPress={fetchData}/>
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
