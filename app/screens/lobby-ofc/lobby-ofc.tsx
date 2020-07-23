import * as React from 'react'
import { observer } from 'mobx-react-lite'
import {
  Dimensions,
  FlatList,
  StatusBar,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
  ViewStyle,
} from 'react-native'
import {
  InternetConnectionErrorState,
  LobbyGamesHeader,
  LobbyOfcList,
  LobbyTournamentFilterButtonsPanel,
  LobbyLoader,
} from '../../components'
// import { useStores } from "../models/root-store"
import { color } from '../../theme'

import { useFocusEffect, useIsFocused, useNavigation } from '@react-navigation/native'
import { useState, useEffect, useRef } from 'react'
import NetInfo from '@react-native-community/netinfo'
import styles from '../lobby-welcome/lobby-welcome.styles'
import { lobbyGamesHeaderStyles as modalStyles } from '../../components/lobby-games-header/lobby-games-header.styles'
import Modal from 'react-native-modal'
import CardView from 'react-native-cardview'
import BackIcon from '../../components/lobby-games-header/assets/back-icon.svg'
import QuestionIcon from '../../components/lobby-games-header/assets/question-icon.svg'
import WalletIcon from '../../components/lobby-games-header/assets/wallet-icon.svg'
import Ellipsis from '../../components/lobby-games-header/assets/ellipsis.svg'
import MyTickets from '../../components/lobby-games-header/assets/my-tickets.svg'
import RegisteredTourneys from '../../components/lobby-games-header/assets/registered-tourneys.svg'
import LeaderBoards from '../../components/lobby-games-header/assets/leader-boards.svg'
import { BlurView } from '@react-native-community/blur'
import CrossIcon from '../../components/lobby-games-header/assets/cross-icon.svg'
import { Color } from '../../utils/colors'

export interface LobbyOfcScreenProps {}

const ROOT: ViewStyle = {
  backgroundColor: color.palette.black,
}

const customProps = {
  title: 'OFC',
  arrowImg: BackIcon,
  headerIcon1: QuestionIcon,
  headerIcon2: WalletIcon,
  headerIcon3: Ellipsis,
  dropDownIcon1: MyTickets,
  dropDownIcon2: RegisteredTourneys,
  dropDownIcon3: LeaderBoards,
  dropDownIcon4: LeaderBoards,
  dropDownIcon5: LeaderBoards,
  dropDownText1: 'My Tickets',
  dropDownText2: 'History',
  dropDownText3: 'Leaderboards',
  dropDownText4: 'Tutorial',
  dropDownText5: 'How to play tournaments',
  dropDownHeight: 209,
  dropDownWidth: 213,
}

export const LobbyOfc: React.FunctionComponent<LobbyOfcScreenProps> = observer(props => {
  // const { someStore } = useStores()
  const { width: viewportWidth, height: viewportHeight } = Dimensions.get('window')

  const isFocused = useIsFocused()
  const [connected, setConnected] = useState(false)
  const [internetConnectionStatus, setInternetConnectionStatus] = useState(false)
  const [navigationScreen, setNavigationScreen] = useState(false)
  const [showTooltip, setTooltip] = useState(false)
  let contentOffsetY = 0
  const pageOffsetY = 0
  const flatListRef = useRef(null)
  const [itemVar, setItemVar] = useState(null)
  const navigation = useNavigation()
  const [loader, setLoader] = useState(true)
  useEffect(() => {
    if (isFocused) {
      NetInfo.fetch().then(state => {
        setInternetConnectionStatus(!state.isConnected)
        setConnected(state.isConnected)
      })
      //
    }
    setTimeout(() => {
      setLoader(false)
    }, 1000)
  }, [isFocused])

  // NOTE: These values are consistent with YouTube
  // header/footer, this is approved by Avneet. Do
  // not change.
  // let headerHeight = 44 + insets.top
  // const footerHeight = 50 + (insets.bottom === 0 ? 12 : 0)

  // This is an experimentally defined fix for Android without notches.
  // if (headerHeight <= 68) headerHeight += 10
  // let headerHeight = 60 + insets.top
  // const windowHeight = Dimensions.get('window').height
  // if (windowHeight < 660) {
  //   headerHeight = 40 + insets.top
  // }

  const blurModalToggle = () => {
    setNavigationScreen(true)
  }
  const infoActionMethod = () => {
    setTooltip(true)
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
          <View style={modalStyles.HeaderTextTriangle}></View>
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

  const getConnectionStatus = () => {
    NetInfo.fetch().then(state => {
      setInternetConnectionStatus(!state.isConnected)
    })
  }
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
  const scrollToOffset = offset => {
    // eslint-disable-next-line no-unused-expressions
    flatListRef.current !== null
      ? flatListRef.current.scrollToOffset({ animated: false, offset })
      : null
  }
  const navigatingToScreens = () => {
    setNavigationScreen(false)
  }
  const _renderListItem = ({ item }) => {
    return (
      // <View style={modalStyles.FlatListItem}>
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
      // </View>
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
  const addingValuesInListOnEndReached = () => {
    const i = dataArr.length
    dataArr.push({ title: 'Home', key: 'home' + i })
    dataArr.push({ title: 'Cash Games', key: 'cashGames' + i })
    dataArr.push({ title: 'Tournaments', key: 'tournaments' + i })
    dataArr.push({ title: 'OFC', key: 'ofc' + i })
    dataArr.push({ title: 'Freerolls & Practice', key: 'freeRollsAndPractice' + i })
    dataArr.push({ title: 'Sit & Go', key: 'sitAndGo' + i })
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
        // viewRef={navigationScreen}
        blurType="dark"
        blurAmount={20}
        reducedTransparencyFallbackColor="white"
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
  return (
    <View style={[styles.Root, { padding: 0 }]}>
      <StatusBar barStyle="light-content" translucent={false} backgroundColor={Color.BLUE_04} />
      {/*<LobbyGamesHeader*/}
      {/*  preset="open-face"*/}
      {/*  infoIconAction={() => infoActionMethod}*/}
      {/*  blurModalToggle={() => blurModalToggle}*/}
      {/*  style={{*/}
      {/*    zIndex: 2,*/}
      {/*    // height: headerHeight,*/}
      {/*  }}*/}
      {/*/>*/}
      <Modal
        style={{ justifyContent: 'flex-start', zIndex: 10 }}
        animationIn="fadeIn"
        isVisible={showTooltip}
        coverScreen={false}
        backdropTransitionOutTiming={0}
        useNativeDriver={true}
        animationInTiming={0.1}
        animationOutTiming={0.1}
        hideModalContentWhileAnimating={true}
        backdropColor={'transparent'}
        animationOut="fadeOut"
        onBackdropPress={() => setTooltip(false)}
      >
        {/*, top: headerHeight - 33*/}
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
      {blurModal()}
      <View style={{ flex: 1, justifyContent: 'space-between' }}>
        <View style={{ marginVertical: 6, zIndex: 1 }}>
          <LobbyTournamentFilterButtonsPanel
            filters={['Regular', 'Progressive', 'Ultimate', 'Low']}
          />
        </View>
        {internetConnectionStatus ? (
          <InternetConnectionErrorState connectionStatus={getConnectionStatus} />
        ) : loader ? (
          <LobbyLoader visible={loader} />
        ) : (
          <LobbyOfcList />
        )}
      </View>
    </View>
  )
})
