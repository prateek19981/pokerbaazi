import React, { memo, useMemo, FunctionComponent as Component, useRef, useCallback } from 'react'
import { FlatList, SectionList, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { styles } from './tourney-list.styles'
import { colors, Icon } from '@theme'
import { GenericErrorLottie, LoadProgress } from '@components'
import { TourneyListItem } from '../../components/tourney-list-item/tourney-list-item'
import { translate } from '../../i18n'
import { images } from '@utils'

export interface TourneysListProps {
  tourneyList?: any
  onRefresh: () => void
  isRefreshing: boolean
  isPlaceholderVisible: boolean,
  tabFocused: boolean
}

enum TITLE {
  NO_TITLE = -1,
  LATE_REG,
  STARTING_NEXT,
  STARTING_LATER,
  FINISHED
}

const titleDetails =
  [{ title: 'Late registration available', icon: 'late-reg-available-icon' },
    { title: 'Starting in next 2 hours', icon: 'starting-next-hours-icon' },
    { title: 'Starting later', icon: 'starting-later-icon' },
    { title: 'Started/Finished', icon: 'started-finished-icon' }]

const ITEM_HEIGHT = 86.7 + 8 // height + marginVertical
const TITLE_HEIGHT = 25 + 8 // height + marginVertical

const TourneyListComponent: Component<TourneysListProps> = props => {
  const { tourneyList = [], onRefresh, isRefreshing, isPlaceholderVisible, tabFocused } = props

  const navigation = useNavigation()

  const titleIndexes = []
  const data = useMemo(() => {
    const lateReg = []
    const startingNext = []
    const startingLater = []
    const finished = []

    tourneyList.forEach((item, index) => {
      if (item.status === 8) {
        lateReg.push({ itemType: TITLE.NO_TITLE, ...item })
      }

      if (item.status === 1 && Date.now() - item.startTime < 7200) {
        const toStart = item.startTime - new Date().getTime()
        if (toStart < 7200000) {
          startingNext.push({ itemType: TITLE.NO_TITLE, ...item })
        } else {
          startingLater.push({ itemType: TITLE.NO_TITLE, ...item })
        }
      }

      if (item.status === 0) {
        startingLater.push({ itemType: TITLE.NO_TITLE, ...item })
      } else if ([3, 5].includes(item.status)) {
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

    if (startingLater.length) {
      titleIndexes.push(mergedData.length)
      mergedData.push(...[{ itemType: TITLE.STARTING_LATER }, ...startingLater])
    }

    if (finished.length) {
      titleIndexes.push(mergedData.length)
      mergedData.push(...[{ itemType: TITLE.FINISHED }, ...finished])
    }

    return mergedData

  }, [tourneyList])

  const getItemLayout = useCallback((data, index) => {
    const titlesAboveItem = titleIndexes.findIndex((ele, titleIndex) => ele === index
      ? true
      : ((ele > index) || ((titleIndex === titleIndexes.length - 1) && (index > titleIndexes[titleIndexes.length - 1]))))
    const length = data[index].itemType === TITLE.NO_TITLE ? ITEM_HEIGHT : TITLE_HEIGHT
    const offset = (index - titlesAboveItem) * ITEM_HEIGHT + titlesAboveItem * TITLE_HEIGHT
    return { length, offset, index }
  }, [titleIndexes])

  const getSectionTitle = (title) => (
    titleDetails[title]
      ? <View style={styles.Content}>
        <Icon name={titleDetails[title].icon} size={20} style={styles.ContentIcon} color={colors.palette.gray52}/>
        <Text style={styles.ContentValue}>{titleDetails[title].title}</Text>
      </View>
      : null
  )

  const renderListItem = ({ item, index }) => {
    return (
      <>
        { item.itemType === -1
          ? <TourneyListItem
            gameCardTitle={item.name}
            gameCardIcon={Math.ceil(index % 2) + 1}
            featured={item.featured}
            totalValue={item.winAmount}
            totalPlayersCount={item.playerCount}
            minBuyInValue={item.buyIn}
            currentDate={item.startTime}
            preset={item.status}
            onPress={() => {
              if (!tabFocused) {
                return
              }
              navigation.navigate('HomeTourneyDetails', {
                item: {
                  status: item.status,
                  tourneyId: item.tourneyId,
                  serverId: item.serverId,
                  gameType: item.gameType,
                  serverUrl: item.serverUrl,
                  name: item.name,
                },
              })
            }}
            showTicket={true}
          />
          : getSectionTitle(item.itemType)
        }
      </>
    )
  }

  const _renderEmptyListComponent = () => {
    return (
      <GenericErrorLottie
        title={translate(`emptyStateMessages.noTournamentsAvailableHeading`)}
        detail={translate(`emptyStateMessages.noTournamentsAvailableText`)}
        lottieSource={images['image_no_results']}
        isLottie={false}
        isImage={true}
      />
    )
  }

  return (
    <View style={styles.Container}>
      {isPlaceholderVisible ? (
        <LoadProgress visible={true}/>
      ) : (
        <FlatList
          keyExtractor={(item, index) => item.id + '' + index }
          data={data}
          bounces={true}
          overScrollMode={'always'}
          // maxToRenderPerBatch={10}
          renderItem={renderListItem}
          refreshing={isRefreshing}
          onRefresh={onRefresh}
          ListEmptyComponent={_renderEmptyListComponent}
          getItemLayout={getItemLayout}
        />
      )}
    </View>
  )
}

export const TourneyList = memo(TourneyListComponent)
