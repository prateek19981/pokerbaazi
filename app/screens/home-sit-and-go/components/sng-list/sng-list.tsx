import React, { FunctionComponent, memo, useMemo, useRef } from 'react'
import { RefreshControl, View } from 'react-native'
import { StackActions, useNavigation } from '@react-navigation/native'

import {
  CustomFlashList,
  CustomPlotlineWidget,
  CustomShimmerPlaceholder,
  CustomText,
  CustomTouchableOpacity,
  Icon,
  MyRegisteredTourneyListCompact,
  TinyCarouselReanimated,
} from '@components'
import { translate } from '@translate'
import { Device, insertPlotlineWidgets } from '@utils'
import { useTheme } from '@theme'
import { config } from '@config'
import { SngListItem } from '../sng-list-item/sng-list-item'
import { makeStyles } from './sng-list.styles'
import { GAME_LIST_TYPE, LOBBY_TYPE, PLOTLINE_WIDGET_TYPE } from '@constants'
import { FILTERS_CONTAINER_HEIGHT } from '../../../home-sit-and-go/home-sit-and-go.styles'
import { useStores } from '@models'

interface SngListProps {
  list?: any
  registeredTourneyList?: any
  onRefresh: () => void
  isRefreshing: boolean
  isPlaceholderVisible: boolean
  listType: string
  onScrollListener?: FunctionType
  tabFocused: boolean
  banners?: any[]
  onlyCompleted?: boolean
}

enum TITLE {
  MY_TOURNEY = -3,
  NO_TITLE = -1,
  LATE_REG = 0,
  STARTING_NEXT = 1,
  STARTING_LATER = 2,
  FINISHED = 3,
}

const titleDetails = [
  { title: 'Registrations ending soon', icon: 'late-reg-available-icon' },
  { title: 'Starting Soon', icon: 'starting-next-hours-icon' },
  { title: 'Starting later', icon: 'starting-later-icon' },
  { title: 'Started/Finished', icon: 'started-finished-icon' },
]

const SectionTitle = ({ title }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  if (titleDetails[title]) {
    return (
      <View style={styles.Content}>
        <Icon name={titleDetails[title].icon} size={20} style={styles.ContentIcon} color={colors.palette.gray52} />
        <CustomText style={styles.ContentValue}>{titleDetails[title].title}</CustomText>
      </View>
    )
  }
  return null
}

const FooterComponent = ({ styles, onPress, onlyCompleted }) => {
  if (onlyCompleted) {
    return null
  }
  return (
    <View style={styles.FooterContainer}>
      <CustomTouchableOpacity style={styles.FooterButton} onPress={onPress}>
        <CustomText style={styles.FooterText}>View Past Sit & Go's</CustomText>
      </CustomTouchableOpacity>
    </View>
  )
}

