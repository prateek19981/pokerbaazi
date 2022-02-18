import { Text, View } from 'react-native'
import { CustomImage } from '@components'
import React from 'react'

import { styles } from './bonus-ledger-header-styles'
import { images } from '@utils'

export const LedgerHeader = () => {

  return (
    <View style={styles.Container}>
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
            source={images['unlocked-bonus']}
            style={styles.LedgerHeaderImage}
          />
          <Text
            style={styles.LedgerHeaderText}
          >
            Unlocked
          </Text>
        </View>
      </View>
      <View style={styles.Divider}/>
    </View>
  )
}
