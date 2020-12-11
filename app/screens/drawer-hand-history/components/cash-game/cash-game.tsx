import React, { FunctionComponent, useCallback, useEffect } from 'react'
import { FlatList, Image, Text, View } from 'react-native'
import { convertNumberToCommasKLC } from '@utils'
import { CardView, LoadProgress, useToaster } from '@components'
import { styles } from './cash-game.styles'
import { colors, Icon } from '@theme'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { GAME_TYPES } from '../../constants'
import { props } from 'ramda'
import UpArrow from '../../assets/up-arrow.svg'
import DownArrow from '../../assets/down-arrow.svg'
import { observer } from 'mobx-react-lite'

const Cash = require('../../assets/cash/cash.png')
const Coin = require('../../assets/coin/coin.png')

const ScreenID = 'HandHistory.CashGame'

interface CashGameHandHistoryProps {}

const arrow = <Icon size={18} name={'ios-arrow-forward'} color={colors.palette.greyA2} />

export const CashGameHandHistory = observer((props: CashGameHandHistoryProps) => {
  const isFocused = useIsFocused()
  const rootStore = useStores()
  const {
    setGameType,
    getTableHistory,
    cashGameTableHistoryList,
    setSelectedInternalRef,
    isTableHistoryLoading
  } = rootStore.GamingHistoryStore

  useToaster(ScreenID, rootStore.GamingHistoryStore)
  useEffect(() => { getTableHistory(ScreenID, GAME_TYPES.CASH) }, [])

  useEffect(() => {
    if (isFocused) {
      setGameType(GAME_TYPES.CASH)
    }
  }, [isFocused])

  const renderItem = useCallback(({ item, index }) => {
    return <CashGameItem {...item} setSelectedInternalRef={setSelectedInternalRef}/>
  }, [])

  return (
    <View style={styles.FullFlex}>
      {isTableHistoryLoading ? (
        <LoadProgress visible={true}/>
      ) : (
        <FlatList
          data={cashGameTableHistoryList}
          renderItem={renderItem}
          keyExtractor={(item, index) => `${index}`}
        />
      )}
    </View>
  )
})

const CashGameItem = (props) => {
  const navigation = useNavigation()
  const { blinds, buyIn, gameType, minigamesTypeId, startGameTime, winLoss, internalRef, setSelectedInternalRef } = props
  const SVG = winLoss > 0 ? UpArrow : DownArrow

  const onItemPress = () => {
    setSelectedInternalRef(internalRef)
    navigation.navigate('DrawerHandHistorySession')
  }

  return (
    <CardView isTouchable={true} style={styles.ItemConatiner} onPress={onItemPress}>
      <View style={styles.ItemHeader}>
        <Text style={styles.HeaderLeftText}>{gameType.toUpperCase()}</Text>
        <View style={styles.TimeContainer}>
          <Icon size={14} name={'watch'} color={colors.palette.greyA2} />
          <Text style={styles.HeaderRightText}>{startGameTime}</Text>
        </View>
      </View>
      <View style={styles.ItemBody}>
        <View style={styles.TextInfoWrapper}>
          <View style={styles.RowCenter}>
            <Image source={Coin}/>
            <Text style={[styles.CardInfoText, styles.IconTextLeftMargin]}>{blinds}</Text>
          </View>
          <Text style={styles.CardInfoDescText}>Blinds</Text>
        </View>
        <View style={styles.TextInfoWrapper}>
          <View style={styles.RowCenter}>
            <Image source={Cash}/>
            <Text style={[styles.CardInfoText, styles.IconTextLeftMargin]}>{convertNumberToCommasKLC(buyIn, true)}</Text>
          </View>
          <Text style={styles.CardInfoDescText}>Total Buy-in</Text>
        </View>
        <View style={styles.TextInfoWrapper}>
          <View style={styles.RowCenter}>
            <Text style={[styles.CardInfoText, styles.IconTextRightMargin]}>{convertNumberToCommasKLC(winLoss, true)}</Text>
            <SVG/>
          </View>
          <Text style={styles.CardInfoDescText}>Profit/Loss</Text>
        </View>
        {arrow}
      </View>
    </CardView>
  )
}
