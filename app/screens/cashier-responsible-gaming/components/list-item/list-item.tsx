import React, { memo } from 'react'
import { useTheme } from '@theme'
import { makeStyles } from './list-item.styles'
import { CustomShadowedView, CustomText } from '@components'
import { View } from 'react-native'
import { ResponsibleGamingInput } from '../responsible-gaming-input'

interface ListItemProps {
  title: any
  fields: any
}
export const ListItem = memo((props: ListItemProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { title = '', fields = [] } = props || {}
  return (
    <CustomShadowedView style={styles.CardWrapper}>
      <CustomText style={styles.CardHeaderText}>{title}</CustomText>
      <View style={styles.CardInner}>
        {fields.map(({ header = '', description = '', value, amount, onChangeText = () => {}, editable, errorText = '' }, index) => {
          return (
            <View key={index} style={[styles.ItemContainer, index !== 0 && styles.FieldBetweenMargin]}>
              <View key={`${index}`} style={styles.CardItemContainer}>
                <View style={styles.FieldTextWrapper}>
                  <CustomText style={styles.TransText}>{header}</CustomText>
                  <CustomText style={styles.DescText}>{description}</CustomText>
                </View>
                <View style={styles.RowCenter}>
                  {amount && !!value && !editable && <CustomText style={styles.InputContainerText}>{'\u20B9'}</CustomText>}
                  <ResponsibleGamingInput amount={amount} value={value} onChangeText={onChangeText} editText={editable} />
                </View>
              </View>
              {!!errorText && editable && (
                <View style={styles.ErrorContainer}>
                  <CustomText numberOfLines={1} style={styles.ErrorText}>
                    {errorText}
                  </CustomText>
                </View>
              )}
            </View>
          )
        })}
      </View>
    </CustomShadowedView>
  )
})
