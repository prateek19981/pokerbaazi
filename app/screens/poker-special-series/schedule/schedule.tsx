import React, { useRef, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Device } from '@utils'
import { observer } from 'mobx-react-lite'
import { CustomImage, LoadProgress, ScreenHeader, useNpsTabBarHeight } from '@components'
import { styles } from './schedule.style'
import FastImage from 'react-native-fast-image'
import { useStores } from '@models'
import { Animated, SectionList, Text, View } from 'react-native'
import { ScheduleListItem } from './components/list-item'
import { colors, Icon } from '@theme'
import { AnimatedButton } from '../../home-tourney/components/filter-buttons/animated-button'
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs'

const filters = [
  { title: 'schedule', name: 'Schedule' },
  // { title: 'sattySchedule', name: 'Satty Schedule' },
  { title: 'featuredEvents', name: 'Featured Events' },
]
const ANIMATION_DURATION = 150

export interface SpecialSeriesScheduleProps {}

export const Schedule: React.FunctionComponent<SpecialSeriesScheduleProps> = observer(() => {
  const tabBarHeight = useBottomTabBarHeight()
  const store = useStores()
  useNpsTabBarHeight(tabBarHeight)
  const { tabsInfo, isLoading } = store.PokerSpecialSeriesStore
  const schedule = tabsInfo?.schedule
  const buttons = useRef(filters.map(el => new Animated.Value(el.title === 'schedule' ? 1 : 0))).current
  const [filterSelected, setFilter] = useState('schedule')

  const _renderListItem = ({ item, index }) => {
    return (
      <ScheduleListItem
        gameCardTitle={item.name}
        currentDate={item.startTime}
        specialText={item.specialText}
        featured={item.isFeatured}
        icon={item.iconUri}
        buyInValue={item.buyIn}
      />
    )
  }
  const listData = () => {
    return schedule.items[filterSelected].map(item => ({ title: item.sectionName, data: item.sectionItems }))
  }

  const renderSectionHeader = ({ section: { title } }) => (
    <View style={styles.SectionHeaderView}>
      <Icon name={'starting-later-special-series'} size={20} color={colors.palette.gray5e} />
      <Text style={styles.SectionHeaderText}>{title}</Text>
    </View>
  )

  const onPressButtonFilter = index => {
    const seletedFilterIndex = filters.findIndex(el => el.title === filterSelected)
    if (index === seletedFilterIndex) {
      return
    }
    const prevAnimatedButton = buttons[seletedFilterIndex]
    const animatedButton = buttons[index]

    const animations = [
      Animated.timing(animatedButton, {
        duration: ANIMATION_DURATION,
        useNativeDriver: false,
        toValue: 1,
      }),
      Animated.timing(prevAnimatedButton, {
        duration: ANIMATION_DURATION,
        useNativeDriver: false,
        toValue: 0,
      }),
    ]

    Animated.parallel(animations).start(() => {
      setFilter(filters[index].title)
    })
  }

  if (!schedule && !isLoading) {
    return (
      <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['left'] : []}>
        <ScreenHeader containerStyle={styles.ScreenHeader} title={''} />
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['left'] : []}>
      <ScreenHeader containerStyle={styles.ScreenHeader} title={''} />
      {isLoading ? (
        <LoadProgress visible />
      ) : (
        <>
          <CustomImage
            resizeMode={FastImage.resizeMode.contain}
            style={styles.MainBanner}
            source={{ uri: schedule.mainBannerUri }}
          />
          <View style={styles.FilterButtonsView}>
            {filters.map(({ title, name }, index) => {
              const animatedValue = buttons[index]

              return (
                <AnimatedButton
                  key={'button-' + index}
                  animatedValue={animatedValue}
                  title={title}
                  displayTitle={name}
                  iconPosition="right"
                  index={index}
                  onPress={onPressButtonFilter}
                />
              )
            })}
          </View>
          <SectionList
            sections={listData()}
            bounces={true}
            overScrollMode={'always'}
            renderItem={_renderListItem}
            maxToRenderPerBatch={10}
            keyExtractor={item => item.name}
            stickySectionHeadersEnabled={false}
            renderSectionHeader={renderSectionHeader}
            contentContainerStyle={styles.ListContainer}
          />
        </>
      )}
    </SafeAreaView>
  )
})
