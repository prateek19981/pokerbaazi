import React from 'react'

import { getImage } from '@assets'
import { colors } from '@theme'
import { styles } from './info-section.styles'
import { CustomImage, CustomPressable, CustomText, CustomView, Icon } from '@components'
import { translate } from '@translate'

export enum InfoSectionType {
  REFUNDABLE = 'refundable',
  USED = 'used',
  FINISHED = 'finished'
}

interface InfoSectionProps {
  type: InfoSectionType
  isRefundable?: boolean
  onDismiss?: () => void
  showDismiss?: boolean
}

interface InfoContentProp {
  backgroundColor: string
  image: string
  description: string
  isDismissable?: boolean
}

const infoSectionConfigMap: Record<InfoSectionType, InfoContentProp> = {
  [InfoSectionType.USED]: {
    backgroundColor: colors.palette.orangeFDF6,
    image: 'image_ticket_details_warn_icon',
    description: 'All tickets have been used for tournament registration.'
  },
  [InfoSectionType.REFUNDABLE]: {
    backgroundColor: colors.palette.blueEFF6,
    image: 'image_ticket_details_info_icon',
    description: 'This is a refundable ticket that can be used in tournaments with same buy-in.'
  },
  [InfoSectionType.FINISHED]: {
    backgroundColor: colors.palette.orangeFDF6,
    image: 'image_ticket_details_warn_icon',
    description: 'This Tournament has ended. You can use this ticket for other tournaments or request a refund.'
  }
}

export const InfoSection: React.FunctionComponent<InfoSectionProps> = ({ type, onDismiss, isRefundable, showDismiss = false }) => {
  const { backgroundColor, image, description } = infoSectionConfigMap[type]
  const isNonRefundableFinishedTourney = type === InfoSectionType.FINISHED && !isRefundable

  return (
    <CustomView style={[styles.Container, { backgroundColor }]}>
      <CustomView style={styles.InfoSectionWrapper}>
        <CustomImage source={getImage(image)} resizeMode="contain" style={styles.InfoImage} />
        <CustomText style={styles.InfoText}>{isNonRefundableFinishedTourney ? translate('myTickets.finishedNonRefundableTourney') : description}</CustomText>
      </CustomView>
      {showDismiss
        ? (
          <CustomPressable hitSlop={styles.HitSlop} onPress={onDismiss} style={styles.CrossBtn}>
            <Icon name={'header-cross-filled'} size={16} color={colors.palette.grey9D} />
          </CustomPressable>
        )
        : null}
    </CustomView>
  )
}
