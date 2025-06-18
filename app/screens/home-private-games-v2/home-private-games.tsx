import React, { FC, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Alert, RefreshControl, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CustomFastText,
  CustomText,
  CustomTouchableOpacity,
  HeaderAddCashButton,
  Icon,
  IconHeader,
  ReanimatedFlatList,
  ScreenHeaderScrollable,
  ScreenHeaderScrollableImage,
  ScreenHeaderScrollableOverflow,
  Tooltip
} from '@components'
import { useStores } from '@models'
import { Logger } from '@services'
import { useTheme } from '@theme'
import { translate } from '@translate'

import { ListItem } from './components/list-item/list-item'

import { IMAGE_RATIO, makeStyles } from './home-private-games.style'
import { CreateButton } from './components/create-button/create-button'
import { InviteCodeJoin } from './components/invite-code-join/invite-code-join'
import { PrivateTablesLoader } from './components/private-tables-loader/private-tables-loader'
import { WelcomePrivateTables } from './components/welcome-private-table/welcome-private-table'
import { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated'
import { delay, GameLobbyUtils, images } from '@utils'
import { HEADER_HEIGHT } from '@constants'

enum PRIVATE_TABLES_LIST_ITEM_TYPE {
  HOSTED = 'Hosted Tables',
  INVITED = 'Invited Tables',
  INVITE_CODE_JOIN = 'Invited Code Join',
  LOADING = 'Loading',
  WELCOME = 'Welcome'
}

const customProps = {
  title: 'Private Tables',
  dropDownHeight: 100,
  dropDownWidth: 180
}

const dropDownData = [
  {
    title: 'Leaderboards',
    IconName: 'lobby-drawer-leaderboard',
    navigateTo: 'Leaderboards',
    navigationParams: { screen: 'Cash', goBackRoute: 'HomePrivateGames', goBackRouteParams: null }
  },
  {
    title: 'How to play poker',
    IconName: 'more-about',
    navigateTo: 'TutorialStartScreen',
    navigationParams: { }
  }
]

const HeaderRightComponent = () => {
  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const tooltipRef = useRef<any>(null)

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      {dropDownData.map(({ IconName, title, navigateTo, navigationParams }, index) => (
        <CustomTouchableOpacity
          key={`key-${index}`}
          style={styles.DropDownItem}
          onPress={async () => {
            await tooltipRef.current?.toggleTooltip()
            navigateTo && navigation.navigate(navigateTo, { title, ...navigationParams })
          }}
        >
          <Icon style={styles.IconStyleDropDown} name={IconName} size={16} />
          <CustomText style={styles.DropDownText}>{title}</CustomText>
        </CustomTouchableOpacity>
      ))}
    </View>
  )

  return (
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
}

interface HomePrivateGamesPropsV2 {
  route: {
    params: {
      goBackRoute?: string
      goBackRouteParams?: ObjectType
    }
  }
}

export const HomePrivateGamesV2: FC<HomePrivateGamesPropsV2> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()
  const store = useStores()

  const { route } = props
  const goBackRoute = route?.params?.goBackRoute
  const goBackRouteParams = route?.params?.goBackRouteParams

  const { isLoading, isFailed, hostedTables, invitedTables } = store.HomePrivateGamesV2Store

  const stateRestrictionInfo = store.AppStateStore.getUserStateRestrictedInfo('PRIVATE_TABLE_LOBBY')

  const [isJoining, setIsJoining] = useState(false)
  const deleteId = useRef('0')

  const [isRefreshing, setRefreshing] = useState(false)
  const [isFetchingData, setFetchingData] = useState(true)

  const scrollY = useSharedValue(0, true)

  const handleDeletePrivateTable = useRef(async() => {
    try {
      await store.HomePrivateGamesV2Store.deletePrivateTable(deleteId.current)
    } catch (error) {
      Logger.error(`Handle to delete private table: ${JSON.stringify({ error })}`, error)
    }
  }).current

  const show = useRef((id) => {
    deleteId.current = id
    Alert.alert(
      translate('privateTable.deletePrivateTableTitle'),
      translate('privateTable.deletePrivateTable'),
      [
        { text: 'Yes', onPress: handleDeletePrivateTable, style: 'default' },
        { text: 'No', onPress: () => null, style: 'destructive' }
      ]
    )
  }).current

  const handleJoinPrivateTable = useRef(async (inviteCode: string) => {
    setIsJoining(true)
    const data = await GameLobbyUtils.joinPrivateTable(inviteCode)
    setIsJoining(false)
    const { serverAddress } = data || {}
    if (!serverAddress) {
      Alert.alert('Error', data.errorMessage || 'Unable to open table. Please try again later.')
    }
  }).current

  const handleNavigateToTable = useRef(async (inviteCode: string) => {
    const data = await GameLobbyUtils.joinPrivateTable(inviteCode)
    const { serverAddress } = data || {}
    if (!serverAddress) {
      Alert.alert('Error', data.errorMessage || 'Unable to open table. Please try again later.')
    }
  }).current

  const onBackButtonPress = useRef(() => {
    GameLobbyUtils.onBackButtonPress(goBackRoute, goBackRouteParams)
  }).current

  const InviteCodeJoinComponent = useMemo(() => <InviteCodeJoin handleJoinPrivateTable={handleJoinPrivateTable} isJoining={isJoining} autoFocus={false} />, [isJoining])

  const data = useMemo(() => {
    const finalData: ObjectType[] = []
    if ((isFetchingData || isLoading) && !isRefreshing) {
      finalData.push(...[{ itemType: PRIVATE_TABLES_LIST_ITEM_TYPE.LOADING }])
    } else if (isFailed || (hostedTables.length <= 0 && invitedTables.length <= 0)) {
      finalData.push(...[{ itemType: PRIVATE_TABLES_LIST_ITEM_TYPE.WELCOME }])
    } else {
      finalData.push(...[{ itemType: PRIVATE_TABLES_LIST_ITEM_TYPE.INVITE_CODE_JOIN }])
      if (hostedTables.length) finalData.push(...[{ itemType: PRIVATE_TABLES_LIST_ITEM_TYPE.HOSTED }, ...hostedTables])
      if (invitedTables.length) finalData.push(...[{ itemType: PRIVATE_TABLES_LIST_ITEM_TYPE.INVITED }, ...invitedTables])
    }
    return finalData
  }, [hostedTables, invitedTables, isLoading, isRefreshing, isFetchingData, isFailed])

  const renderItem = useCallback(({ item }) => {
    const onPress = (): void => { handleNavigateToTable(item.inviteCode) }
    const onDuplicate = (): void => { navigation.navigate('HomePrivateGamesCreateTableModal', { onPress: handleJoinPrivateTable, ...item, duplicate: true }) }

    if ([PRIVATE_TABLES_LIST_ITEM_TYPE.HOSTED, PRIVATE_TABLES_LIST_ITEM_TYPE.INVITED].includes(item.itemType)) {
      return (
        <View style={styles.TableTitleContainer}>
          <CustomFastText style={styles.TableTitle}>{item.itemType}</CustomFastText>
        </View>
      )
    } else if (item.itemType === PRIVATE_TABLES_LIST_ITEM_TYPE.INVITE_CODE_JOIN) {
      return InviteCodeJoinComponent
    } else if (item.itemType === PRIVATE_TABLES_LIST_ITEM_TYPE.LOADING) {
      return <PrivateTablesLoader />
    } else if (item.itemType === PRIVATE_TABLES_LIST_ITEM_TYPE.WELCOME) {
      return <WelcomePrivateTables handleJoinPrivateTable={handleJoinPrivateTable} invitedTables={invitedTables} hostedTables={hostedTables} />
    }

    return (
      <ListItem item={item} modalShow={show} onPress={onPress} onDuplicate={onDuplicate} />
    )
  }, [])

  const onScrollListener = useAnimatedScrollHandler(({ contentOffset: { y } }) => {
    scrollY.value = y
  })

  const onRefresh = useRef(async () => {
    setRefreshing(true)
    await GameLobbyUtils.fetchPrivateTableV2Listing()
    setRefreshing(false)
  }).current

  useEffect(() => {
    (async (): Promise<void> => {
      await delay(300)
      await store.AuthStore.joinMainLobby()
      await GameLobbyUtils.fetchPrivateTableV2Listing()
      setFetchingData(false)
    })()
  }, [])

  useEffect(() => (): void => {
    store.HomePrivateGamesV2Store.clearList()
  }, [])

  return (
    <View style={styles.Container}>
      <ScreenHeaderScrollableOverflow scrollY={scrollY} />
      <ReanimatedFlatList
        keyExtractor={(item, index) => `${index}`}
        data={data}
        renderItem={renderItem}
        ListHeaderComponent={
          <ScreenHeaderScrollableImage
            scrollY={scrollY}
            imageSource={images.image_private_home_header}
            imageRatio={IMAGE_RATIO}
            imageContainerStyle={styles.HeaderImageContainer}
          />
        }
        refreshControl={<RefreshControl style={styles.RefreshControlStyle} refreshing={isRefreshing} tintColor={colors.palette.white} onRefresh={onRefresh} progressViewOffset={HEADER_HEIGHT} />}
        onScroll={onScrollListener}
        ListFooterComponent={<View style={styles.EmptyFooter} />}
      />
      {(hostedTables.length || invitedTables.length) && !stateRestrictionInfo?.isRestricted ? <CreateButton  handleJoinPrivateTable={handleJoinPrivateTable} scrollY={scrollY} /> : null}
      <ScreenHeaderScrollable
        scrollY={scrollY}
        rightComponent={<HeaderRightComponent />}
        title={customProps.title}
        onBackButtonPress={onBackButtonPress}
        barStyle={isDark ? 'light-content' : 'dark-content'}
      />
    </View>
  )
})
