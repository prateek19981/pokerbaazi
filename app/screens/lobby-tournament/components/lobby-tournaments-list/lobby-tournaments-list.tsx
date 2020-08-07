import * as React from 'react'
import { useEffect, useState, useMemo } from 'react'
import { FlatList, SectionList, Text, View } from "react-native"

import { lobbyTournamentsListStyles as styles } from './lobby-tournaments-list.styles'
import LateReg from './assets/late-reg-available-icon.svg'
import Starting from './assets/starting-next-hours-icon.svg'
import StartingLater from './assets/starting-later-icon.svg'
import StartedFinished from './assets/started-finished-icon.svg'

import { LobbyTournamentsListItem, LobbyTournamentBanner } from '..'

import data from './assets/data.json'
import { observer } from 'mobx-react-lite'

export interface LobbyTournamentsListProps {
  tourneyList?: object[]
  getTourneyList?: () => void
  setPullToRefresh?: (boolean) => void
  pullToRefresh?: boolean
}

export const LobbyTournamentsList: React.FunctionComponent<LobbyTournamentsListProps> = props => {
  const [refresh, setRefresh] = useState(false)
  const { tourneyList = [], getTourneyList, setPullToRefresh, pullToRefresh } = props
  const titles = ["Late reg available", "Starting in next 2 hours", "Starting later", "Started/Finished"]

  const data = useMemo(() => {
    const DATA = [
      {
        title: 0,
        data: []
      },
      {
        title: 1,
        data: []
      },
      {
        title: 2,
        data: []
      },
      {
        title: 3,
        data: []
      }
    ]
    tourneyList.forEach((el, index) => {
      if (el.status === 3 || el.status === 8) {
        DATA[0].data.push(el)
      }
      if (el.status === 1 && (Date.now() - el.startTime < 7200)) {
        DATA[1].data.push(el)
      }
      if (el.status === 0 || el.status === 1 && (Date.now() - el.startTime > 7200)) {
        DATA[2].data.push(el)
      } else {
        DATA[3].data.push(el)
      }
    })
    return DATA
    console.log('tourneyList length', tourneyList)
  }, [tourneyList])

  const renderSectionTitle = (title) => {
    return (
      <View style={styles.Content}>
        {title === 0 && <LateReg style={styles.ContentIcon} />}
        {title === 1 && <Starting style={styles.ContentIcon} />}
        {title === 2 && <StartingLater style={styles.ContentIcon} />}
        {title === 3 && <StartedFinished style={styles.ContentIcon} />}
        <Text style={styles.ContentValue}>{titles[title]}</Text>
      </View>
    )
  }

  // @ts-ignore
  const _renderListItem = ({ item, index }) => {
    if (item.id === 'banners') {
      return null
    } else if (item.header) {
      return (
        <View style={styles.Content}>
          {item.headerIcon === 'LateReg' && <LateReg style={styles.ContentIcon} />}
          {item.headerIcon === 'Registering' && <Starting style={styles.ContentIcon} />}
          {item.headerIcon === 'Announced' && <StartingLater style={styles.ContentIcon} />}
          {item.headerIcon === 'Finished' && <StartedFinished style={styles.ContentIcon} />}
          <Text style={styles.ContentValue}>{item.header}</Text>
        </View>
      )
    } else if (!item.header) {
      return (
        <LobbyTournamentsListItem
          gameCardTitle={item.name}
          gameCardIcon={Math.ceil(index % 2) + 1}
          featured={item.featured}
          totalValue={item.winAmount}
          totalPlayersCount={item.playerCount}
          minBuyInValue={item.buyIn}
          currentDate={item.startTime}
          preset={item.status}
          onViewTapped={() => {
            return true
          }}
          showTicket={true}
        />
      )
    }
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
    <View style={styles.Wrapper}>
      <SectionList
        sections={data}
        bounces={true}
        overScrollMode={'always'}
        renderItem={_renderListItem}
        keyExtractor={(item) => item.id}
        refreshing={pullToRefresh}
        onRefresh={onRefresh}
        ListEmptyComponent={_renderEmptyListComponent}
        ListHeaderComponent={<LobbyTournamentBanner />}
        renderSectionHeader={({ section: { title } }) => renderSectionTitle(title)}
      />
    </View>
  )
}
