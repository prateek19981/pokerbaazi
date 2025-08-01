import { StoreRef } from '@models'
import { BottomSheetDialogProps } from '../toaster/component/bottom-sheet/bottom-sheet'
import { CashGamesFeaturesInfoPopup } from './cash-games-features-info-popup'
import { styles } from './cash-games-features-info-popup.styles'

const BottomSheetData: BottomSheetDialogProps = {
  header: '',
  message: '',
  children: <CashGamesFeaturesInfoPopup />,
  enableDynamicSizing: false,
  snapPoints: [540],
  handleIndicatorStyle: styles.BottomSheetHandleIndicatorStyle,
  backgroundStyle: styles.BottomSheetBackgroundStyle,
  animationConfigs: { duration: 300 },
  containerStyle: styles.BottomSheetContainerStyle,
  handleComponent: null
}

export const onPressCashGamesFeaturesInfo = (): void => {
  StoreRef.store?.ToasterStore.showBottomSheetDialog(BottomSheetData)
}
