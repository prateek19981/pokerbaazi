import { styles } from './psl-more-info-item.styles'
import { CustomPressable, CustomText, CustomView, Icon } from '@components'
import { colors } from '@theme'
import { RootNavigation } from '@utils'
import { FC } from 'react'
import { ViewStyle } from 'react-native'

interface IPSLMoreInfo {
  containerStyle?: ViewStyle
}

export const PSLMoreInfo: FC<IPSLMoreInfo> = ({ containerStyle }) => {
  const onFaqPress = (): void => {
    RootNavigation.navigate('PSLFaqs')
  }

  const onTnCPress = (): void => {
    RootNavigation.navigate('PSLTerms')
  }

  return (
    <CustomView style={[styles.Container, containerStyle]}>
      <CustomText style={styles.Title}>More Information</CustomText>
      <CustomPressable style={styles.BlockItem} onPress={onFaqPress}>
        <CustomView style={styles.BlockItemImageView}>
          <Icon name="header-question" color={colors.palette.blue04} size={24} />
        </CustomView>
        <CustomText style={styles.BlockItemText}>{'Frequently Asked Questions'}</CustomText>
        <Icon name="ios-arrow-forward" color={colors.palette.blue04} size={12} />
      </CustomPressable>
      <CustomPressable style={styles.BlockItem} onPress={onTnCPress}>
        <CustomView style={styles.BlockItemImageView}>
          <Icon name="paper-copy" color={colors.palette.blue04} size={24} />
        </CustomView>
        <CustomText style={styles.BlockItemText}>{'Terms & Conditions'}</CustomText>
        <Icon name="ios-arrow-forward" color={colors.palette.blue04} size={12} />
      </CustomPressable>
    </CustomView>
  )
}
