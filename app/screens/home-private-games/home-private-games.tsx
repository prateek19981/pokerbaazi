import React, { useEffect, useRef, useState } from 'react'
import { View, FlatList, RefreshControl, Alert } from 'react-native'
import { CommonActions, StackActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomTouchableOpacity, GenericErrorLottie, HeaderAddCashButton, IconHeader, ScreenHeader, TinyCarousel, Tooltip, LoadProgress, CustomShimmerPlaceholder, CustomText, Icon } from '@components'
import { useStores } from '@models'
import { ErrorHandler } from '@services'
import { images } from '@utils'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { config } from '@config'
import { GAME_LIST_TYPE, GameVariants } from '@constants'

import { ListItem } from './components/list-item/list-item'
import CreateIcon from './assets/create.svg'
import JoinIcon from './assets/join.svg'

import { makeStyles } from './home-private-games.style'

export interface HomePrivateGamesProps {
  navigation: any
  route: {
    params: {
      tab?: string
    }
  }
}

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
    IconName: 'more-about',
    navigateTo: 'BrowserView',
    navigationParams: { uri: config.HOW_TO_PLAY_POKER }
  }
]

export const HomePrivateGames: React.FunctionComponent<HomePrivateGamesProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()
  const store = useStores()
  const openTablesRoomIds = store.PokerTables.openTablesRoomIds
  const privateTablesListBanners = store?.AppConfigStore?.privateTablesList
  const tooltipRef = useRef(null)
  const { isFailed, list, maxTableCount } = store.HomePrivateGamesStore

  const [isRefreshing, setRefreshing] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const self = useRef({
    isLoading,
    isRefreshing,
    id: 0,
  }).current

  self.isLoading = isLoading
  self.isRefreshing = isRefreshing

  const fetchData = useRef(async () => {
    if (!isRefreshing) setIsLoading(true)
    await store.HomePrivateGamesStore.fetch(GAME_LIST_TYPE.CASH_GAME)
    if (isLoading) setIsLoading(false)
  }).current

  const getTableList = async() => {
    try {
      setRefreshing(true)
      await fetchData()
    } finally {
      setRefreshing(false)
    }
  }

  const handleDeletePrivateTable = useRef(async() => {
    try {
      await store.HomePrivateGamesStore.deletePrivateTable(self.id)
    } catch (error) {
      ErrorHandler.log(`Handle to delete private table: ${JSON.stringify({ error })}`)
    }
  }).current

  const show = useRef((id) => {
    self.id = id
    Alert.alert(
      translate(`privateTable.deletePrivateTableTitle`),
      translate(`privateTable.deletePrivateTable`),
      [
        {
          text: 'Yes',
          onPress: handleDeletePrivateTable,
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
    navigation.navigate('PokerTableMain', {
      openTableIds: [item && {
        id: item.id,
        roomId: item.roomId,
        serverId: item.serverId,
        tourneyId: 1,
        gameType: item.gameId,
        lobbyId: item.lobbyId,
        serverUrl: item.serverUrl,
        gameId: item.gameId,
        gameTitle: item.gameId ? GameVariants[item.gameId].toUpperCase() : '',
        numberOfSeats: item.numberOfSeats
      }],
      disableAnimation: true
    })
    navigation.dispatch(StackActions.popToTop())
  }

  const handleJoinPrivateTable = async (inviteCode: string) => {

    const data = await store.HomePrivateGamesStore.joinPrivateTable(inviteCode, true)
    if (data.table) {
      const isOpenTable = openTablesRoomIds.includes(data.table.roomId)
      if (store.PokerTables.canJoinTables || isOpenTable) {
        navigateToTableNavigator(data.table)
      } else {
        Alert.alert(
          translate(`commonMessages.maximumTableOpened`),
          translate(`commonMessages.3TablesAllowed`),
          [
            { text: translate(`commonMessages.gotoMyTables`), onPress: () => { navigateToTableNavigator(data.table) } },
            { text: translate(`commonMessages.continue`), onPress: () => { } },
          ],
        )
      }
    } else {
      Alert.alert('Error', data.message || 'Unable to open table. Please try again later.')
    }
  }

  const handleNavigateToCreateTableModal = () => {
    if (list.length < maxTableCount) {
      navigation.navigate('HomePrivateGamesCreateTableModal')
    } else {
      Alert.alert('Info', translate(`privateTable.maxTableCreatedMsg`))
    }
  }

  useEffect(() => {
    if (store.isLobbyConnected) {
      fetchData()
    }
  }, [store.isLobbyConnected])

  useEffect(() => {
    return () => {
      store.HomePrivateGamesStore.clearList()
    }
  }, [])

  const renderListItem = ({ item }) => {
    const onPress = async () => {
      await handleJoinPrivateTable(item.inviteCode)
    }

    return (
      <ListItem
        item={item}
        sharePrivateTable={() => { navigation.navigate('HomePrivateGamesShareTableModal', { item }) }}
        modalShow={show}
        onPress={onPress}
      />
    )
  }

  const getEmptyComponent = () => {
    return (
      <GenericErrorLottie
        title={translate(`emptyStateMessages.noPrivateTablesHeading`)}
        detail={translate(`emptyStateMessages.noPrivateTablesAvailable`)}
        actionText={translate(`emptyStateMessages.actionTextCreatePrivateTable`)}
        lottieSource={images['image_no_private_tables']}
        isLottie={false}
        isImage={true}
        onPress={() => { navigation.navigate('HomePrivateGamesCreateTableModal') }}
      />
    )
  }

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      {dropDownData.map(({ IconName, title, navigateTo, navigationParams }, index) => (
        <CustomTouchableOpacity
          key={`key-${index}`}
          style={styles.DropDownItem}
          onPress={async () => {
            await tooltipRef.current.toggleTooltip()
            navigateTo && navigation.navigate(navigateTo, { title, ...navigationParams })
          }}
        >
          <Icon style={styles.IconStyleDropDown} name={IconName} size={16} />
          <CustomText style={styles.DropDownText}>{title}</CustomText>
        </CustomTouchableOpacity>
      ))}
    </View>
  )

  const getRightComponent = () => (
    <View style={styles.HeaderRightComponentContainer}>
      <HeaderAddCashButton/>
      <Tooltip
        skipAndroidStatusBar={true}
        ref={tooltipRef}
        containerStyle={styles.DropDownContainer}
        backgroundColor={colors.inverseWhiteBlackColor}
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
    </View>
  )

  const LoadingView = () => {
    return config.ENABLE_SHIMMER_PLACEHOLDER
      ? <CustomShimmerPlaceholder count={7} style={styles.ShimmerPlaceholder} containerStyle={styles.ShimmerPlaceholderContainer} />
      : <LoadProgress visible={true} />
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader
        rightComponent={getRightComponent()}
        title={customProps.title}
        showTitleDropDown
        onBackButtonPress={() => {
          navigation.dispatch((state) => (CommonActions.reset({ ...state, history: [] })))
          navigation.navigate('LobbyNavigator')
        }}
      />
      <View style={styles.MarginHelper} />
      <TinyCarousel items={privateTablesListBanners} from={GAME_LIST_TYPE.PRIVATE_GAME} />
      <View style={styles.ActionButtonWrapper} >
        <CustomTouchableOpacity onPress={handleNavigateToCreateTableModal} style={styles.ActionButton} >
          <CustomText style={styles.ButtonText}>Create Private Table</CustomText>
          <View style={styles.IconContainer}>
            <CreateIcon fill={isDark ? colors.palette.white : colors.palette.blue04} height={18} width={18} />
          </View>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity onPress={() => { navigation.navigate('HomePrivateGamesJoinTableModal') }} style={styles.ActionButton}>
          <CustomText style={styles.ButtonText}>{translate(`privateTable.joinPrivateTableTitle`)}</CustomText>
          <View style={styles.IconContainer}>
            <JoinIcon fill={isDark ? colors.palette.white : colors.palette.blue04} height={16} width={16} />
          </View>
        </CustomTouchableOpacity>
      </View>
      {isLoading && !isRefreshing
        ? <LoadingView />
        : isFailed
          ? <GenericErrorLottie
            detail={translate(`emptyStateMessages.noInternetAvailable`)}
            actionText={translate(`emptyStateMessages.actionTextTryAgain`)}
            lottieSource={images['image_no_internet']}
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
              ListHeaderComponent={<View style={styles.MarginHelper} />}
              refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={getTableList} />}
              ListEmptyComponent={getEmptyComponent}
              contentContainerStyle={styles.ContentContainer}
          />
      }
    </View>
  )
})
