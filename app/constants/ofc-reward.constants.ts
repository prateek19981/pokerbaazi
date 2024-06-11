export const COIN_ICON_MAPPING = {
  micro: 'image_ofc_micro',
  low: 'image_ofc_low',
  mid: 'image_ofc_mid',
  high: 'image_ofc_high',
  vip: 'image_ofc_vip',
  nano: 'image_ofc_nano',
}

export const TABS_VISIBLE_IN_SCREEN = 3.7

export const OFC_REWARD_TAB_BAR_HEIGHT = 66

export const TABS_MIN_WIDTH = 104

export const getSlabsValue = (slabList: Array<any>) => {
  return slabList
    .reduce((slabFirstValues, slabItem) => {
      return slabFirstValues + slabItem.slabStart.toString() + ','
    }, '')
    .slice(0, -1)
}
export const addRupeeSymbolToStack = (stack: string) => {
  const rupeeSymbol = '₹'
  const result = stack.replace(/,/g, `, ${rupeeSymbol}`)
  return `${rupeeSymbol}` + result
}
