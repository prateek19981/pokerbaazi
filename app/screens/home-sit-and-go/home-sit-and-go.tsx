import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Animated, Keyboard, NativeScrollEvent, NativeSyntheticEvent, View } from 'react-native'
import { CommonActions, useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CustomImage,
  CustomText,
  CustomTouchableOpacity,
  FilterButtonsNew,
  GenericErrorLottie,
  HeaderAddCashButton,
  Icon,
  IconHeader,
  ScreenHeader,
  Tooltip,
} from '@components'
import { images, TRACK_EVENTS } from '@utils'
import { useStores } from '@models'
import { GAME_LIST_TYPE, LOBBY_TYPE, SNG_FILTERS } from '@constants'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { config } from '@config'

import { SngList } from './components/sng-list/sng-list'

import { HomeSitAndGoProps } from './home-sit-and-go.props'
import { FILTERS_CONTAINER_HEIGHT, makeStyles } from './home-sit-and-go.styles'
import { HomeSNGNavigator } from '../../navigation/home-sng-navigator'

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
  dropDownHeight: 180,
  dropDownWidth: 180,
}

const dropDownData = [
  {
    title: 'Leaderboards',
    IconName: 'lobby-drawer-leaderboard',
    navigateTo: 'Leaderboards',
    navigationParams: { uri: '', screen: 'Tournament', goBackRoute: null, goBackRouteParams: null },
  },
  {
    title: `My Sit & Go's`,
    IconName: 'registered-tourneys',
    navigateTo: 'HomeTourneyRegistered',
    navigationParams: { lobbyType: LOBBY_TYPE.SNG, uri: '' },
  },
  {
    title: 'What is a Sit & Go?',
    IconName: 'more-about',
    navigateTo: 'BrowserView',
    navigationParams: { uri: config.HOW_TO_PLAY_SNG },
  },
  {
    title: 'How to play poker',
    IconName: 'more-about',
    navigateTo: 'BrowserView',
    navigationParams: { uri: config.HOW_TO_PLAY_POKER },
  }
]

const SNGTabIcon = ({ imageUri }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.TabView}>
      <CustomImage style={styles.TabImage} source={imageUri || images['image_all_active_icon']} />
    </View>
  )
}

