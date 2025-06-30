import { CustomImageBackground, CustomText, CustomView, PSLTimeLabel } from '@components'
import { styles } from './psl-qualifer-info-item.styles'
import { getPSLTimeContainerValues } from '../../../../helpers'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import moment from 'moment'
import { DATE_FORMAT } from '@services'

interface IPSLQualiferInfoWidgetItem {
  qualifierRegStartDateTime: string
}

const SERVER_DATE_FORMAT = 'YYYY-MM-DD HH:mm:ss'

export const PSLQualiferInfoWidgetItem = observer((props: IPSLQualiferInfoWidgetItem) => {
  const store = useStores()
  const { homeWidgetInFocus, latestOpenQualifier, userTickets, isQualifierStarted, isQualifierEnded } = store.PSLStore ?? {}
  const { qualifierRegStartDateTime } = props

  const timeContainerTag = getPSLTimeContainerValues(latestOpenQualifier?.status)
  const regStartTimeStamp = moment(qualifierRegStartDateTime, SERVER_DATE_FORMAT).valueOf()
  const isPSLRegistrationOpen = latestOpenQualifier && Date.now() > regStartTimeStamp
  const isQualifierActive = isQualifierStarted && !isQualifierEnded
  const totalTickets = userTickets?.total ?? 0
  const completedTickets = userTickets?.completed ?? 0

  const subTitle = latestOpenQualifier ?  `${latestOpenQualifier.status === 'LATE_REG' ? 'started on' : 'begins on'}  ${isQualifierActive ? moment(latestOpenQualifier.startTime).format(DATE_FORMAT.MMM_D_YYYY) : ''}` : ''
  const qualifierInfoTitle = isPSLRegistrationOpen
    ? `${latestOpenQualifier.tourneyName} ${subTitle}`
    : 'Registration begins on'

  const qualifierInfoDate = isPSLRegistrationOpen
    ? moment(latestOpenQualifier.startTime).format(DATE_FORMAT.MMM_D_YYYY)
    : moment(regStartTimeStamp).format(DATE_FORMAT.MMM_D_YYYY)
  const ticketUsageText = `${completedTickets}/${totalTickets} Tickets Used`

  return (
    <CustomView style={styles.CenteredView}>
      <CustomView style={styles.TimeRingViewMaskedView} />
      <CustomImageBackground source={timeContainerTag.imageSource} style={styles.TimeRingImage}>
        <CustomView style={[styles.TimeRingStatusView, { backgroundColor: timeContainerTag.color }]}>
          <CustomText style={styles.TimeRingStatusText}>{timeContainerTag.text}</CustomText>
        </CustomView>
        <PSLTimeLabel
          color={timeContainerTag.color}
          status={isPSLRegistrationOpen ? latestOpenQualifier.status : 'ANNOUNCED'}
          lateRegEndsTimeStamp={isPSLRegistrationOpen ? latestOpenQualifier.lateRegEndTime : 0}
          startTimeStamp={isPSLRegistrationOpen ? latestOpenQualifier?.startTime : regStartTimeStamp}
          inFocus={homeWidgetInFocus}
        />
      </CustomImageBackground>
      <CustomText style={styles.TitleText}>{qualifierInfoTitle}</CustomText>
      {!isQualifierActive ? (
        <CustomText style={styles.SubTitleText}>{qualifierInfoDate}</CustomText>
      ) : (
        <CustomView style={styles.TicketBadge}>
          <CustomText style={styles.TicketBadgeText}>{ticketUsageText}</CustomText>
        </CustomView>
      )}
    </CustomView>
  )
})
