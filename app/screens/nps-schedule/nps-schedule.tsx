import { CustomAnimatedTabs, CustomText, CustomTouchableOpacity, ScreenHeader } from '@components'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { palette } from '@theme'
import React, { observer } from 'mobx-react-lite'
import { FunctionComponent, useCallback, useMemo, useRef, useState } from 'react'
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
  const scheduleList = useRef(new Animated.Value(0)).current

  const scheduleListStyle = useMemo(() => {
    return {
      opacity: scheduleList,
      transform: [
        {
          translateX: scheduleList.interpolate({
            inputRange: [0, 1],
            outputRange: [0, -NPS_SCHEDULE_LIST_TRANSLATEX],
          }),
        },
      ],
    }
  }, [])

  const onBackButtonPress = useRef(() => {
    store.AppStateStore.setShowNpsShortVideo(true)
    navigation.goBack()
  }).current

  const handleAnimation = useRef(() => {
    Animated.timing(scheduleList, {
      toValue: 1,
      duration: 500,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start()
    setActiveSections([0])
    setDaySelected(DEFAULT_DAY_SELECTED)
    setListRendered(true)
  }).current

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

  const changeSelectedTab = useCallback((id: string) => {
    setSelectedTab(id)
    setActiveSections([0])
    setDaySelected(DEFAULT_DAY_SELECTED)
  }, [])

  const handleOpenSchedule = useCallback((activeSections: any, sectionId: string, index: number) => {
    if (!listRendered) return
    if (activeSections.includes(index)) {
      setActiveSections([])
      setDaySelected('')
    } else {
      setActiveSections([index])
      setDaySelected(sectionId)
    }
  }, [activeSections])

  const renderItem = useCallback((item) => {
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
  }, [])

  const _renderHeader = useCallback(
    (section: any, index: number, isActive: boolean) => {
      const transformStyle = { transform: [{ rotate: `${isActive ? 180 : 0}deg` }] }
      return section.content.length ? (
        <Animated.View style={[styles.LeftPosition, scheduleListStyle]}>
          <CustomTouchableOpacity activeOpacity={0.8} onPress={() => handleOpenSchedule(activeSections, section.id, index)}>
            <View style={styles.QuestionContainer}>
              <CustomText style={styles.QuestionText}>{section.title}</CustomText>
              <DownArrow style={[styles.ExpandIcon, transformStyle]} color={palette.yellowE31} />
            </View>
          </CustomTouchableOpacity>
        </Animated.View>
      ) : (
        <Animated.View style={[styles.LeftPosition, scheduleListStyle]}>
          <CustomTouchableOpacity activeOpacity={1} onPress={() => null}>
            <View style={[styles.QuestionContainer, styles.BreakDay]}>
              <CustomText style={styles.Title}>{section.title}</CustomText>
            </View>
          </CustomTouchableOpacity>
        </Animated.View>
      )
    },
    [selectedTab, activeSections],
  )

  const _renderContent = useCallback(
    (section: any) => {
      if (daySelected !== section.id) return null
      return (
        <Animated.View style={[styles.AnswerContainer, scheduleListStyle]}>
          {section.content?.map((item) => {
            return renderItem(item)
          })}
        </Animated.View>
      )
    },
    [activeSections],
  )

  const sections = useMemo(() => {
    if (selectedTab === 'schedule') {
      return NPS_SCHEDULE_TAB
    }
    return NPS_FREEROLLS_TAB
  }, [selectedTab])

  return (
    <View style={styles.Container}>
      <ScreenHeader containerStyle={styles.HeaderStyle} title={'National Poker Series'} onBackButtonPress={onBackButtonPress} />
      <CustomAnimatedTabs containerStyle={styles.Margin} tabs={SCHEDULE_TABS} selectedTab={selectedTab} onPress={changeSelectedTab} />
      <ScrollView style={styles.ScrollViewContainer} showsVerticalScrollIndicator={false}>
        <Accordion
          sections={sections}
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
