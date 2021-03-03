import * as React from 'react'
import { FunctionComponent, useEffect, useRef, useState, useCallback } from 'react'
import { InteractionManager, Text, TouchableOpacity, View } from 'react-native'
import { Tooltip } from 'react-native-elements'
import { translate } from '../../i18n/translate'
import { observer } from 'mobx-react-lite'
import { IconHeader, InternetError } from '@components'
import { GameList } from './components/game-list/game-list'
import { colors, Icon } from '@theme'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'

import { FilterButtons } from './components'
import { styles } from './home-cash-games.styles'
import { ScreenHeader } from '../../components/screen-header/screen-header'
import { GameListType } from '../../models/constants'
import { URL } from '../static-screen-urls'
import { Device } from '@utils'

const buttonActiveOpacity = 0.6

export interface HomeCashGamesProps {
  route: any
}

const customProps = {
  title: 'Cash Games',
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

export const HomeCashGames: FunctionComponent<HomeCashGamesProps> = observer((props) => {
  const navigation = useNavigation()
  const store = useStores()

  const { isLoading, isFailed, filteredList, filterDetails } = store.HomeCashGamesGroups

  const gameListType = props?.route?.params?.gameListType
  const isCashGames = gameListType === GameListType.cashGame

  const [isRefreshing, setRefreshing] = useState(false)
  const [isFetchingData, setFetchingData] = useState(true)

  const tooltipRef = useRef(null)
  const unsubscribe = useRef(null)

  const onPress = useRef((item) => navigation.navigate('HomeCashGamesItemModal', { item })).current

  const fetchData = useRef(async () => {
    await store.HomeCashGamesGroups.fetch(gameListType)
  }).current

  const onRefresh = useRef(async () => {
    setRefreshing(true)
    await fetchData()
    setRefreshing(false)
  }).current

  useEffect(() => {
    if (store.PokerTables.isTransitionComplete) {
      store.PokerTables.setTransitionComplete(false)
    }
    return () => {
      store.HomeCashGamesGroups.clearList()
      unsubscribe.current && unsubscribe.current()
    }
  }, [])

  useEffect(() => {
    InteractionManager.runAfterInteractions(async () => {
      if (store.isLobbyConnected) {
        unsubscribe.current = await store.HomeCashGamesGroups.subscribe(gameListType)
        setFetchingData(false)
      } else {
        unsubscribe.current && unsubscribe.current()
      }
    })
  }, [store.isLobbyConnected])

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      {dropDownData.map(({ IconName, title, navigateTo, uri }, index) => (
        <TouchableOpacity key={`key-${index}`} activeOpacity={buttonActiveOpacity} style={styles.DropDownItem} onPress={() => { navigateTo && navigation.navigate(navigateTo, { uri: uri, title: title }); tooltipRef.current.toggleTooltip() } }>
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
        skipAndroidStatusBar={false}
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

  const openGameTables = useCallback(() => {
    InteractionManager.runAfterInteractions(() => {
      navigation.navigate('SwitchTabs', { screen: 'PokerTableMain', params: { openTableIds: null } })
    })
  }, [])

  const renderGoToPoker = () => {
    const numberOfTables = store.PokerTables.openTables.length
    return numberOfTables ? (
      <TouchableOpacity style={[styles.OpenTable, { bottom: 25 + (Device.insetBottom / 2) }]} onPress={openGameTables} activeOpacity={0.6}>
        <Text style={styles.OpenTableText}>{numberOfTables} Active Table{numberOfTables > 1 && 's'}</Text>
        <Icon name={'ios-arrow-forward'} color={colors.palette.whiteFF} size={14} style={{ marginRight: 11 }}/>
      </TouchableOpacity>
    ) : null
  }

  return (
    <View style={styles.Container}>
      {isCashGames
        ? <>
          <ScreenHeader
            rightComponent={getRightComponent()}
            title={customProps.title}
            showTitleDropDown
          />
          <FilterButtons filterDetails={filterDetails} />
        </>
        : null}
      <View style={styles.ListContainer}>
        {
          isFailed
            ? (<InternetError onPress={fetchData}/>)
            : (
              <GameList
                isLoading={isLoading}
                isRefreshing={isRefreshing}
                isPlaceholderVisible={isFetchingData || isLoading}
                list={filteredList}
                onRefresh={onRefresh}
                onItemPress={onPress}
              />
            )
        }
      </View>
      {renderGoToPoker()}
    </View>
  )
})
