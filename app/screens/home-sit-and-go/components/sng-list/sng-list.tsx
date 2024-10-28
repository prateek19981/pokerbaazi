import {
  CustomFlashList,
  CustomPlotlineWidget,
  CustomShimmerPlaceholder,
  CustomText,
  CustomTouchableOpacity,
  Icon,
  MyRegisteredTourneyListCompact,
  TinyCarouselReanimated
} from '@components'
import { config } from '@config'
import { GAME_LIST_TYPE, LOBBY_TYPE, PLOTLINE_WIDGET_TYPE, TOURNEY_LIST_STATUS } from '@constants'
import { useStores } from '@models'
import { StackActions, useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { Device, insertPlotlineWidgets } from '@utils'
import React, { FunctionComponent, JSX, memo, useMemo, useRef } from 'react'
import { RefreshControl, View } from 'react-native'
import { FILTERS_CONTAINER_HEIGHT } from '../../../home-sit-and-go/home-sit-and-go.styles'
import { SngListItem } from '../sng-list-item/sng-list-item'
import { SNG_LIST_ITEM_HEIGHT } from '../sng-list-item/sng-list-item.styles'
import { makeStyles } from './sng-list.styles'

interface SngListProps {
  list?: TourneyType[]
  registeredTourneyList?: TourneyType[]
  onRefresh: () => void
  isRefreshing: boolean
  isPlaceholderVisible: boolean
  listType: string
  onScrollListener?: FunctionType
  tabFocused: boolean
  banners?: ObjectType[]
  onlyCompleted?: boolean
}

enum TITLE {
  MY_TOURNEY = -3,
  NO_TITLE = -1,
  LATE_REG = 0,
  STARTING_NEXT = 1,
  STARTING_LATER = 2,
  FINISHED = 3
}

const titleDetails = [
  { title: 'Registrations ending soon', icon: 'late-reg-available-icon' },
  { title: 'Starting Soon', icon: 'starting-next-hours-icon' },
  { title: 'Starting later', icon: 'starting-later-icon' },
  { title: 'Started/Finished', icon: 'started-finished-icon' }
]

const SectionTitle = ({ title }): JSX.Element | null => {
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

const FooterComponent = ({ styles, onPress, onlyCompleted }): JSX.Element | null => {
  if (onlyCompleted) {
    return null
  }
  return (
    <CustomTouchableOpacity style={styles.FooterButton} onPress={onPress}>
      <CustomText style={styles.FooterText}>{translate('tourney.viewFinishedSNG')}</CustomText>
    </CustomTouchableOpacity>
  )
}

const SngListComponent: FunctionComponent<SngListProps> = (props) => {
  const { isPlaceholderVisible, list = [], isRefreshing, onRefresh, registeredTourneyList = [], onlyCompleted = false, listType } = props
  const { onScrollListener, tabFocused, banners = [] } = props
  const navigation = useNavigation()
  const store = useStores()
  const { plotlineWidgetConfig = {} } = store.AppStaticConfigStore.plotlineConfig
  const { sngListWidgets = [] } = plotlineWidgetConfig

  const STATUS_ENUM = TOURNEY_LIST_STATUS

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const tabFocusedRef = useRef(tabFocused)
  // Note: Keep the value of tabFocused in a reference because renderItem is not being re-rendered again, and it keeps the old value of tabFocused.
  if (tabFocusedRef.current !== tabFocused) {
    tabFocusedRef.current = tabFocused
  }

  const onTourneyPress = useRef((tourney: TourneyType) => {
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

  const HeaderComponent = useMemo(() => (
    <View style={styles.HeaderContainer}>
      <TinyCarouselReanimated
        items={banners}
        from={GAME_LIST_TYPE.SIT_AND_GO}
        showHowToPlay={false}
        useHorizontalScroll={Device.isAndroid}
      />
    </View>
  ), [])

  const renderItem = ({ item }): JSX.Element => {
    if (item.itemType === TITLE.NO_TITLE) {
      return <SngListItem tourney={item} onPress={onTourneyPress} />
    } else if (item.itemType === TITLE.MY_TOURNEY) {
      return (
        <MyRegisteredTourneyListCompact
          registeredTourneyList={registeredTourneyList}
          isSng={true}
          lobbyType={LOBBY_TYPE.SNG}
          isNewListing={false}
        />
      )
    } else if (item.itemType === PLOTLINE_WIDGET_TYPE) {
      return <CustomPlotlineWidget testID={item.testID} />
    } else {
      return <SectionTitle title={item.itemType} />
    }
  }
  const data = useMemo(() => {
    const lateReg: TourneyType[] = []
    const startingNext: TourneyType[] = []
    const finished: TourneyType[] = []

    list.forEach((item: TourneyType) => {
      if (item.status === STATUS_ENUM.LATE_REG) {
        lateReg.push({ itemType: TITLE.NO_TITLE, ...item })
      }

      if ([STATUS_ENUM.ANNOUNCED, STATUS_ENUM.REGISTERING].includes(Number(item.status))) {
        startingNext.push({ itemType: TITLE.NO_TITLE, ...item })
      }

      if ([STATUS_ENUM.STARTED, STATUS_ENUM.FINISHED].includes(Number(item.status))) {
        finished.push({ itemType: TITLE.NO_TITLE, ...item })
      }
    })

    finished.sort((a, b) => Number(a.status) - Number(b.status))

    const mergedData: any[] = []

    if (lateReg.length) {
      mergedData.push(...[{ itemType: TITLE.LATE_REG }, ...lateReg])
    }

    if (startingNext.length) {
      mergedData.push(...[{ itemType: TITLE.STARTING_NEXT }, ...startingNext])
    }

    if (finished.length) {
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
        estimatedItemSize={SNG_LIST_ITEM_HEIGHT}
        refreshControl={<RefreshControl onRefresh={onRefresh} refreshing={isRefreshing} progressViewOffset={FILTERS_CONTAINER_HEIGHT} />}
        ListHeaderComponent={HeaderComponent as JSX.Element}
        ListFooterComponent={(<FooterComponent styles={styles} onPress={onViewPastSng} onlyCompleted={onlyCompleted} />) as any}
        emptyListTitle={translate('emptyStateMessages.noSitAndGosAvailableHeading')}
        emptyListMessage={translate('emptyStateMessages.noSitAndGosAvailableText')}
        loaderComponent={
          config.ENABLE_SHIMMER_PLACEHOLDER
            ? (
              <CustomShimmerPlaceholder count={7} style={styles.ShimmerPlaceholder} containerStyle={styles.ShimmerPlaceholderContainer} />
            )
            : null
        }
      />
    </View>
  )
}

export const SngList = memo(SngListComponent)
