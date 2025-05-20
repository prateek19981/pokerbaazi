import React from 'react'
import { CustomText, CustomView } from '@components'
import { PSL_QUALIFIER_STATUS } from '../psl-qualifier-widget/helpers'
import { styles } from './psl-status-badge-item.styles'
import { TextStyle, ViewStyle } from 'react-native'

interface IPSLStausBadgeConfig {
  bgColor: ViewStyle
  textColor: TextStyle
  text: string
}

const getBadgeConfig = (status: PSL_QUALIFIER_STATUS): IPSLStausBadgeConfig => {
  switch (status) {
    case PSL_QUALIFIER_STATUS.LIVE:
      return {
        bgColor: styles.LiveBadge,
        textColor: styles.WhiteText,
        text: 'Live'
      }
    case PSL_QUALIFIER_STATUS.PLAYING:
      return  {
        bgColor: styles.PlayingBadge,
        textColor: styles.WhiteText,
        text: 'Playing'
      }
    case PSL_QUALIFIER_STATUS.FINISHED:
      return {
        bgColor: styles.FinishedBadge,
        textColor: styles.GreyText,
        text: 'Finished'
      }
    case PSL_QUALIFIER_STATUS.PLAYED:
      return {
        bgColor: styles.PlayedBadge,
        textColor: styles.SkyBlueText,
        text: 'Played'
      }
    case PSL_QUALIFIER_STATUS.REGISTERED:
      return {
        bgColor: styles.RegisteredBadge,
        textColor: styles.WhiteText,
        text: 'Registered'
      }
    default:
      return {
        bgColor: styles.AnnouncedBadge,
        textColor: styles.BlueText,
        text: 'Announced'
      }
  }
}

interface IPSLQualifierStatusBadge {
  status: PSL_QUALIFIER_STATUS
  blackListStatuses?: PSL_QUALIFIER_STATUS[]
}

export const PSLQualifierStatusBadge = ({ status, blackListStatuses }: IPSLQualifierStatusBadge): React.JSX.Element => {

  if (blackListStatuses?.length && blackListStatuses.includes(status)) return <></>

  const badgeConfig = getBadgeConfig(status)

  return (
    <CustomView style={[styles.BadgeView, badgeConfig.bgColor]}>
      <CustomText style={[styles.BadgeText, badgeConfig.textColor]}>{badgeConfig.text}</CustomText>
    </CustomView>
  )
}
