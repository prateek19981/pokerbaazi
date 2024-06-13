import React from 'react'
import { View } from 'react-native'

import { CustomImage, CustomText, Tooltip } from '@components'
import { images } from '@utils'
import { colors } from '@theme'
import { translate } from '@translate'

import { styles } from './bonus-ledger-header-styles'
import { getImage } from '@assets'

const customProps = {
  dropDownHeight: 59,
  dropDownWidth: 170,
}

export const LedgerHeader = ({ withColumnHeader }) => {
  const renderPopover = (renderText: string) => {
    return (
      <View>
        <CustomText style={styles.PopoverContent}>{renderText}</CustomText>
      </View>
    )
  }

  return (
    <View style={styles.Container}>
      <View style={styles.TitleContentContainer}>
        <View style={styles.TitleContainer}>
          <CustomImage source={getImage('bonus_ledger_header_icon')} style={styles.HeaderImage} />
          <CustomText style={styles.HeaderTitle}>Bonus Ledger</CustomText>
        </View>
        <Tooltip
          skipAndroidStatusBar={true}
          pointerColor={colors.palette.white}
          containerStyle={styles.DropDownContainer}
          backgroundColor={colors.palette.white}
          overlayColor={colors.palette.transparent}
          popover={renderPopover(translate('cashier.bonusLedgerHeaderTooltipContent'))}
          height={customProps.dropDownHeight}
          width={customProps.dropDownWidth}
          toggleOnPress={true}
        >
          <View style={styles.HeaderImageContainer}>
            <CustomImage style={styles.HeaderTitleImage} source={getImage('image_info')} />
          </View>
        </Tooltip>
      </View>
      <View style={styles.Divider} />
      {withColumnHeader ? (
        <>
          <View style={styles.LedgerHeaderContainer}>
            <View style={styles.HeaderGameTypeContainer}>
              <View style={styles.GameTypeContentContainer}>
                <CustomImage source={getImage('casino_chip')} style={styles.LedgerHeaderImage} resizeMode={'contain'} />
                <CustomText style={styles.LedgerHeaderText}>Game Type</CustomText>
              </View>
            </View>
            <View style={styles.GeneralLedgerHeader}>
              <CustomImage source={getImage('image_bonus_blinds')} style={styles.LedgerHeaderImage} resizeMode={'contain'} />
              <CustomText style={styles.LedgerHeaderText}>Blinds</CustomText>
            </View>
            <View style={styles.GeneralLedgerHeader}>
              <CustomImage source={getImage('image_bonus_money')} style={styles.LedgerHeaderImage} resizeMode={'contain'} />
              <CustomText style={styles.LedgerHeaderText}>Total Buy-in</CustomText>
            </View>
            <View style={styles.GeneralLedgerHeader}>
              <CustomImage source={getImage('image_bonus_released')} style={styles.LedgerHeaderImage} resizeMode={'contain'} />
              <CustomText style={styles.LedgerHeaderText}>Released</CustomText>
            </View>
          </View>
          <View style={styles.Divider} />
        </>
      ) : null}
    </View>
  )
}
