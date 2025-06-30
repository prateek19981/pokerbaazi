import { getImage } from '@assets'
import { CustomImageBackground, CustomPressable, CustomText, CustomView, PSLQualifierStatusBadge } from '@components'
import { IPSLUserTickets, PSL_WIDGET_STATE, useStores } from '@models'
import { isPlainObject, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import moment from 'moment'
import React, { useCallback, JSX } from 'react'
import { PSLAuctionRankItem } from './atoms/psl-auction-rank/psl-auction-rank-item'
import { PSLQualiferInfoWidgetItem } from './atoms/psl-qualifier-info/psl-qualifer-info-item'
import { PSLTicketStatusWidget } from './atoms/psl-ticket-status/psl-ticket-status-item'
import {
  onPSLButtonAction,
  PSL_QUALIFIER_STATUS,
  PSL_WIDGET_BUTTON_STATE,
  PSLWidgetButtonActionType,
  PSLWidgetButtonStateType
} from '../../helpers'
import { styles } from './psl-qualifier-widget.styles'

interface IPSLQualifierWidgetProps {
  isPSLHome?: boolean
}

const SERVER_DATE_FORMAT = 'YYYY-MM-DD HH:mm:ss'
const UI_DATE_FORMAT = 'MMM D'

const formatDate = (date: string): string => moment(date, SERVER_DATE_FORMAT).format(UI_DATE_FORMAT)

const isValidCount = (x: number): boolean => typeof x === 'number' && x >= 0 && !Number.isNaN(x)

const hasValidTicketCount = (userTickets: IPSLUserTickets): boolean => {
  if (!userTickets?.completed) return false
  return [userTickets.registered, userTickets.completed, userTickets.unused, userTickets.total].every(isValidCount)
}

export const PSLQualifierWidget = ({ isPSLHome = true }: IPSLQualifierWidgetProps): JSX.Element => {
  const store = useStores()
  const { widgetButtonConfig, qualifierStartDateTime, qualifierRegStartDateTime, qualifierEndDateTime, pslTitle } = store.AppStaticConfigStore.pslConfig ?? {}
  const { isQualifierStarted, isQualifierEnded, userTickets, totalParticipation, widgetState, userRank } =
    store.PSLStore ?? {}

  const qualifiersActive = isQualifierStarted && !isQualifierEnded
  const leaderboardAvailable = !!totalParticipation

  const getPSLButtonConfig = useCallback(
    (isPSLHome: boolean, qualifierOpen: boolean, leaderboardAvailable: boolean) => {
      if (!isPlainObject(widgetButtonConfig)) return []
      const netStatus: PSLWidgetButtonStateType = `${isPSLHome ? '1' : '0'}${qualifierOpen ? '1' : '0'}${leaderboardAvailable ? '1' : '0'}`

      switch (netStatus) {
        case PSL_WIDGET_BUTTON_STATE.PrimaryPreQualifier:
          return [widgetButtonConfig.pslHome]

        case PSL_WIDGET_BUTTON_STATE.PrimaryPostQualifier:
          return [widgetButtonConfig.pslHome]

        case PSL_WIDGET_BUTTON_STATE.PrimaryQualifiergBegin:
          return [widgetButtonConfig.pslHomeSecondary, widgetButtonConfig.viewQualifier]

        case PSL_WIDGET_BUTTON_STATE.PrimaryQualifiersRunning:
          return [widgetButtonConfig.pslHomeSecondary, widgetButtonConfig.viewQualifier]

        case PSL_WIDGET_BUTTON_STATE.SecondaryPreQualifier:
          return [widgetButtonConfig.viewQualifier]

        case PSL_WIDGET_BUTTON_STATE.SecondaryPostQualifier:
          return [widgetButtonConfig.checkLeaderboard]

        case PSL_WIDGET_BUTTON_STATE.SecondaryQualifiergBegin:
          return [widgetButtonConfig.viewQualifier]

        case PSL_WIDGET_BUTTON_STATE.SecondaryQualifiersRunning:
          return [widgetButtonConfig.viewQualifier]

        default:
          return [widgetButtonConfig.viewQualifier]
      }
    },
    [widgetButtonConfig]
  )

  const onAction = (action: PSLWidgetButtonActionType): void => {
    trackEventCleverTap(TRACK_EVENTS.PSL_CLAIM, store.AuthStore, {
      button_name: `primary_${action}_click`
    })
    onPSLButtonAction(action)
  }

  const renderButtons = (item: (typeof buttons)[0], index: number): React.JSX.Element => (
    <CustomPressable
      key={index.toString()}
      style={[styles.Button, item.isPrimary ? styles.PrimaryButton : styles.SecondaryButton]}
      onPress={() => onAction(item.action as PSLWidgetButtonActionType)}
    >
      <CustomText style={[styles.ButtonText, item.isPrimary ? styles.PrimaryButtonText : styles.SecondaryButtonText]}>
        {item.text}
      </CustomText>
    </CustomPressable>
  )

  const pslStatus = !isQualifierStarted ? PSL_QUALIFIER_STATUS.ANNOUNCED :  PSL_QUALIFIER_STATUS.LIVE
  const buttons = getPSLButtonConfig(isPSLHome, qualifiersActive, leaderboardAvailable)

  const renderWigetAtom = (): React.JSX.Element => {
    if (widgetState === PSL_WIDGET_STATE.POST_QUALIFIER) {
      return <PSLAuctionRankItem />
    }
    if (hasValidTicketCount(userTickets)) {
      return (
        <PSLTicketStatusWidget
          completedTickets={userTickets?.completed}
          registeredTickets={userTickets?.registered}
          unusedTicket={userTickets?.unused}
          qualifierEndDateTime={qualifierEndDateTime}
          userRank={userRank}
        />
      )
    }
    return (
      <PSLQualiferInfoWidgetItem
        qualifierRegStartDateTime={qualifierRegStartDateTime}
      />
    )
  }

  const qualifierDuration = `Qualifier: ${formatDate(qualifierStartDateTime)} -  ${formatDate(qualifierEndDateTime)}`

  return (
    <CustomView style={styles.ItemContainer}>
      <CustomImageBackground style={styles.HeaderView} source={getImage('psl_widget_bg_image1')}>
        <CustomView style={styles.HeaderSpacedRow}>
          <CustomText style={styles.HeaderText}>{isQualifierEnded ? pslTitle : qualifierDuration}</CustomText>
          <PSLQualifierStatusBadge status={pslStatus} />
        </CustomView>
      </CustomImageBackground>
      <CustomView style={styles.ItemSubContainer}>
        {renderWigetAtom()}
        <CustomView style={styles.ButtonRow}>{buttons.map(renderButtons)}</CustomView>
      </CustomView>
    </CustomView>
  )
}
