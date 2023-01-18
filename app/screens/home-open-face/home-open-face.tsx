import React, { useEffect, useRef, useState } from 'react'
import { FlatList, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CardView, CustomText, CustomTouchableOpacity, Icon, LoadProgress } from '@components'
import { colors } from '@theme'
import { Logger } from '@services'

import { LobbyOfcList } from './components'

import { styles } from './home-open-face.styles'

export interface LobbyOfcScreenProps { }

const customProps = {
  title: 'OFC',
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
  dropDownText2: 'History',
  dropDownText3: 'Leaderboards',
  dropDownText4: 'Tutorial',
  dropDownText5: 'How to play tournaments',
  dropDownHeight: 209,
  dropDownWidth: 213,
}

export const HomeOpenFace: React.FunctionComponent<LobbyOfcScreenProps> = () => {
  // const [navigationScreen, setNavigationScreen] = useState(false)
  // const [showTooltip, setTooltip] = useState(false)
  let contentOffsetY = 0
  const pageOffsetY = 0
  const flatListRef = useRef(null)
  const navigation = useNavigation()
  const [isLoading] = useState(false)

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
    // setNavigationScreen(true)
  }
  const infoActionMethod = () => {
    // setTooltip(true)
  }

  useEffect(() => {
    navigation.setOptions({
      headerCenter: () => (
        <CustomTouchableOpacity style={styles.HeaderCenterCenterButton} onPress={blurModalToggle}>
          <CustomText style={styles.HeaderTitleText}>{customProps.title}</CustomText>
          <View style={styles.HeaderTextTriangle}/>
        </CustomTouchableOpacity>
      ),

      headerRight: () => (
        <View style={styles.ActionsContainer}>
          <CustomTouchableOpacity style={styles.IconStyle} hitSlop={styles.HitSlop}>
            <Icon name={customProps.headerIcon2} />
          </CustomTouchableOpacity>
          <CustomTouchableOpacity style={styles.IconStyle} onPress={infoActionMethod} hitSlop={styles.HitSlop}>
            <Icon name={customProps.headerIcon3} />
          </CustomTouchableOpacity>
        </View>
      ),
    })
  })

  const scrollToOffset = (offset) => {
    flatListRef.current !== null && flatListRef.current.scrollToOffset({ animated: false, offset })
  }

  const _renderListItem = ({ item }) => {
    const textStyle = customProps.title === item.title ? styles.NavigationTextSelected : styles.NavigationTextNormal
    return (
      <CustomTouchableOpacity activeOpacity={1} style={styles.FlatListItem} onPress={() => Logger.warn('navigatingToScreens')}>
        <CustomText style={textStyle}>{item.title}</CustomText>
      </CustomTouchableOpacity>
    )
  }

  const renderContent = () => {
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

  const onScrollMomentum = (e) => {
    const contentOffset = e.nativeEvent.contentOffset.y
    contentOffsetY < contentOffset ? addingValuesInListOnEndReached() : loadMoreOnTop()
    contentOffsetY = contentOffset
  }

  const blurModal = () => (
    <View>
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
      <CustomTouchableOpacity hitSlop={styles.HitSlop} onPress={() => { DATA_ARR = [] }}>
        <Icon name={'header-cross-filled-sharp'} size={48} color={colors.palette.white} style={styles.CrossIconStyle}/>
      </CustomTouchableOpacity>
    </View>
  )

  return (
    <View style={styles.Container}>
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
            <View style={styles.DropDownChildView}>
              <Icon name={customProps.dropDownIcon1} style={styles.DropDownIcon} size={16}/>
              <CustomText style={styles.DropDownText}>{customProps.dropDownText1}</CustomText>
            </View>
            <View style={styles.DropDownChildView}>
              <Icon name={customProps.dropDownIcon2} style={styles.DropDownIcon} size={16}/>
              <CustomText style={styles.DropDownText}>{customProps.dropDownText2}</CustomText>
            </View>
            <View style={styles.DropDownChildView}>
              <Icon name={customProps.dropDownIcon3} style={styles.DropDownIcon} size={16}/>
              <CustomText style={styles.DropDownText}>{customProps.dropDownText3}</CustomText>
            </View>

            <View style={styles.DropDownChildView}>
              <Icon name={customProps.dropDownIcon4} style={styles.DropDownIcon} size={16}/>
              <CustomText style={styles.DropDownText}>{customProps.dropDownText4}</CustomText>
            </View>
            <View style={styles.DropDownChildView}>
              <Icon name={customProps.dropDownIcon5} style={styles.DropDownIcon} size={16}/>
              <CustomText style={styles.DropDownText}>{customProps.dropDownText5}</CustomText>
            </View>
          </CardView>
        </View>
      </View>
      {blurModal()}
      <View style={styles.FilterButtonsPanelWrapper}>
        <View style={styles.FilterButtonsPanelContainer}>
        </View>
        {renderContent()}
      </View>
    </View>
  )
}
