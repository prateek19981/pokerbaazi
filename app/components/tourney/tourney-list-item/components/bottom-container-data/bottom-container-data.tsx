import React, { memo } from 'react'
import { View } from 'react-native'

import { appendTextForSingular, convertNumberToCommasKLC, getSuperScript, images } from '@utils'
import { TOURNEY_LIST_STATUS } from '@constants'
import { useTheme } from '@theme'

import { CustomFastText, CustomImage } from '../../../../custom-native-components'
import { makeStyles } from '../../tourney-list-item.styles'
import { translate } from '@translate'
import { useStores } from '@models'

interface BottomContainerDataProps {
  firstRankPrize: number | string
  isPrizeTicket: boolean
  prize: number | string | boolean
  isMultiDay: boolean
  completionTime: number | string
  status: number |string
  testID: string
}

const FirstPrizeTicket = ({ prize, isMultiDay }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  if (isMultiDay) return null

  return (
    <>
      {
        prize > 1
          ? <View style={styles.MultipleTicketsContainer}>
            <CustomFastText style={styles.FirstPrizeTicketText}>1</CustomFastText>
            <CustomFastText style={styles.FirstPrizeTicketSuperScriptText}>st</CustomFastText>
            <CustomFastText style={styles.FirstPrizeTicketText}>{` - ${prize}`}</CustomFastText>
            <CustomFastText style={styles.FirstPrizeTicketSuperScriptText}>{getSuperScript(prize)}</CustomFastText>
          </View>
          : <CustomImage style={styles.FirstPrizeIcon} source={images['image_first_position_win']} />
      }
      <CustomImage source={images['image_ticket_icon']} style={styles.FirstPrizeTicketIcon}/>
    </>
  )
}

const FirstPrizeAmount = ({ firstRankPrize }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  if (!firstRankPrize) return null

  return (
    <>
      <CustomImage style={styles.FirstPrizeIcon} source={images['image_first_position_win']} />
      <CustomFastText style={styles.FirstPrizeText}>{`₹${convertNumberToCommasKLC(firstRankPrize, false, true, true)}`}</CustomFastText>
    </>
  )
}

export const FeaturedIcon = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.FeaturedContainer}>
      <View style={styles.RibbonLower} />
      <CustomImage source={images['image_ribbon_upper']} style={styles.RibbonUpper}/>
      <CustomFastText style={styles.FeaturedText}>{translate('tourney.featured')}</CustomFastText>
    </View>
  )
}

const getTimeHelperText = (completionTime, timeHelperTemplate: string, timeHelperTemplateReplaceKey: string) => {
  if (completionTime && timeHelperTemplate && timeHelperTemplateReplaceKey && timeHelperTemplate.includes(timeHelperTemplateReplaceKey)) {
    let timeHelperDuration = appendTextForSingular(completionTime, 'min', 's')
    if (completionTime >= 60) {
      const hrs = Math.round(completionTime / 60)
      timeHelperDuration = appendTextForSingular(hrs, 'hr', 's')
    }

    if (timeHelperDuration) {
      return timeHelperTemplate.replace(timeHelperTemplateReplaceKey, timeHelperDuration)
    }
  }
  return ""
}

const BottomContainerDataComponent = (props: BottomContainerDataProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { timeHelperTemplate = '', timeHelperTemplateReplaceKey = '' } = store.AppStaticConfigStore.tournamentConfig

  const { firstRankPrize, isPrizeTicket, prize, isMultiDay, completionTime, status, testID } = props

  const timeHelperText = [TOURNEY_LIST_STATUS.ANNOUNCED, TOURNEY_LIST_STATUS.REGISTERING].includes(Number(status))
    ? getTimeHelperText(completionTime, timeHelperTemplate, timeHelperTemplateReplaceKey)
    : ''

  return (
    <View style={styles.CardBottomContainer}>
      <View testID={`${testID}-footer-left`} style={styles.CardBottomFirstPrize}>
        {isPrizeTicket
          ? <FirstPrizeTicket prize={prize} isMultiDay={isMultiDay} />
          : <FirstPrizeAmount firstRankPrize={firstRankPrize} />
        }
      </View>
      {timeHelperText ? <CustomFastText testID={`${testID}-footer-right`} style={styles.TournamentEndText}>{`${timeHelperText}`}</CustomFastText> : null}
    </View>
  )
}

export const BottomContainerData = memo(BottomContainerDataComponent)
