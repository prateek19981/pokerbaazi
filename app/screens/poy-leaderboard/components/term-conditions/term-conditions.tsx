import { getImage } from '@assets'
import { CustomImage, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { useTheme } from '@theme'
import { deeplinkNavigate } from '@utils'
import React from 'react'
import { makeStyles } from './term-conditions.styles'

export interface TermConditionsProps {
  title: string
  title2?: string
  sectionRedirection?: ObjectType
  eventFunction: (eventName: string) => void
}

export const TermConditions: React.FC<TermConditionsProps> = ({ title, title2, sectionRedirection, eventFunction }) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const onTermPress = (): void => {
    if (sectionRedirection) {
      eventFunction('terms_and_condition')
      deeplinkNavigate(sectionRedirection)
    }
  }
  return (
    <CustomTouchableOpacity onPress={onTermPress} style={styles.TermsConditionsView}>
      <CustomImage style={styles.TermIconStyle} source={getImage('poy_leaderboard_term_icon')} />
      <CustomView style={styles.TermTitleBox}>
        <CustomText style={[styles.TermTitle, styles.TermTitleBold]}>{title}</CustomText>
        <CustomText style={styles.TermTitle}>{title2}</CustomText>
      </CustomView>
      <CustomView style={styles.InstagramViewActionArrow}>
        <Icon name={'more-arrow'} style={styles.InstagramViewActionArrowImg} size={12} color={colors.palette.grey646} />
      </CustomView>
    </CustomTouchableOpacity>
  )
}
