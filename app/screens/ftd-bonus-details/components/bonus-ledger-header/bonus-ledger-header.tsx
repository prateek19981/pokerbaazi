import { Text, View } from 'react-native'
import { CustomImage, Tooltip } from '@components'
import React from 'react'

import { styles } from './bonus-ledger-header-styles'
import { images } from '@utils'
import { colors } from '@theme'
import { translate } from '@translate'

const customProps = {
  dropDownHeight: 59,
  dropDownWidth: 170,
}

export const LedgerHeader = ({ withColumnHeader }) => {
  const renderPopover = (renderText: string) => {
    return (
      <View>
        <Text style={styles.PopoverContent}>{renderText}</Text>
      </View>
    )
  }

  return (
    <View style={styles.Container}>
      <View style={styles.TitleContentContainer}>
        <View style={styles.TitleContainer}>
          <CustomImage source={images['bonus_ledger_header_icon']} style={styles.HeaderImage} />
          <Text style={styles.HeaderTitle}>Bonus Ledger</Text>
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
            <CustomImage style={styles.HeaderTitleImage} source={images['image_info']} />
          </View>
        </Tooltip>
      </View>
      <View style={styles.Divider} />
      {withColumnHeader ? (
        <>
          <View style={styles.LedgerHeaderContainer}>
            <View style={styles.HeaderGameTypeContainer}>
              <View style={styles.GameTypeContentContainer}>
                <CustomImage source={images['casino_chip']} style={styles.LedgerHeaderImage} resizeMode={'contain'} />
                <Text style={styles.LedgerHeaderText}>Game Type</Text>
              </View>
            </View>
            <View style={styles.GeneralLedgerHeader}>
              <CustomImage source={images['blinds']} style={styles.LedgerHeaderImage} resizeMode={'contain'} />
              <Text style={styles.LedgerHeaderText}>Blinds</Text>
            </View>
            <View style={styles.GeneralLedgerHeader}>
              <CustomImage source={images['money']} style={styles.LedgerHeaderImage} resizeMode={'contain'} />
              <Text style={styles.LedgerHeaderText}>Total Buy-in</Text>
            </View>
            <View style={styles.GeneralLedgerHeader}>
              <CustomImage source={images['released']} style={styles.LedgerHeaderImage} resizeMode={'contain'} />
              <Text style={styles.LedgerHeaderText}>Released</Text>
            </View>
          </View>
          <View style={styles.Divider} />
        </>
      ) : null}
    </View>
  )
}
