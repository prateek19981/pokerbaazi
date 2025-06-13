import React, { FC, useRef } from 'react'
import { CustomImage, CustomPressable, CustomText, CustomView, GradientText } from '@components'
import { styles } from './timeline-item.styles'
import { colors } from '@theme'
import { getImage } from '@assets'
import { Badge } from '../badge/badge'
import { useStores } from '@models'
import { PSLClaimModal } from '@components'
import Animated from 'react-native-reanimated'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

export type TimelineItemType = {
  title: string
  title2?: string
  maskedTitle?: string
  subtitle: string
  date: string
  image: string
  showCta?: boolean
  ctaText?: string
}

interface ITimeLineProps {
  timelineItem: TimelineItemType
  isLast: boolean
  showClaimCta?: boolean
  index: number
  skipIndexs?: number[]
}

const GRADIENT_COLORS = [colors.palette.hotstarLiteBlue, colors.palette.hotstarPink, colors.palette.hotstarBlue, colors.palette.hotstarBlue]

const TimeLineItemComponent: FC<ITimeLineProps> = (props): React.JSX.Element | null => {
  const { timelineItem, isLast, showClaimCta, index, skipIndexs } = props
  const stores = useStores()
  const onClaimTicketSuccess = useRef(() => {
    stores.ToasterStore.removeBottomSheetDialog('PSLClaimTicketModal')
  }).current

  const onClaimTicket = (): void => {
    trackEventCleverTap(TRACK_EVENTS.PSL_CLAIM, stores.AuthStore, {
      button_name: 'claim_tickets_click'
    })
    stores.ToasterStore.showBottomSheetDialog({
      id: 'PSLClaimTicketModal',
      children: <PSLClaimModal onSuccess={onClaimTicketSuccess} />,
      handleComponent: null,
      backgroundStyle: { backgroundColor: 'transparent' },
      snapPoints: [580]
    })
  }

  if (skipIndexs?.length && skipIndexs.includes(index)) {
    return null
  }
  return (
    <>
      <CustomView style={styles.TimeLineItemContainer}>
        <CustomView style={styles.ContentContainer}>
          <CustomView style={styles.ContentWrapper}>
            <CustomView style={styles.TimeLineWrapper}>
              <CustomView style={styles.TimelineDot} />
              <Animated.View style={isLast ? styles.TimelineProgressLineInvisible :  styles.TimelineProgressLine} />
            </CustomView>
            <CustomView style={styles.ContentLeft}>
              <CustomView style={styles.BadgeWrap}>
                <Badge label={timelineItem?.date} badgeColor={colors.palette.white}/>
              </CustomView>
              <CustomText style={styles.Title}>{timelineItem?.title}</CustomText>
              {timelineItem?.title2 ? <CustomText style={styles.Title2}>{timelineItem?.title2}</CustomText> : null}
              {timelineItem?.maskedTitle
                ? (
                  <GradientText gradientColors={GRADIENT_COLORS} useAngle={true} angle={60} style={styles.TitleGradient}>
                    {timelineItem?.maskedTitle}
                  </GradientText>
                )
                : null}
              <CustomText style={styles.SubTitle}>{timelineItem?.subtitle}</CustomText>
              {timelineItem?.showCta && showClaimCta
                ? (
                  <CustomPressable style={styles.CtaButton} onPress={onClaimTicket}>
                    <CustomText style={styles.CtaText}>{timelineItem?.ctaText}</CustomText>
                  </CustomPressable>
                )
                : null}
            </CustomView>
          </CustomView>
        </CustomView>
        <CustomView style={styles.ContentRight}>
          <CustomImage style={styles.TimeLineImage} source={getImage(timelineItem?.image)} />
        </CustomView>
      </CustomView>
      <CustomView style={[styles.Separator, !isLast ? styles.SeparatorMargin : null]}/>
    </>
  )
}

export const TimeLineItem = React.memo(TimeLineItemComponent)
