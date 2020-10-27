import * as React from 'react'
import { forwardRef, FunctionComponent as Component, memo, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './hand-detail.style'
import { IconCard } from '@components'
import { colors } from '@theme'
import { HandSummaryProps } from '..'
import { convertNumberToCommasKLC } from '@utils'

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
  'FLOP': 'Flop',
  'PRE FLOP': 'Preflop',
  'RIVER': 'River',
  'TURN': 'Turn'
}

const FrontCardCount = {
  'PRE FLOP': 0,
  'FLOP': 3,
  'TURN': 4,
  'RIVER': 5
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
  handStrengthDetailsRef?: any
}

export const HandDetail = memo(forwardRef((props: HandDetailProps, ref) => {
  const [handID, setHandID] = useState('')
  let { roundDetails = {}, communityCards = [] } = props.handStrengthDetailsRef.current?.[handID] || {}
  roundDetails = Object.entries(roundDetails)
  const noRecordAvailable = useRef(null)
  const updateHandID = useRef((id) => {
    setHandID(id)
  }).current

  const setNoRecordAvailable = (bool) => {
    noRecordAvailable.current.setNativeProps({ display: bool ? 'flex' : 'none' })
  }


  useImperativeHandle(ref, () => ({
    updateHandID,
    currentHandID: handID,
    setNoRecordAvailable
  }))

  return (
    <ScrollView style={styles.ScrollView} contentContainerStyle={styles.ScrollContentContainer}>
      <View style={styles.Container}>
        <View ref={noRecordAvailable} style={[styles.Center, { display: 'none' }]}>
          <Text style={styles.NoHandText}>
            No Hand Detail Available.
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
                  const { backgroundColor } = getActionColorTheme(infoRow.ACTION)
                  return (
                    <View key={`itemRow${indexRow}`} style={styles.ItemInfoRow}>
                      <View style={styles.InfoRowLeftBox}>
                        <View style={styles.EventTextContainer}>
                          <Text style={styles.EventText}>{infoRow.POSITION}</Text>
                        </View>
                      </View>
                      <View style={styles.InfoRowRightBox}>
                        <View style={styles.PlayerEventInfo} >
                          <View style={styles.PlayerNameConatiner}>
                            <Text numberOfLines={1} style={styles.ItemText} >{infoRow.USERNAME}</Text>
                          </View>
                          <View style={[styles.ActionTextContainer, { backgroundColor }]}>
                            <Text style={styles.EventText}>{playerActionText(infoRow.ACTION)}</Text>
                          </View>
                        </View>
                        <Text style={styles.ItemText} >{+infoRow.AMOUNT}</Text>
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
