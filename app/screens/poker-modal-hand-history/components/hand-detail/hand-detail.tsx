import * as React from 'react'
import { forwardRef, FunctionComponent as Component, memo, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './hand-detail.style'
import { IconCard } from '@components'
import { colors } from '@theme'
import { HandSummaryProps } from '..'
import { convertNumberToCommasKLC } from '@utils'
import { ScrollView } from 'react-native-gesture-handler'

const getActionColorTheme = (action) => {
  switch (action) {
    case 'FOLD': return { backgroundColor: colors.palette.grey4D }
    case 'BET': return { backgroundColor: colors.palette.blueC9 }
    case 'RAISE': return { backgroundColor: colors.palette.orangeD3 }
    case 'CALL': return { backgroundColor: colors.palette.green4C }
    case 'CHECK': return { backgroundColor: colors.palette.green4C }
    case 'ALL IN': return { backgroundColor: colors.palette.redA8 }
    default: return { backgroundColor: colors.palette.black46 }
  }
}

const RoundNameText = {
  'preFlop': 'Preflop',
  'flop': 'Flop',
  'turn': 'Turn',
  'river': 'River'
}

const FrontCardCount = {
  'preFlop': 0,
  'flop': 3,
  'turn': 4,
  'river': 5
}

const playerActionText = (action) => {
  switch (action) {
    case 'SB': return 'SB'
    case 'BB': return 'BB'
    case 'CALL': return 'Call'
    case 'FOLD': return 'Fold'
    case 'CHECK': return 'Check'
    case 'OTHER': return 'Other'
    case 'RAISE': return 'Raise'
    case 'ALL IN': return 'All in'
    default: return action
  }
}

export interface HandDetailProps {
  handHistoryRef?: any
}

export const HandDetail = memo(forwardRef((props: HandDetailProps, ref) => {
  const [handIndex, setHandIndex] = useState(-1)
  let { roundDetails = {}, communityCards = [] } = props.handHistoryRef.current?.[handIndex] || { }

  roundDetails = Object.entries(roundDetails)
  const noRecordAvailable = useRef(null)
  const updateHandIndex = useRef((index) => { setHandIndex(index) }).current

  const setNoRecordAvailable = (bool) => { noRecordAvailable.current.setNativeProps({ display: bool ? 'flex' : 'none' }) }

  useImperativeHandle(ref, () => ({ updateHandIndex, handIndex, setNoRecordAvailable }))

  return (
    <ScrollView style={styles.ScrollView} contentContainerStyle={{ flex: 1 }}>
      <View style={styles.Container}>
        <View ref={noRecordAvailable} style={[styles.Center, { display: 'none' }]}>
          <Text style={styles.NoHandText}>
            No details available
          </Text>
        </View>
        {roundDetails.map(([roundName, roundInfo], index) => {
          if (!roundInfo || roundInfo.length === 0) return null
          return (
            <View key={roundName} style={styles.ItemContainer}>
              <View style={styles.ItemHeader}>
                <View style={styles.HeaderItemEventContainer}>
                  <Text style={styles.ItemHeaderText} >{RoundNameText[roundName]}</Text>
                </View>
                <View style={styles.ItemHeaderCardContainer}>
                  {communityCards.map((card, index) => {
                    card = FrontCardCount[roundName] > index ? card : 'CB'
                    return <IconCard key={`${card}-${index}`} card={card} style={[styles.cardIcon, [3, 4].includes(index) && styles.LastCardsMargin]}/>
                  })}
                </View>
              </View>
              <View style={styles.ItemInfoContainer}>
                {roundInfo.map((infoRow, indexRow) => {
                  const { backgroundColor } = getActionColorTheme(infoRow.userAction)
                  return (
                    <View key={`itemRow${indexRow}`} style={styles.ItemInfoRow}>
                      <View style={styles.InfoRowLeftBox}>
                        <View style={styles.EventTextContainer}>
                          <Text style={styles.EventText}>{infoRow.userPosition}</Text>
                        </View>
                      </View>
                      <View style={styles.InfoRowRightBox}>
                        <View style={styles.PlayerEventInfo} >
                          <View style={styles.PlayerNameConatiner}>
                            <Text numberOfLines={1} style={styles.ItemText} >{infoRow.username}</Text>
                          </View>
                          <View style={[styles.ActionTextContainer, { backgroundColor }]}>
                            <Text style={styles.EventText}>{playerActionText(infoRow.userAction)}</Text>
                          </View>
                        </View>
                        <Text style={styles.ItemText} >{`${Number(infoRow.amount) === 0 ? '' : convertNumberToCommasKLC(infoRow.amount, false, true, false)}`}</Text>
                      </View>
                    </View>
                  )
                })}
              </View>
            </View>
          )
        })}
      </View>
    </ScrollView>
  )
}))
