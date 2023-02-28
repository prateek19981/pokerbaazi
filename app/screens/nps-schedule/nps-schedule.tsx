import { CustomAnimatedTabs, CustomGradient, CustomText, CustomTouchableOpacity, ScreenHeader } from '@components'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { colors, palette } from '@theme'
import React, { observer } from 'mobx-react-lite'
import { FunctionComponent, useCallback, useRef, useState } from 'react'
import { View, ScrollView, Animated, Easing, BackHandler } from 'react-native'
import Accordion from 'react-native-collapsible/Accordion'
import { NPS_SCHEDULE_LIST_TRANSLATEX, styles } from './nps-schedule.styles'
import Money from './assets/money.svg'
import { NPS_FREEROLLS_TAB, NPS_SCHEDULE_TAB, SCHEDULE_TABS } from '@constants'
import DownArrow from './assets/down-arrow.svg'
import { useStores } from '@models'

interface NpsScheduleProps {}

const DEFAULT_DAY_SELECTED = 'day1'

export const NpsSchedule: FunctionComponent<NpsScheduleProps> = observer((props) => {
  const navigation = useNavigation()
  const store = useStores()
  const [selectedTab, setSelectedTab] = useState('schedule')
  const [activeSections, setActiveSections] = useState([])
  const [daySelected, setDaySelected] = useState('')
  const [listRendered, setListRendered] = useState(false)

  const scheduleList = useRef(NPS_SCHEDULE_TAB.map(() => new Animated.Value(0))).current

  const scheduleListStyle = (index) => {
    return {
      opacity: scheduleList[index],
      transform: [
        {
          translateX: scheduleList[index].interpolate({
            inputRange: [0, 1],
            outputRange: [0, -NPS_SCHEDULE_LIST_TRANSLATEX],
          }),
        },
      ],
    }
  }

  const onBackButtonPress = useRef(() => {
    store.AppStateStore.setShowNpsShortVideo(true)
    navigation.goBack()
  }).current

  const handleAnimation = () => {
    for (const listItem in NPS_SCHEDULE_TAB) {
      (async () => {
        Animated.timing(scheduleList[listItem], {
          toValue: 1,
          duration: 600,
          easing: Easing.linear,
          useNativeDriver: true,
        }).start()
      })()
    }
    setActiveSections([0])
    setDaySelected(DEFAULT_DAY_SELECTED)
    setListRendered(true)
  }

  useFocusEffect(
    useCallback(() => {
      handleAnimation()
      const onHardwareBackButtonPress = () => {
        onBackButtonPress()
        return true
      }

      BackHandler.addEventListener('hardwareBackPress', onHardwareBackButtonPress)

      return () => BackHandler.removeEventListener('hardwareBackPress', onHardwareBackButtonPress)
    }, []),
  )

  const changeSelectedTab = (id: string) => {
    setSelectedTab(id)
    setActiveSections([0])
    setDaySelected(DEFAULT_DAY_SELECTED)
    if (id === 'schedule') {
      for (const listItem in NPS_SCHEDULE_TAB) {
        Animated.timing(scheduleList[listItem], {
          toValue: 1,
          duration: 0,
          easing: Easing.linear,
          useNativeDriver: true,
        }).start()
      }
    }
  }

  const handleOpenSchedule = (activeSections: any, sectionId: string, index: number) => {
    if (!listRendered) return
    if (activeSections.includes(index)) {
      setActiveSections([])
      setDaySelected('')
    } else {
      setActiveSections([index])
      setDaySelected(sectionId)
    }
  }

  const renderItem = (item) => {
    if (!item) return null
    const buyIn = item['BUY-IN']
    return (
      <View key={item.NAME} style={[styles.ItemContainer, buyIn ? styles.PaddingBottom10 : styles.PaddingBottom14]}>
        <View style={item.TIME ? styles.width80 : styles.width100}>
          <CustomText style={styles.Name}>
            {item.Sno ? item.Sno + ' ' : ''}
            {item.NAME}
          </CustomText>
          {buyIn && (
            <View style={styles.Flex}>
              <Money style={styles.Money} height={18} width={18} />
              <CustomText style={styles.BuyIn}>
                BUY-IN: {buyIn}
                {buyIn !== 'N/A' && item.FEE && '+' + item.FEE}
              </CustomText>
            </View>
          )}
        </View>
        <CustomText style={styles.Date}>{item.TIME}</CustomText>
      </View>
    )
  }

  const _renderHeader = (section, index: number, isActive: boolean) => {
    const transformStyle = { transform: [{ rotate: `${isActive ? 180 : 0}deg` }] }
    return section.content.length ? (
      <Animated.View style={[styles.LeftPosition, scheduleListStyle(index)]}>
        <CustomTouchableOpacity activeOpacity={0.8} onPress={() => handleOpenSchedule(activeSections, section.id, index)}>
          <CustomGradient colors={[colors.palette.gray34, colors.palette.black00]} style={styles.QuestionContainer}>
            <CustomText style={styles.QuestionText}>{section.title}</CustomText>
            <DownArrow style={[styles.ExpandIcon, transformStyle]} color={palette.yellowE31} />
          </CustomGradient>
        </CustomTouchableOpacity>
      </Animated.View>
    ) : (
      <Animated.View style={[styles.LeftPosition, scheduleListStyle(index)]}>
        <CustomTouchableOpacity activeOpacity={1} onPress={() => null}>
          <View style={[styles.QuestionContainer, styles.BreakDay]}>
            <CustomText style={styles.Title}>{section.title}</CustomText>
          </View>
        </CustomTouchableOpacity>
      </Animated.View>
    )
  }

  const _renderContent = (section, index) => {
    if (daySelected !== section.id) return null
    return (
      <Animated.View style={[styles.AnswerContainer, scheduleListStyle(index)]}>
        {section.content?.map((item) => {
          return renderItem(item)
        })}
      </Animated.View>
    )
  }

  const getSections = () => {
    if (selectedTab === 'schedule') {
      return NPS_SCHEDULE_TAB
    }
    return NPS_FREEROLLS_TAB
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader containerStyle={styles.HeaderStyle} title={'National Poker Series'} onBackButtonPress={onBackButtonPress} />
      <CustomAnimatedTabs containerStyle={styles.Margin} tabs={SCHEDULE_TABS} selectedTab={selectedTab} onPress={changeSelectedTab} />
      <ScrollView style={styles.ScrollViewContainer} showsVerticalScrollIndicator={false}>
        <Accordion
          sections={getSections()}
          activeSections={activeSections}
          renderHeader={_renderHeader}
          renderContent={_renderContent}
          onChange={() => null}
          underlayColor={'transparent'}
          renderAsFlatList={false}
        />
      </ScrollView>
    </View>
  )
})
