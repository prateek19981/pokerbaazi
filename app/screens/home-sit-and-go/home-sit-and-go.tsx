import * as React from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { InteractionManager, Text, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { GenericErrorLottie, IconHeader, ScreenHeader } from '@components'
import { TourneyList } from '../../components/tourney-list/tourney-list'
import { styles } from './home-sit-and-go.styles'
import { AppHaptics, Device, images } from '@utils'
import { useStores } from '@models'
import { LobbyType } from '../../models/constants'
import { colors, Icon } from '@theme'
import { Tooltip } from '../../components/tooltip/tooltip'
import { CommonActions, StackActions, useFocusEffect, useNavigation } from '@react-navigation/native'
import { URL } from '../static-screen-urls'
import { translate } from '../../i18n'
import { SngList } from './components/sng-list/sng-list'
import { FilterButtons } from './components/filter-buttons/filter-buttons'
import { TinyCarousel } from '../../components/tiny-carousel/tiny-carousel'

export interface MainTourneyProps {
  navigation: any
  route: {
    params: {
      from?: string
      tab?: string
    }
  }
}

const customProps = {
  title: 'Sit & Go',
  arrowImg: 'header-back',
  headerIcon1: 'header-question',
  headerIcon2: 'header-wallet',
  headerIcon3: 'header-more',
  dropDownIcon1: 'my-tickets',
  dropDownIcon2: 'registered-tourneys',
  dropDownIcon3: 'leader-boards',
  dropDownIcon4: 'leader-boards',
  dropDownIcon5: 'leader-boards',
  dropDownText1: 'My Tickets',
  dropDownText2: 'Registered Tourneys',
  dropDownText3: 'Leaderboards',
  dropDownText4: 'Tutorial',
  dropDownText5: 'How to play tournaments',
  dropDownHeight: 100,
  dropDownWidth: 200,
}

const dropDownData = [
  {
    title: 'Leaderboards',
    IconName: 'lobby-drawer-leaderboard',
    navigateTo: 'Leaderboards',
    navigationParams: { uri: '', screen: 'Tournament', goBackRoute: null, goBackRouteParams: null },
  },
  {
    title: 'How to play poker',
    IconName: 'leader-boards',
    navigateTo: 'BrowserView',
    navigationParams: { uri: URL.HOW_TO_PLAY_POKER },
  }
]

const buttonActiveOpacity = 0.6

export const HomeSitAndGo: React.FunctionComponent<MainTourneyProps> = observer(props => {
  const navigation = useNavigation()
  const store = useStores()
  const tooltipRef = useRef(null)
  const { isLoading, isFailed, filteredList, setShowSngLoader, showSngLoader, filterDetails } = store.HomeSitAndGoList
  const tournamentBanners = store?.AppConfigStore?.tournamentList

  const [isRefreshing, setRefreshing] = useState(false)

  const self = useRef({
    isLoading,
    isRefreshing,
    unsubscribeVibration: null,
  }).current

  self.isLoading = isLoading
  self.isRefreshing = isRefreshing

  const fetchData = useRef(async() => {
    await store.HomeSitAndGoList.fetch(LobbyType.sng)
  }).current

  const getTourneyList = useRef(async () => {
    try {
      setRefreshing(true)
      await fetchData()
    } finally {
      setRefreshing(false)
    }
  }).current

  const openCashier = useRef(() => { navigation.navigate('Cashier') }).current

  useEffect(() => {
    if (store.PokerTables.isFocused && props?.route?.params?.from !== 'PokerTable') {
      InteractionManager.runAfterInteractions(() => {
        // For preventing crash when opening table using active badge in android
        setTimeout(() => {
          const numberOfRoutesToPop = store.NavigationState.currentRouteName === 'HomeSitAndGo' ? 1 : 2
          const popAction = StackActions.pop(numberOfRoutesToPop)
          navigation.dispatch(popAction)
        }, 200)

      })
    } else {
      navigation.setParams({ from: null })
    }
  }, [store.PokerTables.isFocused])

  useFocusEffect(useCallback(() => { // Why to use useFocusEffect here
    if (store.isLobbyConnected) {
      InteractionManager.runAfterInteractions(async () => {
        await store.HomeSitAndGoList.fetch(LobbyType.sng)
        setShowSngLoader(false)
        self.unsubscribeVibration = props.navigation.addListener('tabPress', e => {
          store.PokerTables.isVibrationSelected && AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Error)
        })
      })
    }
  }, [store.isLobbyConnected]))

  useEffect(() => {
    (async () => { if (!showSngLoader && store.isLobbyConnected) { await getTourneyList() } })()
  }, [store.isLobbyConnected])

  useEffect(() => {
    return () => {
      store.HomeSitAndGoList.clearList()
      self.unsubscribeVibration && self.unsubscribeVibration()
    }
  }, [])

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      {dropDownData.map(({ IconName, title, navigateTo, navigationParams }, index) => (
        <TouchableOpacity key={`key-${index}`}
          activeOpacity={buttonActiveOpacity}
          style={styles.DropDownItem}
          onPress={() => {
            navigateTo &&
            navigation.navigate(navigateTo, { title, ...navigationParams })
            tooltipRef.current.toggleTooltip()
          }}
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
        onPress={openCashier}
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
      <>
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
      <TinyCarousel tournamentBanners={tournamentBanners} />
      <>
        {isFailed
          ? <GenericErrorLottie
            detail={translate(`emptyStateMessages.noInternetAvailable`)}
            actionText={translate(`emptyStateMessages.actionTextTryAgain`)}
            lottieSource={images['image_no_internet']}
            isLottie={false}
            isImage={true}
            onPress={fetchData}
          />
          : <SngList
            list={filteredList}
            onRefresh={getTourneyList}
            isRefreshing={isRefreshing}
            isPlaceholderVisible={showSngLoader || isLoading}
          />}
      </>
    </View>
  )
})
