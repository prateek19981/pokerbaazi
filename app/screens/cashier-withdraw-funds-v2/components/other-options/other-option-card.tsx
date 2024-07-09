import React from 'react'
import { CardView, CustomText, CustomView } from '@components'
import { View } from 'react-native'
import { useTheme } from '@theme'
import { makeStyles } from './other-option-card.style'

export type OtherOptionCardProps = {
  title: string
  description: string
  Icon: any
  onPress: FunctionType
}

export const OtherOptionCard = (props: OtherOptionCardProps) => {
  const { onPress = () => {}, title = '', description = '', Icon } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <CardView isTouchable={true} style={styles.SmallCardView} onPress={onPress}>
      <View style={styles.Wrapper}>
        <View style={styles.CenteredRowWithFlex}>
          <CustomView style={styles.OtherSectionsIconContainer}>
            <Icon fill={isDark ? colors.palette.white : colors.palette.blue67} />
          </CustomView>
          <View style={styles.ButtonTextContainer}>
            <CustomText style={styles.OtherGreyStaticText}>{title}</CustomText>
            <CustomText style={styles.OtherGreySubText}>{description}</CustomText>
          </View>
        </View>
        <View style={styles.ArrowContainer}>
          <View style={styles.Arrow} />
        </View>
      </View>
    </CardView>
  )
}
