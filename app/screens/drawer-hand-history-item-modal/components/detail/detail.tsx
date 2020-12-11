import React, { useCallback } from 'react'
import { FlatList, ScrollView, Text, View } from 'react-native'
import { CardView, LoadProgress, OverlapCardHolder } from '@components'
import { styles } from './detail.styles'
import Chip from '../../assets/chip.svg'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { colors } from '@theme'

const actionThemeColor = (action) => {
  switch (action) {
    case 'CALL': return colors.palette.green65
    case 'RAISE': return colors.palette.yellow03
    case 'FOLD': return colors.palette.green95
    case 'ALLIN': return colors.palette.red515
    case 'CHECK': return colors.palette.green65
    default: return colors.palette.grey777
  }
}

interface DetailProps {}

export const Detail = observer((props: DetailProps) => {
  const rootStore = useStores()
  const { handHistoryDetail, isHandHistoryDetailLoading } = rootStore.GamingHistoryStore
  const { flop, preFlop, river, turn } = handHistoryDetail

  return (
    <ScrollView contentContainerStyle={styles.FullFlex}>
      {isHandHistoryDetailLoading ? (
        <LoadProgress visible={true}/>
      ) : (
        <>
          {preFlop.usersAction && <DetailItem type={'PRE FLOP'} {...preFlop} />}
          {flop.usersAction && <DetailItem type={'FLOP'} {...flop} />}
          {turn.usersAction && <DetailItem type={'TURN'} {...turn} />}
          {river.usersAction && <DetailItem type={'RIVER'} {...river} />}
        </>
      )}
    </ScrollView>
  )
})

const DetailItem = (props) => {
  const { type, tableCards, usersAction } = props
  return (
    <CardView style={styles.CardContainer}>
      <View style={styles.ItemHeaderContainer}>
        <Text style={styles.ItemHaederText}>{type}</Text>
        <OverlapCardHolder cards={[tableCards || []]}/>
      </View>
      <View style={styles.ItemBodyContainer}>
        {(usersAction || []).map((item, index) => {
          return <DetailRow key={index} {...item}/>
        })}
      </View>
    </CardView>
  )
}

const DetailRow = (props) => {
  const { action, bet, position, username } = props
  const backgroundColor = actionThemeColor(action)
  return (
    <View style={styles.DetailRowContainer}>
      <View style={styles.ActionTextContainer}>
        <Text style={styles.ActionText}>{position}</Text>
      </View>
      <View style={styles.UsernameContainer}>
        <Text style={styles.UsernameText}>{username}</Text>
      </View>
      <View style={styles.UserActionTextContainer}>
        <Text style={[styles.UserActionText, { backgroundColor }]}>{action}</Text>
      </View>
      <Chip height={12} width={12}/>
      <Text style={styles.ChipText}>{bet}</Text>
    </View>
  )
}