export const HomeSitAndGo: React.FunctionComponent<HomeSitAndGoProps> = observer((props) => {
  const navigation = useNavigation()
  const store = useStores()
  const tooltipRef = useRef(null)

  const { route } = props
  const onlyCompleted = !!route.params?.onlyCompleted

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { isFailed, filteredList, headsUpList, multiwayList } = store.HomeSitAndGoListStore
  const { registeredTourneyList } = store.HomeTourneysListStore

  const translateY = useRef(new Animated.Value(0)).current
  const isFiltersVisible = useRef(true)
  const scrollYPosition = useRef(0)

  const sngBanners = store.AppStaticConfigStore.sitAndGoConfig?.showBanners ? store?.AppConfigStore?.sitAndGoList : []

  const [isRefreshing, setRefreshing] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const fetchTourneyList = useRef(async (isRefreshing = false) => {
    const loaderSetter = isRefreshing ? setRefreshing : setIsLoading
    loaderSetter(true)
    const isSuccess = await store.HomeSitAndGoListStore.fetchSngList(LOBBY_TYPE.SNG, true, onlyCompleted)
    if (isSuccess) {
      loaderSetter(false)
    }
  }).current

  const onToolTipItemPress = useRef(async (navigateTo: string, title: any, navigationParams: any) => {
    await tooltipRef.current.toggleTooltip()
    navigation.navigate(navigateTo, { title, ...navigationParams })
  }).current

  const onBackButtonPress = useRef(() => {
    if (onlyCompleted) {
      navigation.goBack()
    } else {
      navigation.dispatch((state) => (
        CommonActions.reset({
          ...state,
          history: []
        })))
      navigation.navigate('LobbyNavigator')
    }
  }).current

  const onTourneyRefresh = useRef(() => {
    fetchTourneyList(true)
  }).current

  const tabs = [{
    name: 'TAB1',
    list: filteredList,
    label: 'All',
    image: <SNGTabIcon imageUri={images.image_game_cards} />,
  }, {
    name: 'TAB2',
    list: headsUpList,
    label: '1 v 1',
    image: <SNGTabIcon imageUri={images.image_sng_heads_up_icon} />,
  }, {
    name: 'TAB3',
    list: multiwayList,
    label: "Multi-Way",
    image: <SNGTabIcon imageUri={images.image_sng_multi_way_icon} />,
  }]

  useFocusEffect(useCallback(() => { // Why to use useFocusEffect here
    if (store.isLobbyConnected) {
      fetchTourneyList(false)
    }
  }, [store.isLobbyConnected, onlyCompleted]))

  useEffect(() => {
    if (store.isLobbyConnected) {
      fetchTourneyList(false)
    }
  }, [store.isLobbyConnected, onlyCompleted])

  useEffect(() => {
    return () => {
      store.HomeSitAndGoListStore.clearList()
    }
  }, [])

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      {dropDownData.map(({ IconName, title, navigateTo, navigationParams }, index) => (
        <CustomTouchableOpacity
          key={`key-${index}`}
          style={styles.DropDownItem}
          onPress={() => onToolTipItemPress(navigateTo, title, navigationParams)}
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

  const onScrollListener = useRef((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const newScrollYPosition = e?.nativeEvent?.contentOffset?.y
    Keyboard.dismiss()

    if (newScrollYPosition > FILTERS_CONTAINER_HEIGHT && newScrollYPosition !== scrollYPosition.current) {

      const direction = newScrollYPosition > scrollYPosition.current ? 'up' : 'down'

      if (direction === "up") {

        if (isFiltersVisible.current) {
          isFiltersVisible.current = false
          Animated.timing(translateY, {
            toValue: -FILTERS_CONTAINER_HEIGHT,
            useNativeDriver: true,
            duration: 500
          }).start()
        }

      } else if (direction === "down") {
        if (!isFiltersVisible.current) {
          isFiltersVisible.current = true
          Animated.timing(translateY, {
            toValue: 0,
            useNativeDriver: true,
            duration: 500
          }).start()
        }
      }
      scrollYPosition.current = newScrollYPosition
    }

  }).current

  const AnimatedFilters = useMemo(() => (
    <View style={styles.FiltersContainer} pointerEvents={"box-none"}>
      <Animated.View style={[styles.FiltersAnimatedContainer, { transform: [{ translateY }] }]}>
        <FilterButtonsNew
          filterDetails={store.HomeSitAndGoListStore.filterDetails}
          showViewAll={false}
          filters={SNG_FILTERS}
          eventName={TRACK_EVENTS.SNG_FILTER_APPLIED}
          isSng={true}
        />
      </Animated.View>
    </View>
  ), [isDark])

  const showFilters = useRef(() => {
    if (!isFiltersVisible.current) {
      isFiltersVisible.current = true
      translateY.setValue(0)
    }
  }).current

  return (
    <View style={styles.Container}>
      <ScreenHeader
        rightComponent={getRightComponent()}
        title={onlyCompleted ? `Completed SNG's` : customProps.title}
        showTitleDropDown
        onBackButtonPress={onBackButtonPress}
      />
      <View style={styles.FiltersListParentContainer}>
        {AnimatedFilters}
        <HomeSNGNavigator
          tabs={tabs}
          tabPress={showFilters}
          {...props}
          renderScreen={(props, tab) => (
            <>
              {
                isFailed
                  ? (
                    <GenericErrorLottie
                      detail={translate(`emptyStateMessages.noInternetAvailable`)}
                      actionText={translate(`emptyStateMessages.actionTextTryAgain`)}
                      lottieSource={images['image_no_internet']}
                      isLottie={false}
                      isImage={true}
                      onPress={fetchTourneyList}
                    />
                    ) : (
                    <SngList
                      list={tab.list}
                      registeredTourneyList={registeredTourneyList}
                      onRefresh={onTourneyRefresh}
                      isRefreshing={isRefreshing}
                      isPlaceholderVisible={isLoading}
                      onScrollListener={onScrollListener}
                      tabFocused={props.navigation.isFocused()}
                      banners={sngBanners}
                      onlyCompleted={onlyCompleted}
                      listType={GAME_LIST_TYPE.SIT_AND_GO}
                    />
                    )
              }
            </>
          )}
        />
      </View>
    </View>
  )
})
