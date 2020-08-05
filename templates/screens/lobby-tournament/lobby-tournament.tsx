import * as React from 'react'
import { useEffect, useRef, useState } from 'react'
import { FlatList, StatusBar, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native'

import { observer } from 'mobx-react-lite'

import styles from './lobby-tournament.styles'
import { colors } from '../../../app/theme'

import AllActiveIcon from './assets/all-active-icon.svg'
import SatellitesIcon from './assets/satellites-icon.svg'
import NpsIcon from './assets/nps-icon.svg'
import PplIcon from './assets/ppl-icon.svg'
import MyTickets from './assets/my-tickets.svg'
import RegisteredTourneys from './assets/registered-tourneys.svg'
import LeaderBoards from './assets/leader-boards.svg'
import QuestionIcon from './assets/question-icon.svg'
import WalletIcon from './assets/wallet-icon.svg'
import Ellipsis from './assets/ellipsis.svg'
import BackIcon from './assets/back-icon.svg'
import CrossIcon from './assets/cross-icon.svg'

import { LobbyTournamentAll } from './screens/lobby-tournament-all/lobby-tournament-all'
import { LobbyTournamentNps } from './screens/lobby-tournament-nps/lobby-tournament-nps'
import { LobbyTournamentSatellites } from './screens/lobby-tournament-satellites/lobby-tournament-satellites'
import { LobbyTournamentPpl } from './screens/lobby-tournament-ppl/lobby-tournament-ppl'

import { useNavigation } from '@react-navigation/native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { BlurView } from 'expo-blur'
import device from '../../../app/utils/device'

const Tab = createMaterialTopTabNavigator()

export interface LobbyTournamentProps {
}

const customProps = {
  title: 'Tournaments',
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
  dropDownText2: 'Registered Tourneys',
  dropDownText3: 'Leaderboards',
  dropDownText4: 'Tutorial',
  dropDownText5: 'How to play tournaments',
  dropDownHeight: 209,
  dropDownWidth: 213,
}

export const LobbyTournament: React.FunctionComponent<LobbyTournamentProps> = observer(props => {
  const [showTooltip, setTooltip] = useState(false)
  const [navigationScreen, setNavigationScreen] = useState(false)
  const flatListRef = useRef(null)
  const navigation = useNavigation()
  let contentOffsetY = 0
  const pageOffsetY = 0
  const [itemVar, setItemVar] = useState(null)

  const infoActionMethod = () => {
    setTooltip(true)
  }

  // NOTE: These values are consistent with YouTube
  // header/footer, this is approved by Avneet. Do
  // not change.
  const width = device.screenWidth
  const viewportWidth = device.screenWidth
  const viewportHeight = device.screenHeight
  const blurModalToggle = () => {
    setNavigationScreen(true)
  }

  useEffect(() => {
    navigation.setOptions({
      headerCenter: () => (
        <TouchableOpacity
          style={styles.TitleContainer}
          onPress={blurModalToggle}
        >
          <Text style={styles.TitleText}>{customProps.title}</Text>
          <View style={styles.HeaderTextTriangle}/>
        </TouchableOpacity>
      ),
      headerRight: () => (
        <View style={styles.ActionsContainer}>
          <TouchableOpacity
            activeOpacity={0.6}
            style={styles.IconStyle}
            hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
          >
            <customProps.headerIcon2/>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={infoActionMethod}
            style={styles.IconStyle}
            hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
          >
            <customProps.headerIcon3/>
          </TouchableOpacity>
        </View>
      ),
    })
  })

  let DATA_ARR: any = [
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

  const onScrollMomentum = e => {
    const contentOffset = e.nativeEvent.contentOffset.y
    contentOffsetY < contentOffset ? addingValuesInListOnEndReached() : loadMoreOnTop()
    contentOffsetY = contentOffset
  }

  const _renderListItem = ({ item }) => {
    return (
      <TouchableWithoutFeedback
        style={styles.FlatListItem}
        onPress={() => console.log('navigate to screen')}
      >
        <Text
          style={
            customProps.title === item.title
              ? {
                ...styles.NavigationTextNormal,
                ...{ fontFamily: 'FiraSans-Medium', fontSize: 20 },
              }
              : styles.NavigationTextNormal
          }
        >
          {item.title}
        </Text>
      </TouchableWithoutFeedback>
    )
  }

  const addingValuesInListOnEndReached = () => {
    const i = DATA_ARR.length
    DATA_ARR.push({ title: 'Home', key: 'home' + i })
    DATA_ARR.push({ title: 'Cash Games', key: 'cashGames' + i })
    DATA_ARR.push({ title: 'Tournaments', key: 'tournaments' + i })
    DATA_ARR.push({ title: 'OFC', key: 'ofc' + i })
    DATA_ARR.push({ title: 'Freerolls & Practice', key: 'freeRollsAndPractice' + i })
    DATA_ARR.push({ title: 'Sit & Go', key: 'sitAndGo' + i })
  }

  const loadMoreOnTop = () => {
    const i = DATA_ARR.length
    DATA_ARR.unshift({ title: 'Sit & Go', key: 'sitAndGo' + i })
    DATA_ARR.unshift({ title: 'Freerolls & Practice', key: 'freeRollsAndPractice' + i })
    DATA_ARR.unshift({ title: 'OFC', key: 'ofc' + i })
    DATA_ARR.unshift({ title: 'Tournaments', key: 'tournaments' + i })
    DATA_ARR.unshift({ title: 'Cash Games', key: 'cashGames' + i })
    DATA_ARR.unshift({ title: 'Home', key: 'home' + i })
    const newOffset = pageOffsetY + 690
    contentOffsetY = newOffset
    scrollToOffset(newOffset)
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

  const scrollToOffset = offset => {
    flatListRef.current !== null
      ? flatListRef.current.scrollToOffset({ animated: false, offset })
      : null
  }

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
    <View>
      <BlurView
        style={[
          styles.BlurStyle,
          { height: viewportHeight + 300, width: viewportWidth + 100 },
        ]}
        blurType="dark"
        blurAmount={20}
        reducedTransparencyFallbackColor={colors.palette.white}
      />
      <View style={styles.FlatListView}>
        <FlatList
          data={DATA_ARR}
          onScrollBeginDrag={onScrollMomentum}
          renderItem={_renderListItem}
          onEndReachedThreshold={0.1}
          onEndReached={addingValuesInListOnEndReached}
          showsVerticalScrollIndicator={false}
          refreshing={false}
          ref={flatListRef}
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
      <TouchableOpacity
        onPress={() => {
          DATA_ARR = []
          setNavigationScreen(v => !v)
        }}
      >
        <CrossIcon
          style={styles.CrossIconStyle}
        />
      </TouchableOpacity>
    </View>
  )

  return (
    <View style={[styles.Root, styles.RootPosition]}>
      <StatusBar barStyle="light-content" translucent={true} backgroundColor={colors.palette.transparent}/>
      {/*<View*/}
      {/*  style={styles.ModalPosition}*/}
      {/*>*/}
      {/*  <View style={styles.DropDownContainer}>*/}
      {/*    <View style={styles.Triangle}/>*/}
      {/*    <View*/}
      {/*      style={[*/}
      {/*        styles.DropDownParentView,*/}
      {/*        styles.ShadowWrapper,*/}
      {/*        {*/}
      {/*          height: customProps.dropDownHeight,*/}
      {/*          width: customProps.dropDownWidth,*/}
      {/*        },*/}
      {/*      ]}*/}
      {/*    >*/}
      {/*      <TouchableOpacity activeOpacity={0.6} style={styles.DropDownChildView}>*/}
      {/*        <customProps.dropDownIcon1 style={styles.DropDownIcon}/>*/}
      {/*        <Text style={styles.DropDownText}>{customProps.dropDownText1}</Text>*/}
      {/*      </TouchableOpacity>*/}
      {/*      <TouchableOpacity activeOpacity={0.6} style={styles.DropDownChildView}>*/}
      {/*        <customProps.dropDownIcon2 style={styles.DropDownIcon}/>*/}
      {/*        <Text style={styles.DropDownText}>{customProps.dropDownText2}</Text>*/}
      {/*      </TouchableOpacity>*/}
      {/*      <TouchableOpacity activeOpacity={0.6} style={styles.DropDownChildView}>*/}
      {/*        <customProps.dropDownIcon3 style={styles.DropDownIcon}/>*/}
      {/*        <Text style={styles.DropDownText}>{customProps.dropDownText3}</Text>*/}
      {/*      </TouchableOpacity>*/}

      {/*      <TouchableOpacity activeOpacity={0.6} style={styles.DropDownChildView}>*/}
      {/*        <customProps.dropDownIcon4 style={styles.DropDownIcon}/>*/}
      {/*        <Text style={styles.DropDownText}>{customProps.dropDownText4}</Text>*/}
      {/*      </TouchableOpacity>*/}
      {/*      <TouchableOpacity activeOpacity={0.6} style={styles.DropDownChildView}>*/}
      {/*        <customProps.dropDownIcon5 style={styles.DropDownIcon}/>*/}
      {/*        <Text style={styles.DropDownText}>{customProps.dropDownText5}</Text>*/}
      {/*      </TouchableOpacity>*/}
      {/*    </View>*/}
      {/*  </View>*/}
      {/*</View>*/}

      {/*{blurModal()}*/}
      {/*<View style={styles.Flex}>*/}
      {/*  <Tab.Navigator*/}
      {/*    initialLayout={{ width: width, height: 100 }}*/}
      {/*    tabBarOptions={{*/}
      {/*      indicatorStyle: {*/}
      {/*        height: 3,*/}
      {/*        width: 52,*/}
      {/*        backgroundColor: colors.palette.blue04,*/}
      {/*        marginHorizontal: (width / 4 - 52) / 2,*/}
      {/*      },*/}
      {/*      showIcon: true,*/}
      {/*      activeTintColor: colors.palette.blue04,*/}
      {/*      inactiveTintColor: 'grey',*/}
      {/*      labelStyle: { fontSize: 10, justifyContent: 'center', alignItems: 'center' },*/}
      {/*      iconStyle: { height: 20, justifyContent: 'center', alignItems: 'center' },*/}
      {/*      pressColor: 'transparent',*/}
      {/*    }}*/}
      {/*  >*/}
      {/*    <Tab.Screen*/}
      {/*      options={{*/}
      {/*        tabBarIcon: ({ focused }) => (focused ? <AllActiveIcon/> : <AllActiveIcon/>),*/}
      {/*      }}*/}
      {/*      name="All"*/}
      {/*      component={LobbyTournamentAll}*/}
      {/*    />*/}
      {/*    <Tab.Screen*/}
      {/*      options={{*/}
      {/*        tabBarIcon: ({ focused }) => (focused ? <SatellitesIcon/> : <SatellitesIcon/>),*/}
      {/*      }}*/}
      {/*      name="Satellites"*/}
      {/*      component={LobbyTournamentSatellites}*/}
      {/*    />*/}
      {/*    <Tab.Screen*/}
      {/*      options={{*/}
      {/*        tabBarIcon: ({ focused }) => (focused ? <NpsIcon/> : <NpsIcon/>),*/}
      {/*      }}*/}
      {/*      name="Nps"*/}
      {/*      component={LobbyTournamentNps}*/}
      {/*    />*/}
      {/*    <Tab.Screen*/}
      {/*      options={{*/}
      {/*        tabBarIcon: ({ focused }) => (focused ? <PplIcon/> : <PplIcon/>),*/}
      {/*      }}*/}
      {/*      name="Ppl"*/}
      {/*      component={LobbyTournamentPpl}*/}
      {/*    />*/}
      {/*  </Tab.Navigator>*/}
      {/*</View>*/}
    </View>
  )
})
