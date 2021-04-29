import * as React from 'react'
import { forwardRef, FunctionComponent as Component, memo, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './hand-detail.style'
import { GenericErrorLottie, IconCard } from '@components'
import { colors } from '@theme'
import { HandSummaryProps } from '..'
import { convertNumberToCommasKLC, images } from '@utils'
import { ScrollView } from 'react-native-gesture-handler'
import { useStores } from '@models'
import { translate } from '@translate'

const getActionColorTheme = (action) => {
  switch (action) {
    case 'FOLD': return { backgroundColor: colors.palette.green36, color: colors.palette.black21 }
    case 'BET': return { backgroundColor: colors.palette.blueC9, color: colors.palette.white }
    case 'RAISE': return { backgroundColor: colors.palette.orangeD3, color: colors.palette.white }
    case 'CALL': return { backgroundColor: colors.palette.green4C, color: colors.palette.white }
    case 'CHECK': return { backgroundColor: colors.palette.green4C, color: colors.palette.white }
    case 'ALL IN': return { backgroundColor: colors.palette.redA8, color: colors.palette.white }
    case 'SB': return { backgroundColor: colors.palette.blueC9, color: colors.palette.white }
    case 'BB': return { backgroundColor: colors.palette.blueC9, color: colors.palette.white }
    default: return { backgroundColor: colors.palette.black46, color: colors.palette.white }
  }
}
const noResultsImage = images['image_no_results']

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
  const store = useStores()
  const [handIndex, setHandIndex] = useState(-1)
  let { roundDetails = {}, communityCards = [], playerDetails = [], communityCardsRIT = [], totalPot = 0 } = props.handHistoryRef.current?.[handIndex] || { }

  roundDetails = Object.entries(roundDetails)
  const noRecordAvailable = useRef<Text>(null)
  const summaryRef = useRef<View>(null)
  const updateHandIndex = useRef((index: number) => { setHandIndex(index) }).current

  const renderHandText = (item) => {
    if (item.isFold) {
      return <Text style={[styles.EventText, styles.FoldText]}>FOLD</Text>
    } else if (item.isMuck) {
      return <Text style={[styles.EventText, styles.MuckText]}>MUCK</Text>
    } else {
      return (
        <View style={styles.HandTextView}>
          {item.handRank?.map((hand, index) => (
            <Text key={`${hand.rank}-${index}`} style={[styles.WinTypeText, !hand.isWin && styles.LoseTypeText]}>
              {hand.rank}
              {index !== item.handRank.length - 1 && ', '}
            </Text>
          ))}
        </View>
      )
    }
  }

  const setNoRecordAvailable = (bool: boolean) => {
    noRecordAvailable.current &&
    noRecordAvailable.current.setNativeProps({ display: bool ? 'flex' : 'none' })
    summaryRef.current &&
    summaryRef.current.setNativeProps({ display: !bool ? 'flex' : 'none' })
  }

  useImperativeHandle(ref, () => ({ updateHandIndex, handIndex, setNoRecordAvailable }))

  return (
    <ScrollView style={styles.ScrollView} contentContainerStyle={{ justifyContent: 'center' }} showsVerticalScrollIndicator={false}>
      <View ref={noRecordAvailable} style={styles.Center}>
        <GenericErrorLottie
          detail={translate(`emptyStateMessages.noHandHistoryAvailableText`)}
          lottieSource={noResultsImage}
          isLottie={false}
          isImage={true}
        />
      </View>

      {roundDetails.map(([roundName, roundInfo], index) => {
        if (!roundInfo || roundInfo.length === 0) return null
        return (
          <View key={roundName}>
            <View style={styles.ItemHeader}>
              <Text style={styles.ItemHeaderText} >{RoundNameText[roundName]}</Text>

              <View style={styles.ItemHeaderCardContainer}>
                {communityCards.map((card, index) => {
                  return (
                    FrontCardCount[roundName] > index && <IconCard key={`${card}-${index}`} card={card} style={[styles.cardIcon, [3, 4].includes(index) && styles.LastCardsMargin]}/>
                  )
                })}
              </View>
            </View>
            {roundInfo.map((infoRow, indexRow) => {
              const { backgroundColor, color } = getActionColorTheme(infoRow.userAction)
              const isSelf = infoRow.username === store.AuthDetails.userNickname
              return (
                <View key={`itemRow${indexRow}`} style={styles.ItemInfoRow}>
                  <Text style={styles.EventText}>{infoRow.userPosition}</Text>

                  <View style={styles.InfoRowRightBox}>
                    <View style={styles.PlayerEventInfo} >
                      <Text numberOfLines={1} style={isSelf ? styles.ItemSelfRoundText : styles.ItemText} >{infoRow.username}</Text>

                      <Text style={[styles.EventText, { backgroundColor, color }]}>{playerActionText(infoRow.userAction)}</Text>

                    </View>
                    <Text style={styles.ItemText} >{`${Number(infoRow.amount) === 0 ? '' : convertNumberToCommasKLC(infoRow.amount, false, true, false)}`}</Text>
                  </View>
                </View>
              )
            })}

          </View>
        )
      })}
      <View style={styles.ItemShowdownHeader}>
        <View ref={summaryRef} style={[styles.ItemHeader, { display: 'none' }]}>
          <Text style={styles.ItemHeaderText}>Summary</Text>
        </View>
        {playerDetails.length > 0 && (
          <View style={styles.HeaderContainer}>
            <View style={styles.LeftHeaderBox} >
              <Text numberOfLines={1} style={styles.ItemTextCommunityCards}>Community Cards</Text>

              <View style={styles.CommunityCardContainer}>
                {communityCards.map((card, index) =>
                  <IconCard key={`${card}-${index}`} card={card} style={styles.cardIcon}/>
                )}
              </View>
              <View style={styles.CommunityCardRITContainer}>
                {communityCardsRIT && communityCardsRIT.map((card, index) =>
                  communityCards.find(item => item === card)
                    ? <View style={styles.cardIcon}/>
                    : <IconCard key={`${card}-${index}`} card={card} style={[styles.cardIcon, styles.RITCard]}/>
                )}
              </View>
            </View>
            <View style={styles.RightHeaderBox}>
              <Text style={styles.PotAmountText}>{convertNumberToCommasKLC(totalPot, true, false, true)}</Text>
              <Text style={styles.TotalPotText}>Total Pot</Text>
            </View>
          </View>
        )}
        {playerDetails.map((item, index) => {
          const isSelf = item.username === store.AuthDetails.userNickname
          return (
            <View key={item.username} style={styles.ItemContainer}>
              <View style={styles.ItemLeftBox} >
                <View style={styles.PlayerNameContainer}>
                  <Text style={styles.PositionText}>{item.userPosition}</Text>
                  <Text numberOfLines={1} style={isSelf ? styles.ItemSelfText : styles.ItemText}>{item.username}</Text>
                </View>
                <HoleCards holeCards={item.holeCards}/>
              </View>
              <View style={styles.ItemRightBox}>
                <Text style={[styles.PointText, item.winningAmount < 0 ? styles.RedText : styles.GreenText]}>
                  {`${item.winningAmount > 0 ? '+' : ''}`}{convertNumberToCommasKLC(item.winningAmount, true, false, true)}
                </Text>
                {renderHandText(item)}
              </View>
            </View>
          )
        })}
      </View>
    </ScrollView>
  )
}))

const HoleCards = (props) => {
  const { holeCards } = props
  const cards = []
  for (let i = 0; i < holeCards.length; i++) {
    cards.push(<IconCard key={`key${i}`} card={holeCards[i]} style={[styles.cardIcon, styles.AbsolutePosition, { left: i * 15, }]} />)
  }
  return (
    <View style={styles.HoleCardsContainer} >
      {cards}
    </View>
  )
}
