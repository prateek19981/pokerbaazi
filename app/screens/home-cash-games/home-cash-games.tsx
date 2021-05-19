import * as React from 'react'
import { FunctionComponent, useEffect, useRef, useState } from 'react'
import { InteractionManager, Text, TouchableOpacity, View } from 'react-native'
import { Tooltip } from '../../components/tooltip/tooltip'
import { translate } from '../../i18n/translate'
import { observer } from 'mobx-react-lite'
import { CustomImageBackground, GenericErrorLottie, IconHeader } from '@components'
import { GameList } from './components/game-list/game-list'
import { colors, Icon } from '@theme'
import { useStores } from '@models'
import { CommonActions, StackActions, useNavigation } from '@react-navigation/native'

import { FilterButtons } from './components'
import { styles } from './home-cash-games.styles'
import { ScreenHeader } from '../../components/screen-header/screen-header'
import { GameListType } from '../../models/constants'
import { URL } from '../static-screen-urls'
import { images } from '@utils'
import FastImage from 'react-native-fast-image'
import { TinyCarousel } from '../../components/tiny-carousel/tiny-carousel'

const buttonActiveOpacity = 0.6

export interface HomeCashGamesProps {
  route: any,
  showBanners?: boolean
}

const customProps = {
  title: 'Cash Games',
  dropDownHeight: 100,
  dropDownWidth: 180,
}

const dropDownData = [
  {
    title: 'Leaderboards',
    IconName: 'lobby-drawer-leaderboard',
    navigateTo: 'Leaderboards',
    navigationParams: { screen: 'Cash', goBackRoute: 'HomeCashGames', goBackRouteParams: { gameListType: GameListType.cashGame } },
  },
  {
    title: 'How to play poker',
    IconName: 'leader-boards',
    navigateTo: 'BrowserView',
    navigationParams: { uri: URL.HOW_TO_PLAY_POKER }
  }
]

export const HomeCashGames: FunctionComponent<HomeCashGamesProps> = observer((props) => {
  const navigation = useNavigation()
  const store = useStores()
  const { isLoading, isFailed, filteredList, filterDetails } = store.HomeCashGamesGroups
  const { showBanners = true, route } = props
  const gameListType = route?.params?.gameListType
  const isCashGames = gameListType === GameListType.cashGame

  const [isRefreshing, setRefreshing] = useState(false)
  const [isFetchingData, setFetchingData] = useState(true)

  const tooltipRef = useRef(null)

  const cashGamesListBanners = store?.AppConfigStore?.banners?.cashGamesList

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
    if (store.PokerTables.isFocused && props?.route?.params?.from !== 'PokerTable') {
      InteractionManager.runAfterInteractions(() => {
        // For preventing crash when opening table using active badge in android
        setTimeout(() => {
          const popAction = StackActions.pop(1)
          navigation.dispatch(popAction)
        }, 200)

      })
    } else {
      navigation.setParams({ from: null })
    }
  }, [store.PokerTables.isFocused])

  useEffect(() => {
    InteractionManager.runAfterInteractions(async () => {
      if (store.isLobbyConnected) {
        await store.HomeCashGamesGroups.fetch(gameListType)
        setFetchingData(false)
      }
    })
  }, [store.isLobbyConnected])

  useEffect(() => {
    return () => {
      store.HomeCashGamesGroups.clearList()
    }
  }, [])

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      {dropDownData.map(({ IconName, title, navigateTo, navigationParams }, index) => (
        <TouchableOpacity key={`key-${index}`} activeOpacity={buttonActiveOpacity} style={styles.DropDownItem} onPress={() => { navigateTo && navigation.navigate(navigateTo, { title, ...navigationParams }); tooltipRef.current.toggleTooltip() } }>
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

  return (
    <View style={styles.Container}>
      <CustomImageBackground
        source={images['cash_background']}
        style={styles.ImageContainer}
        resizeMode={FastImage.resizeMode.cover}
      >
        {isCashGames
          ? <>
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
            <FilterButtons filterDetails={filterDetails} />
          </>
          : null}
        {cashGamesListBanners && showBanners && <TinyCarousel tournamentBanners={cashGamesListBanners} />}
        <View style={styles.ListContainer}>
          {
            isFailed
              ? (<GenericErrorLottie
                detail={translate(`emptyStateMessages.noInternetAvailable`)}
                actionText={translate(`emptyStateMessages.actionTextTryAgain`)}
                lottieSource={images['image_no_internet']}
                isLottie={false}
                isImage={true}
                onPress={fetchData}
              />)
              : (
                <GameList
                  isLoading={isLoading}
                  isRefreshing={isRefreshing}
                  isPlaceholderVisible={isFetchingData || isLoading}
                  list={filteredList}
                  onRefresh={onRefresh}
                  onItemPress={onPress}
                  showEmptyFooter = {gameListType === GameListType.practiceGame}
                />
              )
          }
        </View>
      </CustomImageBackground>
    </View>
  )
})
