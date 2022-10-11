import React, { useRef } from 'react'
import { ScrollView, Text, View } from 'react-native'
import { Divider, SwipeModal } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { makeStyles } from './eligibility-criteria-modal.styles'
import { observer } from 'mobx-react-lite'
import { translate } from '@translate'
import { convertNumberToCommasKLC, DATE_FORMAT, getFormattedDate } from '@utils'
import { GameVariants, TOURNEY_TYPE_LABEL } from '@constants'

type EligibilityCriteriaModalProps = {
  targetData: any
}

const Item = ({ title, index }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  return (<Text style={styles.ListItem}>{`${index + 1}. ${title}`}</Text>)
}

const getBlindsText = (item) => {
  const smallBlindText = +item.smallBlind ? convertNumberToCommasKLC(item.smallBlind, true, false, false, false) : ''
  const bigBlindText = +item.bigBlind ? convertNumberToCommasKLC(item.bigBlind, true, false, false, false) : ''
  if (smallBlindText && bigBlindText) {
    return `${smallBlindText}/${bigBlindText}`
  } else {
    return smallBlindText || bigBlindText
  }
}
export const EligibilityCriteriaModal = observer((props: EligibilityCriteriaModalProps) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { showEligibilityModal } = store.PersonalisedTargetStore

  const { targetData = {} } = props
  const { fromDate = '', toDate = '', stakes = [], gameTypes = [], tournamentTypes = [], isAllStakesIncluded = false } = targetData

  const closeModal = useRef(() => {
    store.PersonalisedTargetStore.setShowEligibilityModal(false)
  }).current

  return (
    <SwipeModal
      enableSwipe={true}
      onModalHide={closeModal}
      onBackdropPress={closeModal}
      showHeader={false}
      isVisible={showEligibilityModal}
      inOutAnimation={'slide'}
      slideDirection={'bottom'}
      containerStyle={styles.ContainerStyle}
      animationOffset={-350}
    >
      <Divider style={styles.HeaderNotch} />
      <View style={styles.ModalContainer}>
        <View style={styles.HeaderSection}>
          <Text style={styles.Heading}>{translate('personalisedTarget.eligibilityCriteria')}</Text>
          <Divider style={styles.Divider}/>
        </View>
        <ScrollView style={styles.DataSection}>
          <View style={styles.SectionContainer}>
            <Text style={styles.SectionHeading}>{translate('personalisedTarget.eligibleGameFormat')}</Text>
            {tournamentTypes.map((tourneyType, index) => (
              <Item key={tourneyType.tournamentTypeId} title={TOURNEY_TYPE_LABEL[tourneyType.tournamentTypeId]} index={index}/>
            ))}
          </View>
          <View style={styles.SectionContainer}>
            <Text style={styles.SectionHeading}>{translate('personalisedTarget.eligibleGameTypes')}</Text>
            {gameTypes.map((gameType, index) => (
              <Item key={gameType.miniGamesTypeId} title={GameVariants[gameType.miniGamesTypeId]} index={index}/>
            ))}
          </View>
          <View style={styles.SectionContainer}>
            <Text style={styles.SectionHeading}>{translate('personalisedTarget.eligibleStakes')}</Text>
            <Text style={[styles.ListItem, styles.Capitalize]}>{isAllStakesIncluded ? translate('personalisedTarget.allStakesEligible') : stakes.map(stake => `${getBlindsText(stake)}`).join(', ')}</Text>
          </View>
          <View>
            <Text style={styles.SubHeading}>{translate('personalisedTarget.duration')}</Text>
            <Text style={styles.ListItem}>{`${getFormattedDate(fromDate, DATE_FORMAT.Do_MMM_YYYY)} to ${getFormattedDate(toDate, DATE_FORMAT.Do_MMM_yyyy)}`}</Text>
          </View>
        </ScrollView>
         <View style={styles.EmptyBottom}></View>
      </View>
    </SwipeModal>
  )
})
