import { Text, TouchableOpacity, View } from 'react-native'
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

export const LedgerHeader = () => {

  const renderPopover = (renderText: string) => {
    return(
      <View>
        <Text style={styles.PopoverContent}>{renderText}</Text>
      </View>
    )
  }

  return (
    <View style={styles.Container}>
      <View style={styles.TitleContentContainer}>
        <View style={styles.TitleContainer}>
          <CustomImage source={images['bonus-ledger-header-icon']}
            style={styles.HeaderImage}
          />
          <Text
            style={styles.HeaderTitle}
          >
            Bonus Ledger
          </Text>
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
          <CustomImage style={styles.HeaderTitleImage} source={images['image_info']} />
        </Tooltip>
      </View>
      <View style={styles.Divider} />
      <View style={styles.LedgerHeaderContainer}>
        <View style={styles.HeaderGameTypeContainer}>
          <View style={styles.GameTypeContentContainer}>
            <CustomImage
              source={images['casino-chip']}
              style={styles.LedgerHeaderImage}
            />
            <Text
              style={styles.LedgerHeaderText}
            >
              Game Type
            </Text>
          </View>
        </View>
        <View style={styles.GeneralLedgerHeader}>
          <CustomImage
            source={images['blinds']}
            style={styles.LedgerHeaderImage}
          />
          <Text
            style={styles.LedgerHeaderText}
          >
            Blinds
          </Text>
        </View>
        <View style={styles.GeneralLedgerHeader}>
          <CustomImage
            source={images['money']}
            style={styles.LedgerHeaderImage}
          />
          <Text
            style={styles.LedgerHeaderText}
          >
            Total Buy-in
          </Text>
        </View>
        <View style={styles.GeneralLedgerHeader}>
          <CustomImage
            source={images['released']}
            style={styles.LedgerHeaderImage}
          />
          <Text
            style={styles.LedgerHeaderText}
          >
            Released
          </Text>
        </View>
      </View>
      <View style={styles.Divider}/>
    </View>
  )
}
