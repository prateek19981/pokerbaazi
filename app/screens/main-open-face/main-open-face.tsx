import * as React from 'react'
import { useEffect, useRef, useState } from 'react'
import { FlatList, StatusBar, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native'

import { CardView, InternetError, LoadProgress } from '../../components'

// TODO: Use own buttons panel
// import { MainTourneyFilterButtonsPanel } from '../../components'

import { LobbyOfcList } from './components'

import { useNavigation } from '@react-navigation/native'
import { BlurView } from 'expo-blur'

import { styles } from './main-open-face.styles'

import BackIcon from './assets/back-icon.svg'
import QuestionIcon from './assets/question-icon.svg'
import WalletIcon from './assets/wallet-icon.svg'
import Ellipsis from './assets/ellipsis.svg'
import MyTickets from './assets/my-tickets.svg'
import RegisteredTourneys from './assets/registered-tourneys.svg'
import LeaderBoards from './assets/leader-boards.svg'
import CrossIcon from './assets/cross-icon.svg'

import { colors } from '../../../app/theme'

export interface LobbyOfcScreenProps {
}

const BUTTON_ACTIVE_OPACITY = 0.6
const tournamentFilter = ['Regular', 'Progressive', 'Ultimate', 'Low']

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

export const MainOpenFace: React.FunctionComponent<LobbyOfcScreenProps> = () => {
  const [navigationScreen, setNavigationScreen] = useState(false)
  const [showTooltip, setTooltip] = useState(false)
  let contentOffsetY = 0
  const pageOffsetY = 0
  const flatListRef = useRef(null)
  const navigation = useNavigation()
  const [internetConnectionStatus, setInternetConnectionStatus] = useState(true)
  const [isLoading, setIsLoading] = useState(false)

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

  const blurModalToggle = () => {
    setNavigationScreen(true)
  }
  const infoActionMethod = () => {
    setTooltip(true)
  }

  useEffect(() => {
    navigation.setOptions({
      headerCenter: () => (
        <TouchableOpacity
          style={styles.HeaderCenterCenterButton}
          onPress={blurModalToggle}
        >
          <Text style={styles.HeaderTitleText}>{customProps.title}</Text>
          <View style={styles.HeaderTextTriangle}/>
        </TouchableOpacity>
      ),

      headerRight: () => (
        <View style={styles.ActionsContainer}>
          <TouchableOpacity
            activeOpacity={BUTTON_ACTIVE_OPACITY}
            style={styles.IconStyle}
            hitSlop={styles.HitSlop}
          >
            <customProps.headerIcon2/>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={BUTTON_ACTIVE_OPACITY}
            onPress={infoActionMethod}
            style={styles.IconStyle}
            hitSlop={styles.HitSlop}
          >
            <customProps.headerIcon3/>
          </TouchableOpacity>
        </View>
      ),
    })
  })

  const scrollToOffset = offset => {
    flatListRef.current !== null && flatListRef.current.scrollToOffset({ animated: false, offset })
  }

  const _renderListItem = ({ item }) => {
    const textStyle = customProps.title === item.title ? styles.NavigationTextSelected : styles.NavigationTextNormal
    return (
      <TouchableWithoutFeedback
        style={styles.FlatListItem}
        onPress={() => console.warn('navigatingToScreens')}
      >
        <Text style={textStyle}>
          {item.title}
        </Text>
      </TouchableWithoutFeedback>
    )
  }

  const renderContent = () => {
    if (!internetConnectionStatus) {
      return (<InternetError connectionStatus={internetConnectionStatus}/>)
    }
    if (isLoading) {
      return (<LoadProgress visible={isLoading}/>)
    }
    return (<LobbyOfcList/>)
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

  const onScrollMomentum = e => {
    const contentOffset = e.nativeEvent.contentOffset.y
    contentOffsetY < contentOffset ? addingValuesInListOnEndReached() : loadMoreOnTop()
    contentOffsetY = contentOffset
  }

  const blurModal = () => (
    <View>
      <BlurView
        style={styles.BlurStyle}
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
        activeOpacity={BUTTON_ACTIVE_OPACITY}
        hitSlop={styles.HitSlop}
        onPress={() => {
          DATA_ARR = []
          setNavigationScreen(v => !v)
        }}
      >
        <CrossIcon style={styles.CrossIconStyle}/>
      </TouchableOpacity>
    </View>
  )

  return (
    <View style={styles.MainContainer}>
      <View
        style={styles.ModalContainer}
      >
        <View style={styles.ModalContentContainer}>
          <View style={styles.Triangle}/>
          <CardView
            style={[
              styles.DropDownParentView,
              {
                height: customProps.dropDownHeight,
                width: customProps.dropDownWidth,
              },
            ]}
          >
            <TouchableOpacity activeOpacity={BUTTON_ACTIVE_OPACITY} style={styles.DropDownChildView}>
              <customProps.dropDownIcon1 style={styles.DropDownIcon}/>
              <Text style={styles.DropDownText}>{customProps.dropDownText1}</Text>
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={BUTTON_ACTIVE_OPACITY} style={styles.DropDownChildView}>
              <customProps.dropDownIcon2 style={styles.DropDownIcon}/>
              <Text style={styles.DropDownText}>{customProps.dropDownText2}</Text>
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={BUTTON_ACTIVE_OPACITY} style={styles.DropDownChildView}>
              <customProps.dropDownIcon3 style={styles.DropDownIcon}/>
              <Text style={styles.DropDownText}>{customProps.dropDownText3}</Text>
            </TouchableOpacity>

            <TouchableOpacity activeOpacity={BUTTON_ACTIVE_OPACITY} style={styles.DropDownChildView}>
              <customProps.dropDownIcon4 style={styles.DropDownIcon}/>
              <Text style={styles.DropDownText}>{customProps.dropDownText4}</Text>
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={BUTTON_ACTIVE_OPACITY} style={styles.DropDownChildView}>
              <customProps.dropDownIcon5 style={styles.DropDownIcon}/>
              <Text style={styles.DropDownText}>{customProps.dropDownText5}</Text>
            </TouchableOpacity>
          </CardView>
        </View>
      </View>
      {blurModal()}
      <View style={styles.FilterButtonsPanelWrapper}>
        <View style={styles.FilterButtonsPanelContainer}>
          {/* TODO: Use own filter buttons panel */}
          {/* <MainTourneyFilterButtonsPanel */}
          {/*  filters={tournamentFilter} */}
          {/* /> */}
        </View>
        {renderContent()}
      </View>
    </View>
  )
}
