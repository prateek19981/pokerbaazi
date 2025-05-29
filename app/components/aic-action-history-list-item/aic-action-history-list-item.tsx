import { CustomImage, CustomText, CustomTouchableOpacity, CustomView, ImageStyle } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './aic-action-history-list-item.styles'
import { getImage, ImageType } from '@assets'
import { ViewStyle } from 'react-native'
import { DATE_FORMAT, getFormattedDate } from '@services'
import { ActionHistoryListType } from '@constants'

interface IAICActionHistoryListItem {
  type: ActionHistoryListType
  title: string
  titleSubText?: string
  transactionTimeLeft?: string
  transactionTimeRight?: string
  image?: ImageType
  containerStyle?: ObjectType
  titleSubTextColor: string
  iconStyle?: ImageStyle
  iconContainerStyle?: ViewStyle
  openInfoModal: FunctionType
}

export const AICActionHistoryListItem = React.memo((props: IAICActionHistoryListItem) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { type, title, titleSubText, transactionTimeLeft, transactionTimeRight, image, containerStyle, titleSubTextColor, iconStyle, iconContainerStyle, openInfoModal } = props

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
          <CustomView style={styles.RowCenter}>
            <CustomText style={styles.HeadingText}>{title}</CustomText>
            {type === ActionHistoryListType.PROMO_DEDUCT && <CustomTouchableOpacity onPress={openInfoModal} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <CustomImage style={styles.InfoIcon} source={getImage('rg_info_icon')} tintColor={colors.palette.grey646} />
            </CustomTouchableOpacity>}
          </CustomView>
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
