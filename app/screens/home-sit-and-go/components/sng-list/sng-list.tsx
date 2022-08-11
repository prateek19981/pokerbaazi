import React, { FunctionComponent, memo, useMemo, useRef } from 'react'
import { Text, View } from 'react-native'
import { makeStyles } from '../../../../components/tourney-list/tourney-list.styles'
import { CustomShimmerPlaceholder, LayoutProvider } from '@components'
import { translate } from '@translate'
import { AudioPlayer, Device } from '@utils'
import { Icon, useTheme } from '@theme'
import { useNavigation } from '@react-navigation/native'
import { SngListItem } from '../sng-list-item/sng-list-item'
import { CustomFlashList } from '../../../../components/custom-flash-list'

interface SngListProps {
  list?: any
  onRefresh: () => void
  isRefreshing: boolean
  isPlaceholderVisible: boolean
}

enum TITLE {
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

const ITEM_HEIGHT = 127 + 14 // height + marginVertical
const ITEM_WIDTH = Device.screenWidth // device width - marginHorizontal

const TITLE_HEIGHT = 25 + 8 // height + marginVertical
const TITLE_WIDTH = Device.screenWidth // device width - marginHorizontal

const SngListComponent: FunctionComponent<SngListProps> = props => {
  const { isPlaceholderVisible, list, isRefreshing, onRefresh } = props
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const getSectionTitle = title =>
    titleDetails[title] ? (
      <View style={styles.Content}>
        <Icon name={titleDetails[title].icon} size={20} style={styles.ContentIcon} color={colors.palette.gray52} />
        <Text style={styles.ContentValue}>{titleDetails[title].title}</Text>
      </View>
    ) : null

  const onTourneyPress = useRef(tourney => {
    AudioPlayer.playClickSound()
    navigation.navigate('HomeTourneyDetails', {
      tourney: {
        status: tourney.status,
        tourneyId: tourney.tourneyId,
        serverId: tourney.serverId,
        gameType: tourney.gameType,
        serverUrl: tourney.serverUrl,
        tourneyName: tourney.tourneyName,
      }
    })
  }).current

  const renderItem = ({ item }) => {
    return (
      <>
        {item.itemType === -1 ? (
          <SngListItem tourney={item} onPress={onTourneyPress} />
        ) : (
          getSectionTitle(item.itemType)
        )}
      </>
    )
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

    return mergedData
  }, [list])

  const layoutProvider = useMemo(
    () =>
      new LayoutProvider(
        index => data[index]?.itemType,
        (type, dim) => {
          dim.width = type === TITLE.NO_TITLE ? ITEM_WIDTH : TITLE_WIDTH
          dim.height = type === TITLE.NO_TITLE ? ITEM_HEIGHT : TITLE_HEIGHT
        },
      ),
    [data],
  )

  return (
    <View style={styles.Container}>
      {/* <RecyclerView
        isLoading={isPlaceholderVisible}
        data={data}
        layoutProvider={layoutProvider}
        renderItem={renderItem}
        isRefreshing={isRefreshing}
        onRefresh={onRefresh}
        emptyListTitle={translate(`emptyStateMessages.noSitAndGosAvailableHeading`)}
        emptyListMessage={translate(`emptyStateMessages.noSitAndGosAvailableText`)}
      /> */}
      <CustomFlashList
        isLoading={isPlaceholderVisible}
        data={data}
        renderItem={renderItem}
        isRefreshing={isRefreshing}
        onRefresh={onRefresh}
        emptyListTitle={translate(`emptyStateMessages.noSitAndGosAvailableHeading`)}
        emptyListMessage={translate(`emptyStateMessages.noSitAndGosAvailableText`)}
        loaderComponent={<CustomShimmerPlaceholder count={7} style={styles.ShimmerPlaceholder} containerStyle={styles.ShimmerPlaceholderContainer} />}
      />
    </View>
  )
}

export const SngList = memo(SngListComponent)
