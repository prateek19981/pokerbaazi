import { getImage } from '@assets'
import { CustomImage, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './kyc-limit-tile.styles'

interface KycLimitTileProps {
  navigateToKyc: FunctionType
}

const KycLimitTile: React.FC<KycLimitTileProps> = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { navigateToKyc } = props

  return (
    <CustomTouchableOpacity onPress={navigateToKyc} style={styles.KycLimitView}>
      <CustomImage style={styles.ShieldIcon} source={getImage('rg_shield_icon')} />
      <CustomView style={styles.KycLimitTitleView}>
        <CustomText style={styles.KycLimitTitle}>Increase Limit Upto ₹10,00,000</CustomText>
        <CustomText style={styles.KycLimitSubtitle}>Complete your KYC to unlock</CustomText>
      </CustomView>
      <Icon name={'ios-arrow-forward'} color={colors.palette.grey646} size={16} />
    </CustomTouchableOpacity>
  )
}
export default KycLimitTile
