import React, { forwardRef } from "react"

export const enum TABS_TYPE {
  DEFAULT = 'DEFAULT',
  MATERIAL = 'MATERIAL',
  ANIMATED = 'ANIMATED',
  REANIMATED = 'REANIMATED',
  ANIMATED_REF = 'ANIMATED_REF',
  REANIMATED_GESTURE = 'REANIMATED_GESTURE',
}
export const CustomTabView = forwardRef((props:any, ref) => {

  const { tabsType } = props

  let RealCustomTabView

  if (tabsType === TABS_TYPE.DEFAULT) {
    RealCustomTabView = require('./custom-tab-view.default').CustomTabView

  } else if (tabsType === TABS_TYPE.MATERIAL) {
    RealCustomTabView = require('./custom-tab-view.material').CustomTabView

  } else if (tabsType === TABS_TYPE.ANIMATED) {
    RealCustomTabView = require('./custom-tab-view.animated').CustomTabView

  } else if (tabsType === TABS_TYPE.ANIMATED_REF) {
    RealCustomTabView = require('./custom-tab-view.animated.ref').CustomTabView

  } else if (tabsType === TABS_TYPE.REANIMATED) {
    RealCustomTabView = require('./custom-tab-view.reanimated').CustomTabView

  } else {
    RealCustomTabView = require('./custom-tab-view.reanimated.gesture').CustomTabView
  }

  return <RealCustomTabView {...props} ref={ref}/>
})
