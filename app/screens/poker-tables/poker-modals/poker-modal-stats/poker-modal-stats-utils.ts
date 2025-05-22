import { InfoType } from '../../poker-table-main/utils'
import { TABLE_SPECIFICATION_STATUS, TableSpecificationInterface, POKER_TABLE_SPECIFICATIONS_KEY, RIT_TYPE } from './components'
import { State } from './components'

const featureStatusChecker = (tableFeature: TableSpecificationInterface, checkCondition: boolean): void => {
  tableFeature.status = checkCondition ? TABLE_SPECIFICATION_STATUS.ACTIVE : TABLE_SPECIFICATION_STATUS.INACTIVE
}

export const getTableSpecifications = (
  tableSpecificationsData: TableSpecificationInterface[],
  state: State
): TableSpecificationInterface[] => tableSpecificationsData.map((tableFeature: TableSpecificationInterface) => {
  const updatedTableFeature = { ...tableFeature }

  switch (updatedTableFeature.key) {
    case POKER_TABLE_SPECIFICATIONS_KEY.ANTI_BANKING:
      featureStatusChecker(updatedTableFeature, state?.gameAntiBankingTime ?? false)
      if (updatedTableFeature.extraInfo) {
        updatedTableFeature.extraInfo.TIME.value = `${state?.gameAntiBankingTime} MIN`
      }
      break

    case POKER_TABLE_SPECIFICATIONS_KEY.CHIPS_OFFLOAD:
      featureStatusChecker(updatedTableFeature, (state.gameTransferLimit && state.chipsOffloadEnabled) || false)
      if (updatedTableFeature.extraInfo) {
        updatedTableFeature.extraInfo.WINNINGS_TRANSFER_LIMIT.value = `${state.gameTransferLimit} BB`
      }
      break

    case POKER_TABLE_SPECIFICATIONS_KEY.RUN_IT_MULTIPLE_TIMES:
      featureStatusChecker(
        updatedTableFeature,
        !state.isInteractiveRitEnabled
          ? state.gameRitAllowed
          : (!state.ngeGameConfig?.isRunItOnce
            || state.ngeGameConfig?.isRit
            || !!state.ngeGameConfig?.isRit2
          )
          && !state?.ngeGameConfig?.isDoubleBoard
          && !(
            state?.ngeGameConfig.handsInBombpot === 1 &&
            state?.ngeGameConfig.isFixedHandBombpot &&
            state?.ngeGameConfig.bombpotInducesDoubleBoard
          )
      )
      if (updatedTableFeature.extraInfo && state.isInteractiveRitEnabled) {
        updatedTableFeature.extraInfo.TABLE_TYPE.value = state?.ngeGameConfig.isRit2
          ? RIT_TYPE.RIT_PLUS_1
          : state?.ngeGameConfig.isRit
            ? RIT_TYPE.RIT
            : RIT_TYPE.INTERACTIVE
        if (!state?.ngeGameConfig.isRit2 && !state?.ngeGameConfig.isRit) {
          updatedTableFeature.potInfo = {
            MIN_POT: {
              key: 'Minimum Pot',
              value: `${state?.ngeGameConfig?.minPotRit ?? 0}BB`
            }
          }
        }
        if (updatedTableFeature.knowMore) {
          updatedTableFeature.knowMore.key = state?.isInteractiveRitEnabled
            ? state?.ngeGameConfig.isRit2
              ? InfoType.INTERACTIVE_RUN_IT_TWICE
              : state?.ngeGameConfig.isRit
                ? InfoType.RUN_IT_TWICE
                : InfoType.RUN_IT_MULTIPLE_TIMES
            : '' as InfoType
        }
      }
      break

    case POKER_TABLE_SPECIFICATIONS_KEY.EV_CASHOUT:
      featureStatusChecker(updatedTableFeature, state?.isEvCashoutEnabled && state?.ngeGameConfig?.isEvChop || false)
      if (state?.ngeGameConfig?.isEvChop) {
        updatedTableFeature.extraInfo = {
          MIN_POT: {
            key: 'Minimum Pot',
            value: `${state?.ngeGameConfig?.minPotEv ?? 0}BB`
          }
        }
      }
      break

    case POKER_TABLE_SPECIFICATIONS_KEY.SPLASH:
      featureStatusChecker(updatedTableFeature, state?.isSplashThePotEnabled ?? false)
      break

    case POKER_TABLE_SPECIFICATIONS_KEY.STRADDLE:
      featureStatusChecker(updatedTableFeature, state?.gameStraddleAllowed)
      break

    case POKER_TABLE_SPECIFICATIONS_KEY.ANONYMOUS:
      featureStatusChecker(updatedTableFeature, state?.gameAnonymous)
      break

    case POKER_TABLE_SPECIFICATIONS_KEY.BOMB_POT:
      featureStatusChecker(updatedTableFeature, state?.gameIsBombPotEnabled ?? false)
      if (updatedTableFeature.extraInfo) {
        updatedTableFeature.extraInfo.BOMB_POT_FREQUENCY.value = state?.gameIsBombPotHandFixed
          ? `Every ${state?.gameBombPotFixedFrequency === 1 ? 'hand' : `${state?.gameBombPotFixedFrequency} hands`}`
          : 'Random'
        updatedTableFeature.extraInfo.BOMB_POT_ANTE.value =
          state?.gameBombPotMinAnte || state?.gameBombPotMaxAnte
            ? state?.gameBombPotMinAnte !== state?.gameBombPotMaxAnte
              ? `${state?.gameBombPotMinAnte}-${state?.gameBombPotMaxAnte} BB`
              : `${state?.gameBombPotMaxAnte} BB`
            : ''
      }
      break
  }

  return updatedTableFeature
})
