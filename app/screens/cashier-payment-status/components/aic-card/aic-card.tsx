import { CustomImage, CustomText, CustomTouchable, CustomView, Icon } from '@components'
import { makeStyles } from './aic-card.styles'
import { getImage } from '@assets'
import { colors } from '@theme'
import React from 'react'
import { DATE_FORMAT, getFormattedDate } from '@services'
import { useNavigation } from '@react-navigation/native'

interface AicCardProps {
  validTillDate: string
}
export const AicCard: React.FC<AicCardProps> = (props: AicCardProps) => {
  const styles = makeStyles(colors)
  const navigation = useNavigation()
  const { validTillDate } = props

  return (
    <CustomTouchable style={styles.Container} onPress={() => navigation.navigate('AICDashboard')}>
      <CustomView style={styles.Row}>
        <CustomImage source={getImage('image_aic_logo')} style={styles.Icon} />
        <CustomView>
          <CustomText style={styles.PrimaryText}>{'ALL-IN CLUB Membership'}</CustomText>
          <CustomText style={styles.SecondaryText}>
            {'Valid until'} <CustomText style={styles.BoldText}>{getFormattedDate(validTillDate, DATE_FORMAT.DD_MM_YYYY)}</CustomText>
          </CustomText>
        </CustomView>
      </CustomView>
      <CustomView style={styles.Row}>
        <CustomText style={styles.GoldText}>View</CustomText>
        <Icon name={'table-arrow-up'} size={10} color={colors.palette.gre7A7} style={styles.MoreIcon} />
      </CustomView>
    </CustomTouchable>
  )
}
