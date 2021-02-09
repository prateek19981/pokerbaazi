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
  const tooltipRef = useRef(null)

  const { isLoading, filteredList, fetch, subscribe, clearList, isTimeout, filterDetails } = store.HomeCashGamesGroups

  const gameListType = props?.route?.params?.gameListType
  const isCashGames = gameListType === GameListType.cashGame

  const [isRefreshing, setRefreshing] = useState(false)
  const [isMount, setMount] = useState(false)
  const timer = useRef(null)

  const self = useRef({
    isLoading,
    isRefreshing,
    unsubscribe: null,
  }).current

  self.isLoading = isLoading
  self.isRefreshing = isRefreshing

  const onPress = useRef((item) => {
    const { isLoading, isRefreshing } = self

    if (!isLoading || !isRefreshing) {
      navigation.navigate('HomeCashGamesItemModal', { item })
    }
  }).current

  const onRefresh = useRef(async () => {
    try {
      setRefreshing(true)
      await fetch(gameListType)
    } finally {
      setRefreshing(false)
    }
  }).current

  useEffect(() => {
    if (store.PokerTables.isTransitionComplete) {
      store.PokerTables.setTransitionComplete(false)
    }
  }, [])

  useEffect(() => {
    return () => {
      clearList()
    }
  }, [clearList])

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(async () => {
      self.unsubscribe = await subscribe(gameListType)

      // fix: transition animation
      timer.current = setTimeout(() => {
        setMount(true)
      }, 200)
    })

    return () => {
      task.cancel()
      clearTimeout(timer.current)
      if (self.unsubscribe) {
        self.unsubscribe()
      }
    }
  }, [self, subscribe])

  const isPlaceholderVisible = !isMount || isLoading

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

  const openGameTables = useCallback(() => {
    // console.log(Date.now(), 'Navigating to PokerTableMain')
    InteractionManager.runAfterInteractions(() => {
      // console.log(Date.now(), 'Navigating to PokerTableMain - calling navigate')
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
          isTimeout
            ? (<InternetError connectionStatus={() => {}}/>)
            : (
              <GameList
                isLoading={isLoading}
                isRefreshing={isRefreshing}
                isPlaceholderVisible={isPlaceholderVisible}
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
