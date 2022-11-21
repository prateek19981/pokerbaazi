import React from 'react'
import { ScrollView, View } from 'react-native'

import { CustomText, SwipeModal } from '@components'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { convertNumberToCommasKLC, DATE_FORMAT, getFormattedDate } from '@utils'
import { GameVariants, TOURNEY_TYPE_LABEL } from '@constants'

import { makeStyles } from './personalised-targets-target-details-eligibility-criteria-modal.styles'

type PersonalisedTargetEligibilityCriteriaModalProps = {
  isVisible: boolean
  targetData: any
  onCloseModal: () => void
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

const Item = ({ title, index }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  return <CustomText style={styles.ListItem}>{`${index + 1}. ${title}`}</CustomText>
}

export const PersonalisedTargetEligibilityCriteriaModal = (props: PersonalisedTargetEligibilityCriteriaModalProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { targetData, isVisible, onCloseModal } = props
  const { fromDate = '', toDate = '', stakes, gameTypes, tournamentTypes, isAllStakesIncluded } = targetData || {}

  return (
    <SwipeModal
      tag={'PersonalisedTargetEligibilityCriteriaModal'}
      onModalHide={onCloseModal}
      onBackdropPress={onCloseModal}
      showHeader={false}
      isVisible={isVisible}
      containerStyle={styles.ContainerStyle}
      animationOffset={-350}
    >
      <View style={styles.HeaderNotch} />
      <View style={styles.ModalContainer}>
        <View style={styles.HeaderSection}>
          <CustomText style={styles.Heading}>{translate('personalisedTarget.eligibilityCriteria')}</CustomText>
          <View style={styles.Divider} />
        </View>
        <ScrollView style={styles.DataSection}>
          {tournamentTypes?.length ? (
            <View style={styles.SectionContainer}>
              <CustomText style={styles.SectionHeading}>{translate('personalisedTarget.eligibleGameFormat')}</CustomText>
              {tournamentTypes.map((tourneyType, index) => (
                <Item
                  key={tourneyType.tournamentTypeId}
                  title={TOURNEY_TYPE_LABEL[tourneyType.tournamentTypeId] || tourneyType.tournamentTypeName}
                  index={index}
                />
              ))}
            </View>
          ) : null}

          {gameTypes?.length ? (
            <View style={styles.SectionContainer}>
              <CustomText style={styles.SectionHeading}>{translate('personalisedTarget.eligibleGameTypes')}</CustomText>
              {gameTypes.map((gameType, index) => (
                <Item
                  key={gameType.miniGamesTypeId}
                  title={GameVariants[gameType.miniGamesTypeId] || gameType.miniGamesTypeName}
                  index={index}
                />
              ))}
            </View>
          ) : null}
          {stakes?.length ? (
            <View style={styles.SectionContainer}>
              <CustomText style={styles.SectionHeading}>{translate('personalisedTarget.eligibleStakes')}</CustomText>
              <CustomText style={styles.ListItem}>
                {isAllStakesIncluded
                  ? translate('personalisedTarget.allStakesEligible')
                  : stakes?.map((stake) => `${getBlindsText(stake)}`).join(', ')}
              </CustomText>
            </View>
          ) : null}
          <View>
            <CustomText style={styles.SubHeading}>{translate('personalisedTarget.duration')}</CustomText>
            <CustomText style={styles.ListItem}>
              {`${getFormattedDate(fromDate, DATE_FORMAT.Do_MMM_YYYY)} to ${getFormattedDate(toDate, DATE_FORMAT.Do_MMM_yyyy)}`}
            </CustomText>
          </View>
        </ScrollView>
      </View>
    </SwipeModal>
  )
}
