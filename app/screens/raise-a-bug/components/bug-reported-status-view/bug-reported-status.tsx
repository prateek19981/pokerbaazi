import React from 'react'
import { DATE_FORMAT, formatDate, images } from '@utils'
import { CustomImage, CustomPressable, CustomFastText, CustomView } from '@components'
import { styles } from './bug-reported-status.styles'
import { translate } from '@translate'
import { TextStyle, ViewStyle } from 'react-native'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { STATUS_ICON_DIMENSION } from '@constants'

interface BugReportedStatusViewProps {
  isReported: boolean
  isRedirectedFromGameTable: boolean
  actionButtonStyle: ViewStyle
  actionButtonTextStyle: TextStyle
  onActionButtonPress: () => void
}

export const BugReportedStatusView: React.FC<BugReportedStatusViewProps> = observer((props) => {
  const store = useStores()
  const { isReported, isRedirectedFromGameTable, actionButtonStyle, actionButtonTextStyle, onActionButtonPress } = props
  const submissionTimestamp = store?.RaiseABugStore?.lastBugRaisedTimestamp || new Date ()
  const limitExhaustedFlag = store?.RaiseABugStore?.limitExhaustedFlag || false

  const submissionDate = formatDate(submissionTimestamp, DATE_FORMAT.DD_MMM_YYY_HH_MM_A)
  const sourceImage = images[limitExhaustedFlag ? 'image_warning_icon' : isReported ? 'image_success_icon' : `image_failed_icon`]
  const statusHeading = translate(limitExhaustedFlag ? `raiseABug.maxLimit` : isReported ? `raiseABug.success` : `raiseABug.failure`)
  const statusDescription = translate(limitExhaustedFlag ? `raiseABug.maxLimitReached` : isReported ? `raiseABug.successInfo` : `raiseABug.failedInfo`)
  const buttonText = translate(isRedirectedFromGameTable ? `raiseABug.backToTable` : `raiseABug.backToHandHistory`)
  const imageDimensions = limitExhaustedFlag
    ? STATUS_ICON_DIMENSION.EXHAUSTED
    : isReported
      ? STATUS_ICON_DIMENSION.SUCCESS
      : STATUS_ICON_DIMENSION.FAILED

  return (
    <>
      <CustomView style={styles.SuccessViewContainer}>
        <CustomImage source={sourceImage} height={imageDimensions} width={imageDimensions} />
        <CustomView style={isReported ? styles.SuccessContainer : styles.FailureContainer}>
          <CustomFastText style={styles.SuccessText}>{statusHeading}</CustomFastText>
          {isReported && <CustomFastText style={styles.SubmissionDate}>{`${submissionDate}`}</CustomFastText>}
        </CustomView>
        <CustomFastText style={styles.SuccessInfo}>{statusDescription}</CustomFastText>
        <CustomPressable onPress={onActionButtonPress} style={[actionButtonStyle, styles.TableButton]}>
          <CustomFastText style={actionButtonTextStyle}>{buttonText}</CustomFastText>
        </CustomPressable>
      </CustomView>
    </>
  )
})
