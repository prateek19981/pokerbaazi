import { CustomImage, CustomText, CustomView, ImageStyle } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './aic-action-history-list-item.styles'
import { getImage, ImageType } from '@assets'
import { ViewStyle } from 'react-native'
import { DATE_FORMAT, getFormattedDate } from '@services'

interface IAICActionHistoryListItem {
  title: string
  titleSubText?: string
  transactionTimeLeft?: string
  transactionTimeRight?: string
  image?: ImageType
  containerStyle?: ObjectType
  titleSubTextColor: string
  iconStyle?: ImageStyle
  iconContainerStyle?: ViewStyle
}

export const AICActionHistoryListItem = React.memo((props: IAICActionHistoryListItem) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { title, titleSubText, transactionTimeLeft, transactionTimeRight, image, containerStyle, titleSubTextColor, iconStyle, iconContainerStyle } = props

  const titleSubTextStyle = { color: titleSubTextColor }

  return (
    <CustomView style={containerStyle}>
      <CustomView style={styles.DetailsContainer}>
        { !!image &&
          <CustomView style={[styles.IconContainer, iconContainerStyle]}>
            <CustomImage source={getImage(image)} style={[styles.CustomIcon, iconStyle]} />
          </CustomView>
        }
        <CustomView style={styles.Heading}>
          <CustomText style={styles.HeadingText}>{title}</CustomText>
          {!!transactionTimeLeft && <CustomText style={styles.TransactionTimeText}>{getFormattedDate(transactionTimeLeft, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A)}</CustomText>}
        </CustomView>
        {!!titleSubText && (
          <CustomView>
            <CustomText style={[styles.AmountText, titleSubTextStyle]}>{titleSubText}</CustomText>
            {!!transactionTimeRight && <CustomText style={styles.TransactionTimeText}>{getFormattedDate(transactionTimeRight, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A)}</CustomText>}
          </CustomView>
        )}
      </CustomView>
    </CustomView>
  )
})