const SngListComponent: FunctionComponent<SngListProps> = props => {
  const { isPlaceholderVisible, list, isRefreshing, onRefresh, registeredTourneyList, onlyCompleted = false, listType } = props
  const { onScrollListener, tabFocused, banners } = props
  const navigation = useNavigation()
  const store = useStores()
  const { plotlineWidgetConfig = {} } = store.AppStaticConfigStore.plotlineConfig
  const { sngListWidgets = [] } = plotlineWidgetConfig

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const tabFocusedRef = useRef(tabFocused)
  // Note: Keep the value of tabFocused in a reference because renderItem is not being re-rendered again, and it keeps the old value of tabFocused.
  if (tabFocusedRef.current !== tabFocused) {
    tabFocusedRef.current = tabFocused
  }

  const onTourneyPress = useRef(tourney => {
    if (tabFocusedRef.current) {
      navigation.navigate('HomeTourneyDetails', {
        tourney: {
          status: tourney.status,
          tourneyId: tourney.tourneyId,
          serverId: tourney.serverId,
          gameType: tourney.gameType,
          serverUrl: tourney.serverUrl,
          tourneyName: tourney.tourneyName,
          lobbyId: tourney.lobbyId,
          gameId: tourney.gameId,
          tourneyShortName: tourney.tourneyShortName
        }
      })
    }
  }).current

  const onViewPastSng = useRef(() => {
    const pushAction = StackActions.push('HomeSitAndGo', { onlyCompleted: true })
    navigation.dispatch(pushAction)
  }).current

  const HeaderComponent = useMemo(() => {
    return (
      <View style={styles.HeaderContainer}>
        <TinyCarouselReanimated items={banners} from={GAME_LIST_TYPE.SIT_AND_GO} showHowToPlay={false} useHorizontalScroll={Device.isAndroid}/>
      </View>
    )
  }, [])

  const renderItem = ({ item }) => {
    if (item.itemType === TITLE.NO_TITLE) {
      return <SngListItem tourney={item} onPress={onTourneyPress} />
    } else if (item.itemType === TITLE.MY_TOURNEY) {
      return <MyRegisteredTourneyListCompact registeredTourneyList={registeredTourneyList} isSng={true} lobbyType={LOBBY_TYPE.SNG} />
    } else if (item.itemType === PLOTLINE_WIDGET_TYPE) {
      return <CustomPlotlineWidget testID={item.testID} />
    } else {
      return <SectionTitle title={item.itemType} />
    }
  }
  const data = useMemo(() => {
    const lateReg = []
    const startingNext = []
    const finished = []

    const titleIndexes = []

    list.forEach((item) => {
      if (item.status === 8) {
        lateReg.push({ itemType: TITLE.NO_TITLE, ...item })
      }

      if ([0, 1].includes(item.status)) {
        startingNext.push({ itemType: TITLE.NO_TITLE, ...item })
      }

      if ([3, 5].includes(item.status)) {
        finished.push({ itemType: TITLE.NO_TITLE, ...item })
      }
    })

    finished.sort((a, b) => a.status - b.status)

    const mergedData = []

    if (lateReg.length) {
      titleIndexes.push(mergedData.length)
      mergedData.push(...[{ itemType: TITLE.LATE_REG }, ...lateReg])
    }

    if (startingNext.length) {
      titleIndexes.push(mergedData.length)
      mergedData.push(...[{ itemType: TITLE.STARTING_NEXT }, ...startingNext])
    }

    if (finished.length) {
      titleIndexes.push(mergedData.length)
      mergedData.push(...[{ itemType: TITLE.FINISHED }, ...finished])
    }

    // My Tournaments
    if (registeredTourneyList?.length) {
      mergedData.unshift({ itemType: TITLE.MY_TOURNEY })
    }

    if (listType === GAME_LIST_TYPE.SIT_AND_GO && sngListWidgets.length && mergedData?.length) {
      return insertPlotlineWidgets(mergedData, sngListWidgets, listType)
    }

    return mergedData
  }, [list, registeredTourneyList])

  return (
    <View style={styles.Container}>
      <CustomFlashList
        isLoading={isPlaceholderVisible}
        data={data}
        onScroll={onScrollListener}
        renderItem={renderItem}
        estimatedItemSize={127}
        refreshControl={
          <RefreshControl
            onRefresh={onRefresh}
            refreshing={isRefreshing}
            progressViewOffset={FILTERS_CONTAINER_HEIGHT}
          />
        }
        ListHeaderComponent={HeaderComponent as any}
        ListFooterComponent={<FooterComponent styles={styles} onPress={onViewPastSng} onlyCompleted={onlyCompleted} /> as any}
        emptyListTitle={translate(`emptyStateMessages.noSitAndGosAvailableHeading`)}
        emptyListMessage={translate(`emptyStateMessages.noSitAndGosAvailableText`)}
        loaderComponent={
          config.ENABLE_SHIMMER_PLACEHOLDER
            ? <CustomShimmerPlaceholder count={7} style={styles.ShimmerPlaceholder} containerStyle={styles.ShimmerPlaceholderContainer} />
            : null
        }
      />
    </View>
  )
}

export const SngList = memo(SngListComponent)
