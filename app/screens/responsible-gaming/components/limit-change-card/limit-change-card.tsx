import { getImage } from '@assets'
import { CustomImage, CustomText, CustomView } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './limit-change-card.styles'

export interface ILimitChangeCard {
  title: string
  oldLimit: string
  newLimit: string
  containerStyle?: ObjectType
}
const LimitChangeCard: React.FunctionComponent<ILimitChangeCard> = (props) => {
  const { colors } = useTheme()

  const styles = makeStyles(colors)
  const { title, oldLimit, newLimit, containerStyle } = props
  return (
    <CustomView style={[styles.LimitChange, containerStyle]}>
      <CustomText style={styles.LimitChangeTitle}>{title}</CustomText>
      <CustomView style={styles.LimitChangeRow}>
        <CustomText style={styles.OldLimitText}>{oldLimit}</CustomText>
        <CustomImage style={styles.LimitArrowIcon} source={getImage('limit_change_arrow')} resizeMode={'contain'} />
        <CustomText style={styles.NewLimitText}>{newLimit}</CustomText>
      </CustomView>
      <CustomView style={styles.LimitChangeRow}>
        <CustomText style={styles.LimitChangeSubTitle}>Old</CustomText>
        <CustomText style={styles.LimitChangeSubTitle}>New</CustomText>
      </CustomView>
    </CustomView>
  )
}

export default LimitChangeCard
