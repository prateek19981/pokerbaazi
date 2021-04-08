import React, { useRef, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Device } from '@utils'
import { observer } from 'mobx-react-lite'
import { CustomImage, ScreenHeader, LoadProgress } from '@components'
import { styles } from './schedule.style'
import FastImage from 'react-native-fast-image'
import { useStores } from '@models'
import { SectionList, View, Text, ScrollView, Animated } from 'react-native'
import { ScheduleListItem } from './components/list-item'
import { colors, fonts, Icon } from '@theme'
import { AnimatedButton } from '../../home-tourney/components/filter-buttons/animated-button'

const filters = [
  { title: 'schedule', name: 'Schedule' },
  { title: 'sattySchedule', name: 'Satty Schedule' },
  { title: 'featuredEvents', name: 'Featured Events' },
]
const ANIMATION_DURATION = 150

export interface SpecialSeriesScheduleProps {}

export const Schedule: React.FunctionComponent<SpecialSeriesScheduleProps> = observer(() => {
  const store = useStores()
  const { tabsInfo, isLoading } = store.PokerSpecialSeriesStore
  const schedule = tabsInfo?.schedule
  const buttons = useRef(filters.map(el => new Animated.Value(el.title === 'schedule' ? 1 : 0))).current
  const timing = useRef(null)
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
    if (timing.current) {
      timing.current.stop()
      timing.current = null
    }
    const seletedFilterIndex = filters.findIndex(el => el.title === filterSelected)
    if (index === seletedFilterIndex) {
      return
    }
    const prevAnimatedButton = buttons[seletedFilterIndex]
    const animatedButton = buttons[index]

    timing.current = [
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

    timing.current = Animated.parallel(timing.current).start(() => {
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
          />
        </>
      )}
    </SafeAreaView>
  )
})
