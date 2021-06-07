import React, { useRef, useState } from 'react'
import { deeplinkNavigate, Device } from '@utils'
import { observer } from 'mobx-react-lite'
import { AudioPlayerComponent, CustomSafeAreaView, CustomImage, LoadProgress, ScreenHeader } from '@components'
import { styles } from './schedule.style'
import { useStores } from '@models'
import { Animated, SectionList, Text, TouchableOpacity, View } from 'react-native'
import { ScheduleListItem } from './components/list-item'
import { colors, Icon } from '@theme'
import { AnimatedButton } from '../../home-tourney/components/filter-buttons/animated-button'
import { useNavigation } from '@react-navigation/core'
import { TinyCarousel } from '../../../components/tiny-carousel/tiny-carousel'

const filters = [
  { title: 'schedule', name: 'Schedule' },
  // { title: 'sattySchedule', name: 'Satty Schedule' },
  { title: 'featuredEvents', name: 'Featured Events' },
]
const ANIMATION_DURATION = 150

export interface SpecialSeriesScheduleProps {}

export const Schedule: React.FunctionComponent<SpecialSeriesScheduleProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const { tabsInfo, isLoading, isNPS } = store.PokerSpecialSeriesStore
  const schedule = tabsInfo?.schedule
  const buttons = useRef(filters.map(el => new Animated.Value(el.title === 'schedule' ? 1 : 0))).current
  const [filterSelected, setFilter] = useState('schedule')

  const MAIN_BANNER_WIDTH_ASPECT_RATIO = schedule?.mainBanner?.width / schedule?.mainBanner?.height
  const MAIN_BANNER_WIDTH = Device.screenWidth
  const MAIN_BANNER_HEIGHT = MAIN_BANNER_WIDTH / MAIN_BANNER_WIDTH_ASPECT_RATIO

  const renderListItem = ({ item, index }) => {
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
      <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['left'] : []}>
        <ScreenHeader containerStyle={styles.ScreenHeader} title={''} />
      </CustomSafeAreaView>
    )
  }

  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['left'] : []}>
      <ScreenHeader containerStyle={styles.ScreenHeader} title={''} />
      {isNPS ? <AudioPlayerComponent playerType={'large'}/> : null}
      {isLoading ? (
        <LoadProgress visible />
      ) : (
        <>
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={() => deeplinkNavigate(navigation, schedule.mainBanner?.deeplinkParams, true)}
          >
            <CustomImage
              resizeMode={'contain'}
              style={{ width: MAIN_BANNER_WIDTH, height: MAIN_BANNER_HEIGHT }}
              source={{ uri: schedule.mainBanner?.uri }}
            />
          </TouchableOpacity>
          {schedule.banners && <TinyCarousel tournamentBanners={schedule.banners} />}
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
            renderItem={renderListItem}
            maxToRenderPerBatch={10}
            keyExtractor={item => item.name}
            stickySectionHeadersEnabled={false}
            renderSectionHeader={renderSectionHeader}
            contentContainerStyle={styles.ListContainer}
          />
        </>
      )}
    </CustomSafeAreaView>
  )
})
