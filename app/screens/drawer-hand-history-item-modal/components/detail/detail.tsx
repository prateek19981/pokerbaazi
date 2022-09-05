import React from 'react'
import { ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { CardView, CustomText, CustomTouchableOpacity, LoadProgress, OverlapCardHolder } from '@components'
import { convertNumberToCommasKLC, Device } from '@utils'
import { useStores } from '@models'
import { colors, useTheme } from '@theme'

import Chip from '../../assets/chip.svg'

import { makeStyles } from './detail.styles'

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

const DetailRow = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { action, bet, position, username, userId } = props
  const backgroundColor = actionThemeColor(action)

  const store = useStores()
  const { handsHistory: { blinds } } = store.GamingHistoryStore
  const [_, bigBlind] = (blinds || '').toString().split("/")

  const navigation = useNavigation()

  const handlePress = () => {
    if (Device.isFull) {
      navigation.navigate('DrawerMyCareer', {
        userId,
        userName: username,
      })
    } else store.AppBannersStore.showBanner(true)
  }

  return (
    <View style={styles.DetailRowContainer}>
      <View style={styles.ActionTextContainer}>
        <CustomText style={styles.ActionText}>{position}</CustomText>
      </View>
      <CustomTouchableOpacity disabled={!(userId && username)} onPress={handlePress} style={styles.UsernameContainer}>
        <CustomText style={styles.UsernameText}>{username}</CustomText>
      </CustomTouchableOpacity>
      <View style={styles.UserActionTextContainer}>
        <CustomText style={[styles.UserActionText, { backgroundColor }]}>{action}</CustomText>
      </View>
      <Chip height={12} width={12}/>
      <CustomText style={styles.ChipText}>{convertNumberToCommasKLC(bet, true)} ({store.PokerTables.getFormattedBalance(bet, bigBlind, false, true)})</CustomText>
    </View>
  )
}

const DetailItem = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { type, tableCards, usersAction } = props
  return (
    <CardView style={styles.CardContainer}>
      <View style={styles.ItemHeaderContainer}>
        <CustomText style={styles.ItemHeaderText}>{type}</CustomText>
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

export const Detail = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const rootStore = useStores()
  const { handHistoryDetail, isHandHistoryDetailLoading } = rootStore.GamingHistoryStore
  const { flop, preFlop, river, turn } = handHistoryDetail

  return (
    <ScrollView style={styles.FullFlex}>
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
