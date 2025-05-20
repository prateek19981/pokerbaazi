import { CustomImageBackground, CustomText, CustomView } from '@components'
import { useStores } from '@models'
import { styles } from './psl-pre-ticket-issue-widget.styles'
import { getImage } from '@assets'
import moment from 'moment'

export const PSLPreTicketIssueWidget = () => {
  const store = useStores()
  const { ticketIssueDate, widgets } = store?.AppStaticConfigStore?.pslConfig ?? {}
  const { preQualifier } = widgets ?? {}

  const formattedTicketIssueDate = moment(ticketIssueDate).format('Do MMM YYYY')

  return (
    <CustomView style={styles.ItemContainer}>
      <CustomImageBackground style={styles.ImageBackground} source={getImage('psl_widget_bg_image2')}>
        <CustomView style={styles.DateView}>
          <CustomText style={styles.DateText}>{`${preQualifier?.datePrefix} ${formattedTicketIssueDate}`}</CustomText>
        </CustomView>
        <CustomImageBackground style={styles.TimeRingImage} source={getImage('time_container_tag_blue')}>
          <CustomView style={styles.TimeRingStatusView}>
            <CustomText style={styles.TimeRingStatusText}>{preQualifier.countDownTitle}</CustomText>
          </CustomView>
          {/* TODO - Add timer */}
          <CustomText style={styles.TimeText}>2h 32m</CustomText>
        </CustomImageBackground>
        <CustomText style={styles.Title}>{preQualifier.title}</CustomText>
        <CustomText style={styles.Desc}>{preQualifier.description}</CustomText>
      </CustomImageBackground>
    </CustomView>
  )
}
