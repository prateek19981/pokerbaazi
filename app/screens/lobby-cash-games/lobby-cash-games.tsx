import * as React from 'react'
import { useNavigation } from '@react-navigation/native'
import { FunctionComponent, useEffect, useState, useRef } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  TouchableWithoutFeedback,
  ScrollView,
  Animated,
} from 'react-native'
import Modal from 'react-native-modal'
import { BlurView } from '@react-native-community/blur'

import { LobbyCashGamesList } from '../../components'
import { LobbyReconnectingLoader } from '../../components'
import styles from './lobby-cash-games.styles'
import { palette } from "../../theme/palette"

import MyTickets from '../../components/lobby-games-header/assets/my-tickets.svg'
import RegisteredTourneys from '../../components/lobby-games-header/assets/registered-tourneys.svg'
import LeaderBoards from '../../components/lobby-games-header/assets/leader-boards.svg'
import QuestionIcon from '../../components/lobby-games-header/assets/question-icon.svg'
import WalletIcon from '../../components/lobby-games-header/assets/wallet-icon.svg'
import Ellipsis from '../../components/lobby-games-header/assets/ellipsis.svg'
import BackIcon from '../../components/lobby-games-header/assets/back-icon.svg'
import CrossIcon from '../../components/lobby-games-header/assets/cross-icon.svg'
import LobbyFilterIcon from '../../components/lobby-cash-games-filter/assets/lobby-filter-icon.svg'
import CrossIconBlue from '../../components/lobby-cash-games-filter/assets/cross-icon.svg'

const buttonActiveOpacity = 0.6
const filters = ['Texas', 'PLO', 'Low', 'Mid', 'High']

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

