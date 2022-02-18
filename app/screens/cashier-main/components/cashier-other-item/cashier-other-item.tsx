import React, { useRef } from 'react'
import { Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CardView, CustomImage } from '@components'

import { images } from '@utils'
import { makeStyles } from './cashier-other-item.styles'
import { SectionCardProps } from './cashier-other-item.props'
import { useTheme } from '@theme'

export const CashierOtherItem: React.FunctionComponent<SectionCardProps> = (props) => {
  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors)
  const { navigateTo, icon, title, description, options } = props

  const onPress = useRef(() => options ? navigation.navigate(navigateTo, JSON.parse(options)) : navigation.navigate(navigateTo)).current

  return (
    <CardView isTouchable={true} style={styles.SmallCardView} onPress={navigateTo && onPress}>
      <View style={styles.Row}>
        <View style={styles.CardIconOffsetContainer}>
          <CustomImage source={images[icon]} style={styles.CardIconOffset} />
        </View>
        <View style={styles.ButtonTextContainer}>
          <Text style={styles.OtherGreyStaticText}>{title}</Text>
          <Text style={styles.OtherGreySubText}>{description}</Text>
        </View>
      </View>
      <View style={styles.ArrowContainer}>
        <View style={styles.Arrow} />
      </View>
    </CardView>
  )
}
