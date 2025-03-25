import React from 'react'
import { ViewStyle } from 'react-native'
import { CustomLinearGradient } from '../custom-linear-gradient'
import { CustomFastText, CustomView } from '../custom-native-components'
import { makeStyles } from './state-restrict-nudge.styles'

interface Props {
  title?: string
  subTitle?: string
  isDark?: boolean
  isRestricted?: boolean
  style?: ViewStyle
}

export const StateRestrictNudge: React.FC<Props> = (props) => {
  const { title, subTitle, isDark, style, isRestricted } = props
  const styles = makeStyles(isDark, isRestricted)

  return (
    <CustomView style={[styles.Container, style]}>
      <CustomLinearGradient useAngle angle={90} colors={styles.ContainerGradient} style={styles.InfoContainer}>
        <CustomLinearGradient  useAngle angle={90} colors={styles.SubContainerGradient} style={styles.InfoSubContainer}>
          <CustomFastText style={styles.Exclaimation}>!</CustomFastText>
        </CustomLinearGradient>
      </CustomLinearGradient>

      <CustomView style={styles.TitleContainer}>
        {title ? <CustomFastText style={styles.Title}>{title}</CustomFastText> : null}
        {subTitle ? <CustomFastText style={styles.SubTitle}>{subTitle}</CustomFastText> : null}
      </CustomView>
    </CustomView>
  )
}
