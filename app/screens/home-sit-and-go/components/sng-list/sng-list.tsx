import React, { FunctionComponent, memo, useMemo, useRef } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomShimmerPlaceholder, CustomText, Icon, CustomPlotlineWidget } from '@components'
import { translate } from '@translate'
import { AudioPlayer, insertPlotlineWidgets } from '@utils'
import { useTheme } from '@theme'
import { config } from '@config'

import { SngListItem } from '../sng-list-item/sng-list-item'
import { CustomFlashList } from '../../../../components/custom-flash-list'

import { makeStyles } from '../../../../components/tourney-list/tourney-list.styles'
import { useStores } from '@models'
import { GAME_LIST_TYPE, PLOTLINE_WIDGET_TYPE } from '@constants'

interface SngListProps {
  list?: any
  onRefresh: () => void
  isRefreshing: boolean
  isPlaceholderVisible: boolean
  listType: string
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

const SngListComponent: FunctionComponent<SngListProps> = props => {
  const { isPlaceholderVisible, list, isRefreshing, onRefresh, listType } = props
  const navigation = useNavigation()
  const store = useStores()
  const { plotlineWidgetConfig = {} } = store.AppStaticConfigStore.plotlineConfig
  const { sngListWidgets = [] } = plotlineWidgetConfig

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const getSectionTitle = (title: string | number) =>
    titleDetails[title] ? (
      <View style={styles.Content}>
        <Icon name={titleDetails[title].icon} size={20} style={styles.ContentIcon} color={colors.palette.gray52} />
        <CustomText style={styles.ContentValue}>{titleDetails[title].title}</CustomText>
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
        lobbyId: tourney.lobbyId,
        gameId: tourney.gameId,
        tourneyShortName: tourney.tourneyShortName
      }
    })
  }).current

  const renderItem = ({ item }) => {
    if (item.itemType === PLOTLINE_WIDGET_TYPE) {
      return <CustomPlotlineWidget testID={item.testID} />
    }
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

    if (listType === GAME_LIST_TYPE.SIT_AND_GO && sngListWidgets.length && mergedData?.length) {
      return insertPlotlineWidgets(mergedData, sngListWidgets, listType)
    }

    return mergedData
  }, [list])

  return (
    <View style={styles.Container}>
      <CustomFlashList
        isLoading={isPlaceholderVisible}
        data={data}
        renderItem={renderItem}
        isRefreshing={isRefreshing}
        onRefresh={onRefresh}
        emptyListTitle={translate(`emptyStateMessages.noSitAndGosAvailableHeading`)}
        emptyListMessage={translate(`emptyStateMessages.noSitAndGosAvailableText`)}
        loaderComponent={
          config.ENABLE_SHIMMER_PLACEHOLDER
            ? <CustomShimmerPlaceholder count={7} style={styles.ShimmerPlaceholder} containerStyle={[styles.ShimmerPlaceholderContainer, styles.ShimmerPlaceholderContainerSng]} />
            : null
        }
      />
    </View>
  )
}

export const SngList = memo(SngListComponent)
