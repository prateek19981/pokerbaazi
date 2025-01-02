import {
  BASIC_SETTINGS_OPTIONS, BETTING_SETTINGS_OPTIONS,
  BUY_IN_SETTINGS_OPTIONS,
  tableBasicSettings,
  tableBettingSettings,
  tableBuyInSettings
} from '../../poker-tables'

/* refactored tables settings implementation
 * we should keep v2-v3 for now
 */
export const migrateFromV2toV3: MigrationFunctionType = (data): MigrationDataType => {
  const result: MigrationDataType = {}

  result.VersionStore = {
    storeVersion: 3
  }

  const { settingOptions, buyInPreferences, preFlop, betOptions } = data.PokerTables.pokerTableSettings.currentSettings

  if (data.PokerTables) {
    result.PokerTables = {
      ...data.PokerTables,
      pokerTableSettings: {
        ...data.PokerTables.pokerTableSettings,
        tableBasicSettings: {
          [BASIC_SETTINGS_OPTIONS.SHOW_HAND_STRENGTH]: settingOptions[0].isSelected ?? tableBasicSettings[BASIC_SETTINGS_OPTIONS.SHOW_HAND_STRENGTH],
          [BASIC_SETTINGS_OPTIONS.SHOW_STACK_IN_BB_CASH]: settingOptions[1].values.includes('CashGame') ?? tableBasicSettings[BASIC_SETTINGS_OPTIONS.SHOW_STACK_IN_BB_CASH],
          [BASIC_SETTINGS_OPTIONS.SHOW_STACK_IN_BB_TOURNEY]: settingOptions[1].values.includes('Tourney') ?? tableBasicSettings[BASIC_SETTINGS_OPTIONS.SHOW_STACK_IN_BB_TOURNEY],
          [BASIC_SETTINGS_OPTIONS.AUTO_MUCK]: settingOptions[2].isSelected ?? tableBasicSettings[BASIC_SETTINGS_OPTIONS.AUTO_MUCK],
          [BASIC_SETTINGS_OPTIONS.SOUNDS]: settingOptions[3].isSelected ??  tableBasicSettings[BASIC_SETTINGS_OPTIONS.SOUNDS],
          [BASIC_SETTINGS_OPTIONS.DEALER_VOICE]: settingOptions[4].isSelected ?? tableBasicSettings[BASIC_SETTINGS_OPTIONS.DEALER_VOICE],
          [BASIC_SETTINGS_OPTIONS.VIBRATION]: settingOptions[5].isSelected ??  tableBasicSettings[BASIC_SETTINGS_OPTIONS.VIBRATION],
          [BASIC_SETTINGS_OPTIONS.RUN_IT_MULTIPLE_TIMES]: false,
          [BASIC_SETTINGS_OPTIONS.EV_CHOP]: false,
          [BASIC_SETTINGS_OPTIONS.SORT_BY_SUIT]: false,
          [BASIC_SETTINGS_OPTIONS.SORT_BY_RANK]: false

        },

        tableBuyInSettings: {
          [BUY_IN_SETTINGS_OPTIONS.DEFAULT_BUY_IN]: buyInPreferences.options[0].isSelected ?? tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.DEFAULT_BUY_IN],
          [BUY_IN_SETTINGS_OPTIONS.DEFAULT_BUY_IN_PERCENT]: buyInPreferences.options[0].defaultBuyInPct ?? tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.DEFAULT_BUY_IN_PERCENT],
          [BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP]: buyInPreferences.options[1].isSelected ?? tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP],
          [BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP_PERCENTAGE]: buyInPreferences.options[1].autoTopUpValue ??  tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP_PERCENTAGE],
          [BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP_THRESHOLD_PERCENTAGE]: buyInPreferences.options[1].autoTopUpStakeThreshold ?? tableBuyInSettings[BUY_IN_SETTINGS_OPTIONS.AUTO_TOP_UP_THRESHOLD_PERCENTAGE]
        },

        tableBettingSettings: {
          [BETTING_SETTINGS_OPTIONS.PRE_FLOP_FIRST]: preFlop[0].value ?? tableBettingSettings[BETTING_SETTINGS_OPTIONS.PRE_FLOP_FIRST],
          [BETTING_SETTINGS_OPTIONS.PRE_FLOP_SECOND]: preFlop[1].value ?? tableBettingSettings[BETTING_SETTINGS_OPTIONS.PRE_FLOP_SECOND],
          [BETTING_SETTINGS_OPTIONS.PRE_FLOP_THIRD]: preFlop[2].value ?? tableBettingSettings[BETTING_SETTINGS_OPTIONS.PRE_FLOP_THIRD],

          [BETTING_SETTINGS_OPTIONS.BETTING_FIRST_NUMERATOR]: betOptions[0].value.numerator ?? tableBettingSettings[BETTING_SETTINGS_OPTIONS.BETTING_FIRST_NUMERATOR],
          [BETTING_SETTINGS_OPTIONS.BETTING_FIRST_DENOMINATOR]: betOptions[0].value.denominator ?? tableBettingSettings[BETTING_SETTINGS_OPTIONS.BETTING_FIRST_DENOMINATOR],
          [BETTING_SETTINGS_OPTIONS.BETTING_SECOND_NUMERATOR]: betOptions[1].value.numerator ?? tableBettingSettings[BETTING_SETTINGS_OPTIONS.BETTING_SECOND_NUMERATOR],
          [BETTING_SETTINGS_OPTIONS.BETTING_SECOND_DENOMINATOR]: betOptions[1].value.denominator ?? tableBettingSettings[BETTING_SETTINGS_OPTIONS.BETTING_SECOND_DENOMINATOR],
          [BETTING_SETTINGS_OPTIONS.BETTING_THIRD_NUMERATOR]: betOptions[2].value.numerator ?? tableBettingSettings[BETTING_SETTINGS_OPTIONS.BETTING_THIRD_NUMERATOR],
          [BETTING_SETTINGS_OPTIONS.BETTING_THIRD_DENOMINATOR]: betOptions[2].value.denominator ?? tableBettingSettings[BETTING_SETTINGS_OPTIONS.BETTING_THIRD_DENOMINATOR]
        }
      }
    }
  }

  return result
}