export const LobbyCashGames: FunctionComponent<LobbyCashGamesProps> = () => {
  const [showTooltip, setTooltip] = useState(false)
  const [navigationScreen, setNavigationScreen] = useState(false)
  const flatListRef = useRef(null)
  const _filterButton = filters.map(() => useRef(null))
  const navigation = useNavigation()
  let contentOffsetY = 0
  const pageOffsetY = 0
  const [opacityValue] = useState(new Animated.Value(1))
  const [opacityValueText] = useState(new Animated.Value(0))
  const numberOfFilters = 10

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
    navigation.setOptions({
      headerCenter: () => (
        <TouchableOpacity
          style={{ flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' }}
          onPress={blurModalToggle}
        >
          <Text style={styles.TitleText}>{customProps.title}</Text>
          <View style={styles.HeaderTextTriangle} />
        </TouchableOpacity>
      ),
      headerRight: () => (
        <View style={styles.ActionsContainer}>
          <TouchableOpacity
            activeOpacity={buttonActiveOpacity}
            style={styles.IconStyle}
            hitSlop={styles.HitSlop}
          >
            <customProps.headerIcon2 />
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={buttonActiveOpacity}
            onPress={infoActionMethod}
            style={styles.IconStyle}
            hitSlop={styles.HitSlop}
          >
            <customProps.headerIcon3 />
          </TouchableOpacity>
        </View>
      ),
    })
  })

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

  const _renderListItem = ({ item }) => {
    return (
      <TouchableWithoutFeedback
        style={styles.FlatListItem}
        onPress={() => console.warn('navigatingToScreens')}
      >
        <Text
          style={ customProps.title === item.title
              ? styles.NavigationTextSelected
              : styles.NavigationTextNormal
          }
        >
          {item.title}
        </Text>
      </TouchableWithoutFeedback>
    )
  }

  const blurModal = () => (
    <Modal
      isVisible={navigationScreen}
      animationIn="fadeIn"
      animationOut="fadeOut"
      animationOutTiming={300}
      backdropOpacity={0.5}
      coverScreen={false}
      onModalHide={() => console.warn('navigationMethod')}
      backdropColor={palette.grey_36}
    >
      <BlurView
        style={styles.BlurStyle}
        blurType="dark"
        blurAmount={20}
        reducedTransparencyFallbackColor={palette.white}
      />
      <View style={styles.FlatListView}>
        <FlatList
          data={dataArr}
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
      <CrossIcon style={styles.CrossIconStyle} />
    </Modal>
  )

  return (
    <View style={styles.MainContainer}>
      {
        <>
          <View style={styles.PanelContainer}>
            <View style={styles.Wrapper}>
              <ScrollView
                style={styles.ScrollViewContainer}
                contentContainerStyle={styles.FilterPanelContentContainer}
                horizontal={true}
                bounces={false}
                overScrollMode={'always'}
                showsHorizontalScrollIndicator={false}
              >
                <View>
                  <TouchableOpacity
                    style={styles.OverlayFilterButtonContainer}
                    activeOpacity={buttonActiveOpacity}
                    onPress={() => console.warn('navigate to LobbyCashGamesFilterModal')}
                  >
                    <Animated.View
                      style={[
                        styles.NumberOfFiltersContainer,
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
                      <Text style={styles.NumberOfFiltersText}>
                        {numberOfFilters}
                      </Text>
                    </Animated.View>
                    <Animated.View
                      style={[
                        styles.FilterOverlayIconContainer,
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
                      <LobbyFilterIcon height={10} width={10} style={styles.FilterOverlayIcon} />
                    </Animated.View>
                    <Text style={styles.ButtonTitle}>Filter</Text>
                  </TouchableOpacity>
                </View>
                <ScrollView horizontal>
                  {filters.map((title, index) => {
                    const titleColor = buttons[index].value[0].interpolate({
                      inputRange: [0, 1],
                      outputRange: [ palette.grey_9E, palette.blue_04 ],
                    })

                    const borderColor = buttons[index].value[0].interpolate({
                      inputRange: [0, 1],
                      outputRange: [ palette.grey_9E, palette.blue_04 ],
                    })

                    const iconWidth = buttons[index].value[0].interpolate({
                      inputRange: [0, 1],
                      outputRange: [0, 16],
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
                        style={styles.ButtonContainer}
                        activeOpacity={buttonActiveOpacity}
                        ref={_filterButton[index]}
                        onPress={() => console.warn('handleFilterButtonPress')}
                      >
                        <Animated.View style={styles.ButtonBackground}>
                          <Animated.View
                            style={[styles.ButtonBorder, { borderColor }]}
                          >
                            <Animated.Text
                              style={[styles.ButtonTitle, { color: titleColor }]}
                            >
                              {title}
                            </Animated.Text>
                            <Animated.View
                              style={[styles.IconContainer, iconContainerStyle]}
                            >
                              <CrossIconBlue height={12} width={12} style={styles.Icon} />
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
            style={styles.ModalContainer}
            animationIn="fadeIn"
            isVisible={showTooltip}
            coverScreen={false}
            backdropTransitionOutTiming={0}
            useNativeDriver={true}
            animationInTiming={50}
            animationOutTiming={50}
            backdropColor={palette.transparent}
            animationOut="fadeOut"
            onBackdropPress={() => setTooltip(false)}
          >
            <View style={styles.ModalContent}>
              <View style={styles.Triangle} />
              <View
                style={[
                  styles.DropDownParentView,
                  {
                    height: customProps.dropDownHeight,
                    width: customProps.dropDownWidth,
                  },
                ]}
              >
                <TouchableOpacity activeOpacity={buttonActiveOpacity} style={styles.DropDownChildView}>
                  <customProps.dropDownIcon1 style={styles.DropDownIcon} />
                  <Text style={styles.DropDownText}>{customProps.dropDownText1}</Text>
                </TouchableOpacity>
                <TouchableOpacity activeOpacity={buttonActiveOpacity} style={styles.DropDownChildView}>
                  <customProps.dropDownIcon2 style={styles.DropDownIcon} />
                  <Text style={styles.DropDownText}>{customProps.dropDownText2}</Text>
                </TouchableOpacity>
                <TouchableOpacity activeOpacity={buttonActiveOpacity} style={styles.DropDownChildView}>
                  <customProps.dropDownIcon3 style={styles.DropDownIcon} />
                  <Text style={styles.DropDownText}>{customProps.dropDownText3}</Text>
                </TouchableOpacity>

                <TouchableOpacity activeOpacity={buttonActiveOpacity} style={styles.DropDownChildView}>
                  <customProps.dropDownIcon4 style={styles.DropDownIcon} />
                  <Text style={styles.DropDownText}>{customProps.dropDownText4}</Text>
                </TouchableOpacity>
                <TouchableOpacity activeOpacity={buttonActiveOpacity} style={styles.DropDownChildView}>
                  <customProps.dropDownIcon5 style={styles.DropDownIcon} />
                  <Text style={styles.DropDownText}>{customProps.dropDownText5}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
          <View style={styles.ListContainer}>
            <LobbyCashGamesList showModal={false} connected={true} />
          </View>
        </>
      }
      {0 && <LobbyReconnectingLoader visible={false} />}
    </View>
  )
}
