import React, { memo, useMemo, FunctionComponent as Component, useRef } from 'react'
import { SectionList, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { styles } from './tourney-list.styles'
import { colors, Icon } from '@theme'
import { GenericErrorLottie, LoadProgress } from '@components'
import { TourneyListItem } from '../../components/tourney-list-item/tourney-list-item'
// import NoItemsLottie from '../generic-error-lottie/assets/no-items-lottie.json'
import { translate } from '../../i18n'

export interface TourneysListProps {
  tourneyList?: any
  onRefresh: () => void
  isRefreshing: boolean
  isPlaceholderVisible: boolean
}

const titles = ['Late registration available', 'Starting in next 2 hours', 'Starting later', 'Started/Finished']

const TourneyListComponent: Component<TourneysListProps> = props => {
  const { tourneyList = [], onRefresh, isRefreshing, isPlaceholderVisible } = props

  const navigation = useNavigation()

  const sectionlistRef = useRef(null)

  const srcollRef = useRef(false)

  const data = useMemo(() => {
    const DATA = [
      { title: 0, data: [] },
      { title: 1, data: [] },
      { title: 2, data: [] },
      { title: 3, data: [] },
    ]
    tourneyList.forEach(el => {
      if (el.status === 8) {
        DATA[0].data.push(el)
      }
      if (el.status === 1 && Date.now() - el.startTime < 7200) {
        const toStart = el.startTime - new Date().getTime()
        if (toStart < 7200000) {
          DATA[1].data.push(el)
        } else {
          DATA[2].data.push(el)
        }
      }
      if (el.status === 0) {
        DATA[2].data.push(el)
      } else if (el.status === 3 || el.status === 5) {
        DATA[3].data.push(el)
      }
    })
    DATA[3].data = DATA[3].data.sort((a, b) => a.status - b.status)
    if (DATA[0].data.length || DATA[1].data.length || DATA[2].data.length || DATA[3].data.length) {
      return DATA
    } else {
      return []
    }
  }, [tourneyList])

  const onScroll = useRef(() => {
    if (!srcollRef.current) {
      srcollRef.current = true
    }
  }).current

  const renderSectionTitle = (title) => {
    return (
      <View style={styles.Content}>
        {title === 0 && data[0].data.length ? (
          <Icon name={'late-reg-available-icon'} size={20} style={styles.ContentIcon} />
        ) : null}
        {title === 1 && data[1].data.length ? (
          <Icon name={'starting-next-hours-icon'} size={20} style={styles.ContentIcon} color={colors.palette.gray5e} />
        ) : null}
        {title === 2 && data[2].data.length ? (
          <Icon name={'starting-later-icon'} size={20} style={styles.ContentIcon} color={colors.palette.gray52} />
        ) : null}
        {title === 3 && data[3].data.length ? (
          <Icon name={'started-finished-icon'} size={20} style={styles.ContentIcon} color={colors.palette.gray52} />
        ) : null}
        {data[title].data.length ? <Text style={styles.ContentValue}>{titles[title]}</Text> : null}
      </View>
    )
  }

  const _renderListItem = ({ item, index }) => {
    return (
      <TourneyListItem
        gameCardTitle={item.name}
        gameCardIcon={Math.ceil(index % 2) + 1}
        featured={item.featured}
        totalValue={item.winAmount}
        totalPlayersCount={item.playerCount}
        minBuyInValue={item.buyIn}
        currentDate={item.startTime}
        preset={item.status}
        onPress={() => {
          if (!srcollRef.current) {
            sectionlistRef.current && sectionlistRef.current._wrapperListRef._listRef.scrollToOffset({ offset: 0.5 })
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
    )
  }

  const _renderEmptyListComponent = () => {
    return (
      <GenericErrorLottie
        detail={translate(`emptyStateMessages.noTournamentsAvailable`)}
        // lottieSource={NoItemsLottie}
        isLottie={false}
        isImage={false}
      />
    )
  }

  const handleRefresh = () => {
    onRefresh()
    srcollRef.current = false
  }

  return (
    <View style={styles.Container}>
      {isPlaceholderVisible ? (
        <LoadProgress visible={true} />
      ) : (
        <SectionList
          ref={sectionlistRef}
          sections={data}
          bounces={true}
          overScrollMode={'always'}
          renderItem={_renderListItem}
          maxToRenderPerBatch={10}
          keyExtractor={item => item.id}
          refreshing={isRefreshing}
          onRefresh={handleRefresh}
          onScroll={onScroll}
          ListEmptyComponent={_renderEmptyListComponent}
          stickySectionHeadersEnabled={false}
          renderSectionHeader={({ section: { title } }) => renderSectionTitle(title)}
        />
      )}
    </View>
  )
}

export const TourneyList = memo(TourneyListComponent)
