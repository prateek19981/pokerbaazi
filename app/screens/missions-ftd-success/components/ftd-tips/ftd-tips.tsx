import React from 'react'
import { CustomView, CustomText, CustomImage } from '@components'
import { makeStyles } from './ftd-tips.styles'
import { useTheme } from '@theme'
import { images } from '@utils'
import { translate } from '@translate'

interface FtdTipsProps {
  tips: Array<TipItem>
}

type TipItem = {
  id: number,
  title: string,
  subText: string,
  icon: string
}

export const FtdTips = (props: FtdTipsProps) => {
  const { tips = [] } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const renderIcons = ({ id, icon }) => {
    return (
      <CustomView key={`ftd-icon-${id}`} style={styles.IconContainer}>
        <CustomImage style={styles.Icon} resizeMode={'contain'} source={images[icon]} />
      </CustomView>
    )
  }

  const renderText = ({ id, title, subText }) => {
    return (
      <CustomView key={`ftd-text-${id}`} style={styles.TextContainer}>
        <CustomText style={styles.Heading}>{translate(title)}</CustomText>
        <CustomText numberOfLines={2} style={styles.SubText}>{translate(subText)}</CustomText>
      </CustomView>
    )
  }

  return (
    <CustomView style={styles.Container}>
     <CustomView style={styles.StepperView}></CustomView>
      <CustomView style={styles.IconView}>
        {
          tips.map((item: TipItem) => renderIcons(item))
        }
      </CustomView>
      <CustomView style={styles.TextView}>
        {
          tips.map((item: TipItem) => renderText(item))
        }
      </CustomView>

    </CustomView>
  )
}
