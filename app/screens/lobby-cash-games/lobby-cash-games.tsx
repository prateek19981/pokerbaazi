import * as React from 'react'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { FunctionComponent, useEffect, useState, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import {
  StatusBar,
  View,
  GestureResponderEvent,
  Text,
  InteractionManager,
  TouchableOpacity,
  Dimensions,
  FlatList,
  TouchableWithoutFeedback,
  ScrollView,
  Animated,
} from 'react-native'
import {
  LobbyCashGamesModal,
  LobbyGamesHeader,
  LobbyCashGamesList,
  InternetConnectionErrorState,
  LobbyCashGamesFilterModal,
  LobbyLoader,
  lobbyCashGamesFilterStyles,
} from '../../components'
import styles from './../lobby-welcome/lobby-welcome.styles'
import { filters } from '../../models/lobby-cash-games-filter'
import { useStores } from '../../models/root-store'
import { LobbyCashGamesItemInterface } from '../../models/lobby-cash-games-item'
import { applySnapshot } from 'mobx-state-tree'
import NetInfo from '@react-native-community/netinfo'
import { InternetConnectionModal } from '../../components/internet-connection-error-state/internet-connection-modal/internet-connection-modal'
import { LobbyReconnectingLoader } from '../../components/internet-connection-error-state/lobby-reconnecting-modal/lobby-reconnecting-loader'
import Modal from 'react-native-modal'
import CardView from 'react-native-cardview'
import { lobbyGamesHeaderStyles as modalStyles } from '../../components/lobby-games-header/lobby-games-header.styles'
import MyTickets from '../../components/lobby-games-header/assets/my-tickets.svg'
import RegisteredTourneys from '../../components/lobby-games-header/assets/registered-tourneys.svg'
import LeaderBoards from '../../components/lobby-games-header/assets/leader-boards.svg'
import QuestionIcon from '../../components/lobby-games-header/assets/question-icon.svg'
import WalletIcon from '../../components/lobby-games-header/assets/wallet-icon.svg'
import Ellipsis from '../../components/lobby-games-header/assets/ellipsis.svg'
import BackIcon from '../../components/lobby-games-header/assets/back-icon.svg'
import CrossIcon from '../../components/lobby-games-header/assets/cross-icon.svg'
import { BlurView } from '@react-native-community/blur'
import LobbyFilterIcon from '../../components/lobby-cash-games-filter/assets/lobby-filter-icon.svg'
import CrossIconBlue from '../../components/lobby-cash-games-filter/assets/cross-icon.svg'
import { Color } from '../../utils/colors'

const blindsFilterValues = ['Low', 'Mid', 'High']
const buyInFilterValues = ['Low', 'Mid', 'High']
const gameTypeFilterValues = ['Texas', 'PLO']
const sortByValues = [
  { label: 'Players: High to Low', value: 0 },
  { label: 'Players: Low to High', value: 1 },
  { label: 'Stakes: High to Low', value: 2 },
  { label: 'Stakes: Low to High', value: 3 },
]
const filterOptions = ['Sort By', 'Blinds', 'Game Type', 'Buy In']

const ANIMATION_DURATION = 250

export interface LobbyCashGamesProps { }

const customProps = {
  title: 'Cash Games',
  arrowImg: BackIcon,
  headerIcon1: QuestionIcon,
  headerIcon2: WalletIcon,
  headerIcon3: Ellipsis,
  dropDownIcon1: MyTickets,
  dropDownIcon2: RegisteredTourneys,
  dropDownIcon3: LeaderBoards,
  dropDownIcon4: LeaderBoards,
  dropDownIcon5: LeaderBoards,
  dropDownText1: 'Item1',
  dropDownText2: 'Item2',
  dropDownText3: 'Item3',
  dropDownText4: 'Item4',
  dropDownText5: 'Item5',
  dropDownHeight: 209,
  dropDownWidth: 213,
}

export const LobbyCashGames: FunctionComponent<LobbyCashGamesProps> = observer(props => {
  const { lobbyCashGamesStore, lobbyCashGamesTableStore, loginStore, lobbyCashGamesFilterStore } = useStores()

  // const insets = useSafeAreaInsets()
  const isFocused = useIsFocused()
  const [showModal, setShowModal] = useState(false)
  const [showConnectionModal, setShowConnectionModal] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  const [selectedItemTables, setSelectedItemTables] = useState(null)
  const [connected, setConnected] = useState(false)
  const [internetConnectionStatus, setInternetConnectionStatus] = useState(false)
  const [emptyState, setEmptyState] = useState(false)
  const [showTooltip, setTooltip] = useState(false)
  const [navigationScreen, setNavigationScreen] = useState(false)
  const flatListRef = useRef(null)
  const _filterButton = filters.map(() => useRef(null))
  const navigation = useNavigation()
  let contentOffsetY = 0
  const pageOffsetY = 0
  const [opacityValue] = useState(new Animated.Value(1))
  const [opacityValueText] = useState(new Animated.Value(0))
  const [numberOfFilters, setNumberOfFilters] = useState(lobbyCashGamesFilterStore.getNumberOfFilters());

  const [itemVar, setItemVar] = useState(null)
  const buttons = filters.map(() => ({
    check: useState(false),
    value: useState(new Animated.Value(0)),
    state: useState(false),
  }))

  const infoActionMethod = () => {
    setTooltip(true)
  }

  const blurModalToggle = () => {
    setNavigationScreen(true)
  }

  useEffect(() => {
    // navigation.setOptions({ toggleDropDown: infoActionMethod, toggleModal: blurModalToggle })
    navigation.setOptions({
      headerCenter: () => (
        <TouchableOpacity
          style={{ flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' }}
          onPress={blurModalToggle}
        >
          <Text style={modalStyles.TitleText}>{customProps.title}</Text>
          <View style={modalStyles.HeaderTextTriangle} />
        </TouchableOpacity>
      ),
      headerRight: () => (
        <View style={modalStyles.ActionsContainer}>
          <TouchableOpacity
            activeOpacity={0.6}
            style={modalStyles.IconStyle}
            hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
          >
            <customProps.headerIcon2 />
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={infoActionMethod}
            style={modalStyles.IconStyle}
            hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
          >
            <customProps.headerIcon3 />
          </TouchableOpacity>
        </View>
      ),
    })
  })

  useEffect(() => {
    //   if (isFocused) {
    //     NetInfo.fetch().then(state => {
    //       setInternetConnectionStatus(!state.isConnected)
    //       setConnected(state.isConnected)
    //     })
    //   }
    // }, [isFocused])

    const unsubscribe = NetInfo.addEventListener(state => {
      if (state.isConnected === true) {
        setConnected(true)
        // setLoader(true)
      } else {
        setConnected(false)
      }
    })
    return () => unsubscribe()
  }, [])

  const getIdentifier = title => {
    if (title === 'Texas' || title === 'PLO') {
      return 'gameType'
    } else {
      return 'blinds'
    }
  }

  const animateFilterButtonPress = (identifier, index, title) => {
    Animated.timing(buttons[index].value[0], {
      duration: ANIMATION_DURATION,
      useNativeDriver: false,
      toValue: (identifier === 'gameType'
        ? lobbyCashGamesFilterStore.getCurrentGameTypeState(title)
        : lobbyCashGamesFilterStore.getCurrentBlindsState(title))
        ? 0
        : 1,
    }).start()
  }
  const applyCrossFadeAnim = (textAnimValue, imageAnimValue) => {
    Animated.timing(opacityValueText, {
      toValue: textAnimValue,
      duration: 250,
      useNativeDriver: true,
    }).start()
    Animated.timing(opacityValue, {
      toValue: imageAnimValue,
      duration: 250,
      useNativeDriver: true,
    }).start()
  }
  const handleFilterButtonPress = (identifier, index, title) => {
    animateFilterButtonPress(identifier, index, title)
    getIdentifier(title) === 'gameType'
      ? lobbyCashGamesFilterStore.setFilter(
        'gameType',
        title,
        !lobbyCashGamesFilterStore.getCurrentGameTypeState(title),
      )
      : lobbyCashGamesFilterStore.setFilter(
        'blinds',
        title,
        !lobbyCashGamesFilterStore.getCurrentBlindsState(title),
      )
    const numberOfFilters = lobbyCashGamesFilterStore.getNumberOfFilters();
    if (numberOfFilters > 0) {
      applyCrossFadeAnim(1, 0)
    } else {
      applyCrossFadeAnim(0, 1)
    }
    setNumberOfFilters(numberOfFilters);
  }

  useEffect(() => {
    gameTypeFilterValues.map((title, index) => {
      if (lobbyCashGamesFilterStore.getCurrentGameTypeState(title)) {
        lobbyCashGamesFilterStore.setFilter(
          'gameType',
          title,
          !lobbyCashGamesFilterStore.getCurrentGameTypeState(title),
        )
        handleFilterButtonPress(getIdentifier(title), index, title)
      }
    })
    blindsFilterValues.map((title, index) => {
      if (lobbyCashGamesFilterStore.getCurrentBlindsState(title)) {
        lobbyCashGamesFilterStore.setFilter(
          'blinds',
          title,
          !lobbyCashGamesFilterStore.getCurrentBlindsState(title),
        )
        handleFilterButtonPress(getIdentifier(title), index + 2, title)
      }
    })
  }, [])

  // NOTE: These values are consistent with YouTube
  // header/footer, this is approved by Avneet. Do
  // not change.
  // const hasNotch = DeviceInfo.hasNotch()
  // console.warn(hasNotch, 'hasNotch')
  // let headerHeight = 44 + (insets.top < 30 ? insets.top + 20 : insets.top)

  const { width: viewportWidth, height: viewportHeight } = Dimensions.get('window')

  // This is an experimentally defined fix for Android without notches.
  // if (headerHeight <= 68) headerHeight += 10
  // let headerHeight = 60 + insets.top
  // const windowHeight = Dimensions.get('window').height
  // if (windowHeight < 660) {
  //   headerHeight = 40 + insets.top
  // }
  const handleModalClose = () => {
    // setShowModal(false)
    applySnapshot(lobbyCashGamesTableStore, {
      list: [],
      time: null,
      wait: false,
    })
    navigation.goBack()
  }

  const handleConnectionModalClose = () => {
    setShowConnectionModal(false)
  }
  const getConnectionStatus = () => {
    NetInfo.fetch().then(state => {
      setInternetConnectionStatus(!state.isConnected)
    })
  }

  const [toggleFilter, setToggleFilter] = useState(false)
  const [modalVisible, setModalVisible] = useState(false)

  let dataArr: any = [
    { title: 'Home', key: 'home' },
    {
      title: 'Cash Games',
      key: 'cashGames',
    },
    { title: 'Tournaments', key: 'tournaments' },
    { title: 'OFC', key: 'ofc' },
    {
      title: 'Freerolls & Practice',
      key: 'freeRollsAndPractice',
    },
    { title: 'Sit & Go', key: 'sitAndGo' },
  ]
  const addingValuesInListOnEndReached = () => {
    const i = dataArr.length
    dataArr.push({ title: 'Home', key: 'home' + i })
    dataArr.push({ title: 'Cash Games', key: 'cashGames' + i })
    dataArr.push({ title: 'Tournaments', key: 'tournaments' + i })
    dataArr.push({ title: 'OFC', key: 'ofc' + i })
    dataArr.push({ title: 'Freerolls & Practice', key: 'freeRollsAndPractice' + i })
    dataArr.push({ title: 'Sit & Go', key: 'sitAndGo' + i })
  }
  const scrollToOffset = offset => {
    // eslint-disable-next-line no-unused-expressions
    flatListRef.current !== null
      ? flatListRef.current.scrollToOffset({ animated: false, offset })
      : null
  }
  const loadMoreOnTop = () => {
    const i = dataArr.length
    dataArr.unshift({ title: 'Sit & Go', key: 'sitAndGo' + i })
    dataArr.unshift({ title: 'Freerolls & Practice', key: 'freeRollsAndPractice' + i })
    dataArr.unshift({ title: 'OFC', key: 'ofc' + i })
    dataArr.unshift({ title: 'Tournaments', key: 'tournaments' + i })
    dataArr.unshift({ title: 'Cash Games', key: 'cashGames' + i })
    dataArr.unshift({ title: 'Home', key: 'home' + i })
    const newOffset = pageOffsetY + 690
    contentOffsetY = newOffset
    scrollToOffset(newOffset)
  }
  const onScrollMomentum = e => {
    const contentOffset = e.nativeEvent.contentOffset.y
    contentOffsetY < contentOffset ? addingValuesInListOnEndReached() : loadMoreOnTop()
    contentOffsetY = contentOffset
  }
  const navigatingToScreens = () => {
    setNavigationScreen(false)
  }
  const _renderListItem = ({ item }) => {
    return (
      <TouchableWithoutFeedback
        style={modalStyles.FlatListItem}
        onPress={() => {
          navigatingToScreens()
          setItemVar(item)
        }}
      >
        <Text
          style={
            customProps.title === item.title
              ? {
                ...modalStyles.NavigationTextNormal,
                ...{ fontFamily: 'FiraSans-Medium', fontSize: 20 },
              }
              : modalStyles.NavigationTextNormal
          }
        >
          {item.title}
        </Text>
      </TouchableWithoutFeedback>
    )
  }

  const switchToCashGames = React.useMemo(
    () => () => {
      setItemVar(null)
      navigation.navigate('LobbyCashGames')
    },
    [navigation],
  )

  const switchToTournament = React.useMemo(
    () => () => {
      setItemVar(null)
      navigation.navigate('LobbyTournament')
    },
    [navigation],
  )

  const switchToWelcome = React.useMemo(
    () => () => {
      setItemVar(null)
      navigation.navigate('DrawerNavigation')
    },
    [navigation],
  )

  const switchToOfc = React.useMemo(
    () => () => {
      setItemVar(null)
      navigation.navigate('LobbyOfc')
    },
    [navigation],
  )

  const navigationMethod = () => {
    if (itemVar && itemVar.title === 'Home') {
      switchToWelcome()
    } else if (itemVar && itemVar.title === 'Cash Games') {
      switchToCashGames()
    } else if (itemVar && itemVar.title === 'Tournaments') {
      switchToTournament()
    } else if (itemVar && itemVar.title === 'OFC') {
      switchToOfc()
    }
  }

  const blurModal = () => (
    <Modal
      isVisible={navigationScreen}
      animationIn="fadeIn"
      animationOut="fadeOut"
      animationOutTiming={300}
      backdropOpacity={0.5}
      coverScreen={false}
      onModalHide={() => navigationMethod()}
      backdropColor={Color.GREY_36}
    >
      <BlurView
        style={[
          modalStyles.BlurStyle,
          { height: viewportHeight + 300, width: viewportWidth + 100 },
        ]}
        blurType="dark"
        blurAmount={20}
        reducedTransparencyFallbackColor={Color.WHITE}
      />
      <View style={modalStyles.FlatListView}>
        <FlatList
          data={dataArr}
          onScrollBeginDrag={onScrollMomentum}
          renderItem={_renderListItem}
          onEndReachedThreshold={0.1}
          onEndReached={addingValuesInListOnEndReached}
          showsVerticalScrollIndicator={false}
          refreshing={false}
          ref={flatListRef}
          // onRefresh={loadMoreOnTop}
          overScrollMode={'never'}
          bounces={false}
          removeClippedSubviews={true}
          getItemLayout={(data, index) => ({
            index,
            offset: 60 * index,
            length: 60,
          })}
        />
      </View>
      <CrossIcon
        style={modalStyles.CrossIconStyle}
        onPress={() => {
          dataArr = []
          setNavigationScreen(v => !v)
        }}
      />
    </Modal>
  )

  const eachCardHeight = 82 + 24
  // const numberOfCards = (Dimensions.get('window').height - headerHeight - 20 - 16 - 10 - 17 - 6) / eachCardHeight

  return (
    <View style={styles.Root}>
      {/* <StatusBar barStyle="light-content" translucent={false} backgroundColor={Color.BLUE_04} /> */}

      {/* <LobbyGamesHeader */}
      {/*  // TODO: Add following props to component */}
      {/*  // showNotifications={true} */}
      {/*  // welcomeScreen={false} */}
      {/*  // userAvatarId={data[0].avatarId} */}
      {/*  // userNickname={data[0].userNickname} */}
      {/*  // onAddBalance={() => {}} */}
      {/*  style={{ */}
      {/*    // height: headerHeight, */}
      {/*    zIndex: 2, */}
      {/*  }} */}
      {/*  preset={'cash-games'} */}
      {/*  infoIconAction={() => infoActionMethod} */}
      {/*  blurModalToggle={() => blurModalToggle} */}
      {/* /> */}

      {/* {internetConnectionStatus ? ( */}
      {/*  <InternetConnectionErrorState connectionStatus={getConnectionStatus} /> */}
      {/* ) : loader ? ( */}

      {
        <>
          {/* <LobbyCashGamesModal
            item={selectedItem}
            itemTables={selectedItemTables}
            visible={showModal}
            loading={lobbyCashGamesTableStore.wait}
            onClose={handleModalClose}
            connectionStatus={connected}
          /> */}
          {/* <LobbyCashGamesFilterModal
            blindsFilterValues={blindsFilterValues}
            buyInFilterValues={buyInFilterValues}
            gameTypeFilterValues={gameTypeFilterValues}
            sortByValues={sortByValues}
            filterOptions={filterOptions}
            handleFilterButtonPress={handleFilterButtonPress}
            filters={filters}
            visible={modalVisible}
            toggleModal={() => setModalVisible(!modalVisible)}
          /> */}
          <View style={styles.PanelContainer}>
            <View style={lobbyCashGamesFilterStyles.Wrapper}>
              <ScrollView
                style={lobbyCashGamesFilterStyles.ScrollViewContainer}
                contentContainerStyle={lobbyCashGamesFilterStyles.FilterPanelContentContainerStyle}
                horizontal={true}
                bounces={false}
                overScrollMode={'always'}
                showsHorizontalScrollIndicator={false}
              >
                <View>
                  <TouchableOpacity
                    style={lobbyCashGamesFilterStyles.OverlayFilterButtonContainer}
                    activeOpacity={0.75}
                    onPress={() => {
                      navigation.navigate('LobbyCashGamesFilterModal')
                      // setToggleFilter(!toggleFilter)
                      // setModalVisible(true)
                    }}
                  >
                    {/* {lobbyCashGamesFilterStore.getNumberOfFilters() > 0 ? ( */}
                    <Animated.View
                      style={[
                        lobbyCashGamesFilterStyles.NumberOfFiltersContainer,
                        {
                          opacity: opacityValueText,
                          transform: [
                            {
                              scale: opacityValueText.interpolate({
                                inputRange: [0, 1],
                                outputRange: [0, 1],
                              }),
                            },
                          ],
                        },
                      ]}
                    >
                      <Text style={lobbyCashGamesFilterStyles.NumberOfFiltersText}>
                        {numberOfFilters}
                      </Text>
                    </Animated.View>
                    {/* ) : ( */}
                    <Animated.View
                      style={[
                        lobbyCashGamesFilterStyles.FilterOverlayIconContainer,
                        {
                          opacity: opacityValue,
                          transform: [
                            {
                              scale: opacityValue.interpolate({
                                inputRange: [0, 1],
                                outputRange: [0, 1],
                              }),
                            },
                          ],
                        },
                      ]}
                    >
                      <LobbyFilterIcon
                        height={10}
                        width={10}
                        style={lobbyCashGamesFilterStyles.FilterOverlayIcon}
                      />
                    </Animated.View>
                    {/* )} */}
                    <Text style={lobbyCashGamesFilterStyles.ButtonTitle}>Filter</Text>
                  </TouchableOpacity>
                </View>
                <ScrollView horizontal={true}>
                  {filters.map((title, index) => {
                    const titleColor = buttons[index].value[0].interpolate({
                      inputRange: [0, 1],
                      outputRange: [
                        lobbyCashGamesFilterStyles.ButtonTitle.color,
                        lobbyCashGamesFilterStyles.ButtonTitleChecked.color,
                      ],
                    })

                    // const backgroundColor = buttons[index].value[0].interpolate({
                    //   inputRange: [0, 1],
                    //   outputRange: [
                    //     styles.ButtonBackground.backgroundColor,
                    //     styles.ButtonBackgroundChecked.backgroundColor,
                    //   ],
                    // })

                    const borderColor = buttons[index].value[0].interpolate({
                      inputRange: [0, 1],
                      outputRange: [
                        lobbyCashGamesFilterStyles.ButtonBorder.borderColor,
                        lobbyCashGamesFilterStyles.ButtonBorderChecked.borderColor,
                      ],
                    })

                    const iconWidth = buttons[index].value[0].interpolate({
                      inputRange: [0, 1],
                      outputRange: [0, 12 + 4],
                    })

                    const iconOpacity = buttons[index].value[0]

                    const iconScale = buttons[index].value[0]

                    const iconContainerStyle = {
                      width: iconWidth,
                      opacity: iconOpacity,
                      transform: [{ scale: iconScale }],
                    }

                    return (
                      <TouchableOpacity
                        key={'button-' + index}
                        style={lobbyCashGamesFilterStyles.ButtonContainer}
                        activeOpacity={0.75}
                        ref={_filterButton[index]}
                        onPress={() => {
                          handleFilterButtonPress(getIdentifier(title), index, title)
                        }}
                      >
                        <Animated.View style={lobbyCashGamesFilterStyles.ButtonBackground}>
                          <Animated.View
                            style={[lobbyCashGamesFilterStyles.ButtonBorder, { borderColor }]}
                          >
                            <Animated.Text
                              style={[lobbyCashGamesFilterStyles.ButtonTitle, { color: titleColor }]}
                            >
                              {title}
                            </Animated.Text>
                            <Animated.View
                              style={[lobbyCashGamesFilterStyles.IconContainer, iconContainerStyle]}
                            >
                              <CrossIconBlue
                                height={12}
                                width={12}
                                style={lobbyCashGamesFilterStyles.Icon}
                              />
                            </Animated.View>
                          </Animated.View>
                        </Animated.View>
                      </TouchableOpacity>
                    )
                  })}
                </ScrollView>
              </ScrollView>
            </View>
          </View>
          {blurModal()}
          <Modal
            style={{ justifyContent: 'flex-start' }}
            animationIn="fadeIn"
            isVisible={showTooltip}
            coverScreen={false}
            backdropTransitionOutTiming={0}
            useNativeDriver={true}
            animationInTiming={50}
            animationOutTiming={50}
            backdropColor={'transparent'}
            animationOut="fadeOut"
            onBackdropPress={() => setTooltip(false)}
          >
            {/*, top: headerHeight - 33 */}
            <View style={{ position: 'absolute', right: -10 }}>
              <View style={modalStyles.Triangle} />
              <CardView
                style={[
                  modalStyles.DropDownParentView,
                  {
                    height: customProps.dropDownHeight,
                    width: customProps.dropDownWidth,
                  },
                ]}
                cornerOverlap={true}
                cornerRadius={5}
                cardElevation={20}
                cardMaxElevation={20}
              >
                <TouchableOpacity activeOpacity={0.6} style={modalStyles.DropDownChildView}>
                  <customProps.dropDownIcon1 style={modalStyles.DropDownIcon} />
                  <Text style={modalStyles.DropDownText}>{customProps.dropDownText1}</Text>
                </TouchableOpacity>
                <TouchableOpacity activeOpacity={0.6} style={modalStyles.DropDownChildView}>
                  <customProps.dropDownIcon2 style={modalStyles.DropDownIcon} />
                  <Text style={modalStyles.DropDownText}>{customProps.dropDownText2}</Text>
                </TouchableOpacity>
                <TouchableOpacity activeOpacity={0.6} style={modalStyles.DropDownChildView}>
                  <customProps.dropDownIcon3 style={modalStyles.DropDownIcon} />
                  <Text style={modalStyles.DropDownText}>{customProps.dropDownText3}</Text>
                </TouchableOpacity>

                <TouchableOpacity activeOpacity={0.6} style={modalStyles.DropDownChildView}>
                  <customProps.dropDownIcon4 style={modalStyles.DropDownIcon} />
                  <Text style={modalStyles.DropDownText}>{customProps.dropDownText4}</Text>
                </TouchableOpacity>
                <TouchableOpacity activeOpacity={0.6} style={modalStyles.DropDownChildView}>
                  <customProps.dropDownIcon5 style={modalStyles.DropDownIcon} />
                  <Text style={modalStyles.DropDownText}>{customProps.dropDownText5}</Text>
                </TouchableOpacity>
              </CardView>
            </View>
          </Modal>
          <View style={styles.ListContainer}>
            <LobbyCashGamesList showModal={showModal} connected={connected} />
            {/* <Placeholder */}
            {/* width={100} */}
            {/* height={20} */}
            {/* visible={showPlaceholder} */}
            {/* style={{ alignSelf: 'center', position: 'relative' }} */}
            {/* /> */}
            {/* <Placeholder */}
            {/* width={250} */}
            {/* height={20} */}
            {/* visible={showPlaceholder} */}
            {/* style={{ alignSelf: 'center', position: 'relative', marginLeft: 50, marginTop: 50 }} */}
            {/* /> */}
            {/* <Placeholder */}
            {/* width={100} */}
            {/* height={10} */}
            {/* visible={showPlaceholder} */}
            {/* style={{ alignSelf: 'center', position: 'relative', marginLeft: -50, marginTop: 20 }} */}
            {/* /> */}
            {/* <Text onPress={() => setShowPlaceholder(!showPlaceholder)}> */}
            {/* {showPlaceholder ? 'HIDE' : 'SHOW'} */}
            {/* </Text> */}
          </View>
        </>
      }
      {/* {showConnectionModal ? ( */}
      {/*  <InternetConnectionModal */}
      {/*    visible={showConnectionModal} */}
      {/*    onClose={handleConnectionModalClose} */}
      {/*  /> */}
      {/* ) : null} */}
      {!connected && <LobbyReconnectingLoader visible={!connected} />}
    </View>
  )
})

export const screenOptions = navData => {
  // const toggleModal = navData.route.params ? navData.route.params.toggleDropDown : null
  return {
    headerShown: true,
  }
}
