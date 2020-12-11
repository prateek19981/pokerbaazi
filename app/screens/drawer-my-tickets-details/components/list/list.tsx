import * as React from 'react'
import { useEffect, useMemo, useState } from 'react'
import { FlatList, SectionList, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { styles } from './list.styles'

import { ListItem } from '../list-item/list-item'
import { observer } from 'mobx-react-lite'
import { colors, Icon } from '@theme'

import Data from './assets/data.json'

export interface MainTourneysListProps {
  tourneyList?: any
  getTourneyList?: () => void
  setPullToRefresh?: (boolean) => void
  pullToRefresh?: boolean
}

export const MainTourneysList: React.FunctionComponent<MainTourneysListProps> = observer(props => {
  const [refresh, setRefresh] = useState(false)
  const navigation = useNavigation()
  const { tourneyList = [], getTourneyList, setPullToRefresh, pullToRefresh } = props
  const titles = ['Late reg available', 'Starting in next 2 hours', 'Starting later', 'Started/Finished']
  const [loading, setLoading] = useState(true)

  // const data = useMemo(() => {
  //   const DATA = [
  //     { title: 0, data: [] },
  //     { title: 1, data: [] },
  //     { title: 2, data: [] },
  //     { title: 3, data: [] },
  //   ]
  //   tourneyList.forEach((el, index) => {
  //     if (el.status === 8) {
  //       DATA[0].data.push(el)
  //     }
  //     if (el.status === 1 && Date.now() - el.startTime < 7200) {
  //       const toStart = el.startTime - new Date().getTime()
  //       if (toStart < 7200000) {
  //         DATA[1].data.push(el)
  //       } else {
  //         DATA[2].data.push(el)
  //       }
  //     }
  //     if (el.status === 0) {
  //       DATA[2].data.push(el)
  //     } else if (el.status === 3 || el.status === 5) {
  //       DATA[3].data.push(el)
  //     }
  //   })
  //   DATA[3].data = DATA[3].data.sort((a, b) => a.status - b.status)
  //   if (DATA[0].data.length || DATA[1].data.length || DATA[2].data.length || DATA[3].data.length) {
  //     return DATA
  //   } else {
  //     return []
  //   }
  // }, [tourneyList])

  // const renderSectionTitle = (title) => {
  //   return (
  //     <View style={styles.Content}>
  //       {title === 0 && data[0].data.length ? (
  //         <Icon name={'late-reg-available-icon'} size={20} style={styles.ContentIcon} />
  //       ) : null}
  //       {title === 1 && data[1].data.length ? (
  //         <Icon name={'starting-next-hours-icon'} size={20} style={styles.ContentIcon} color={colors.palette.gray5e} />
  //       ) : null}
  //       {title === 2 && data[2].data.length ? (
  //         <Icon name={'starting-later-icon'} size={20} style={styles.ContentIcon} color={colors.palette.gray52} />
  //       ) : null}
  //       {title === 3 && data[3].data.length ? (
  //         <Icon name={'started-finished-icon'} size={20} style={styles.ContentIcon} color={colors.palette.gray52} />
  //       ) : null}
  //       {data[title].data.length ? <Text style={styles.ContentValue}>{titles[title]}</Text> : null}
  //     </View>
  //   )
  // }

  let pullTimeoutValue
  const onRefresh = () => {
    setRefresh(true)
    pullTimeoutValue = setTimeout(() => {
      setRefresh(false)
    }, 2000)
  }

  useEffect(() => {
    const loadTimeoutValue = setTimeout(() => {
      setLoading(false)
    }, 1000)

    return () => {
      clearTimeout(loadTimeoutValue)
      clearTimeout(pullTimeoutValue)
    }
  }, [])

  // @ts-ignore
  const _renderListItem = ({ item, index }) => {
    return (
      <ListItem
        gameCardTitle={item.name}
        gameCardIcon={item.gameCardIcon}
        featured={item.featured}
        totalValue={item.winAmount}
        totalPlayersCount={item.playerCount}
        minBuyInValue={item.minBuyIn}
        currentDate={item.startTime}
        preset={index}
        onPress={() => {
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
      <View style={styles.EmptyListComponent}>
        <Text>No tables match your filter criteria.</Text>
      </View>
    )
  }

  // const onRefresh = async () => {
  //   try {
  //     setPullToRefresh(true)
  //     await getTourneyList()
  //   } finally {
  //     setTimeout(() => {
  //       setPullToRefresh(false)
  //     }, 1000)
  //   }
  // }

  return (
    <View style={styles.Container}>
      <FlatList
        keyExtractor={(item, index) => item.id}
        data={Data}
        renderItem={_renderListItem}
        refreshing={refresh}
        onRefresh={onRefresh}
      />
    </View>
  )
})
