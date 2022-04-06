import { Text, View } from 'react-native'
import { makeStyles } from './add-new-button.styles'
import AddCardIcon from '../../assets/add-card.svg'
import { CustomImage, CustomTouchableOpacity } from '@components'
import { images } from '@utils'
import React from 'react'
import { Icon, useTheme } from '@theme'

interface AddNewButtonProps {
  onPress: () => void
  title: string
  subTitle: string
  iconList: any
}

export const AddNewButton: React.FunctionComponent<AddNewButtonProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { onPress = () => {}, title = '', subTitle = '', iconList = [] } = props
  return (
    <CustomTouchableOpacity onPress={onPress} style={styles.AddNewCardContainer}>
      <View style={styles.AddNewCardWrapper}>
        <View style={styles.AddCardIconContainer}>
          <AddCardIcon fill={isDark ? colors.palette.white : colors.palette.blue04} height={12} width={12} />
        </View>
        <View style={styles.Flex}>
          <Text style={styles.AddNewCardTittleText}>{title}</Text>
          <Text style={styles.AddNewCardDescriptionText}>{subTitle}</Text>
          <View style={styles.AddCardMethodContainer}>
            {iconList.map((icon, index) => {
              return (
                <View key={index} style={styles.CardSvgContainer}>
                  <CustomImage source={images[icon.name]} style={[styles.AddCardType, { ...icon }]} />
                </View>
              )
            })}
          </View>
        </View>
      </View>
      <Icon size={24} name={'ios-arrow-forward'} color={colors.palette.greyA2} />
    </CustomTouchableOpacity>
  )
}
