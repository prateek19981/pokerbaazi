import * as React from 'react'
import { useEffect, useState, useMemo } from 'react'
import { FlatList, SectionList, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { styles } from './list.styles'
import LateReg from './assets/late-reg-available-icon.svg'
import Starting from './assets/starting-next-hours-icon.svg'
import StartingLater from './assets/starting-later-icon.svg'
import StartedFinished from './assets/started-finished-icon.svg'

import { ListItem } from '../list-item/list-item'
import { TinyCarousel } from '../tiny-carousel/tiny-carousel'

import data from './assets/data.json'
import { observer } from 'mobx-react-lite'

export interface MainTourneysListProps {
  tourneyList?: any
  getTourneyList?: () => void
  setPullToRefresh?: (boolean) => void
  pullToRefresh?: boolean
}

export const MainTourneysList: React.FunctionComponent<MainTourneysListProps> = observer((props) => {
  const [refresh, setRefresh] = useState(false)
  const navigation = useNavigation()
  const { tourneyList = [], getTourneyList, setPullToRefresh, pullToRefresh } = props
  const titles = ["Late reg available", "Starting in next 2 hours", "Starting later", "Started/Finished"]

  const data = useMemo(() => {
    const DATA = [
      { title: 0, data: [] },
      { title: 1, data: [] },
      { title: 2, data: [] },
      { title: 3, data: [] }
    ]
    tourneyList.forEach((el, index) => {
      if (el.status === 8) {
        DATA[0].data.push(el)
      }
      if (el.status === 1 && (Date.now() - el.startTime < 7200)) {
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

  const renderSectionTitle = (title) => {
    return (
      <View style={styles.Content}>
        {(title === 0 && data[0].data.length) ? <LateReg style={styles.ContentIcon} /> : null}
        {(title === 1 && data[1].data.length) ? <Starting style={styles.ContentIcon} /> : null}
        {(title === 2 && data[2].data.length) ? <StartingLater style={styles.ContentIcon} /> : null}
        {(title === 3 && data[3].data.length) ? <StartedFinished style={styles.ContentIcon} /> : null}
        {(data[title].data.length)
          ? <Text style={styles.ContentValue}>{titles[title]}</Text> : null}
      </View>
    )
  }

  // @ts-ignore
  const _renderListItem = ({ item, index }) => {
    return (
      <ListItem
        gameCardTitle={item.name}
        gameCardIcon={Math.ceil(index % 2) + 1}
        featured={item.featured}
        totalValue={item.winAmount}
        totalPlayersCount={item.playerCount}
        minBuyInValue={item.buyIn}
        currentDate={item.startTime}
        preset={item.status}
        onPress={() => {
          navigation.navigate('MainTourneyDetails', {
            item: {
              status: item.status,
              tournamentId: item.tournamentId,
              serverId: item.serverId,
              gameType: item.gameType,
              serverURL: item.serverURL,
              name: item.name
            }
          })
        }}
        showTicket={true}
      />
    )
  }
  const _renderEmptyListComponent = () => {
    return (
      <View style={styles.EmptyListComponent}>
        <Text>No tables match your filter criteria.</Text>
      </View>
    )
  }

  const onRefresh = async () => {
    try {
      setPullToRefresh(true)
      await getTourneyList()
    } finally {
      setTimeout(() => {
        setPullToRefresh(false)
      }, 1000)
    }
  }

  return (
    <View style={styles.Container}>
      <SectionList
        sections={data}
        bounces={true}
        overScrollMode={'always'}
        renderItem={_renderListItem}
        keyExtractor={(item) => item.id}
        refreshing={pullToRefresh}
        onRefresh={onRefresh}
        ListEmptyComponent={_renderEmptyListComponent}
        stickySectionHeadersEnabled={false}
        renderSectionHeader={({ section: { title } }) => renderSectionTitle(title)}
      />
    </View>
  )
})
