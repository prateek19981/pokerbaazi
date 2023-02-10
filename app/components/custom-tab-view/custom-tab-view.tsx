import React, { forwardRef } from "react"

export const enum TABS_TYPE {
  ANIMATED = 'ANIMATED',
  REANIMATED = 'REANIMATED',
  ANIMATED_REF = 'ANIMATED_REF',
  REANIMATED_GESTURE = 'REANIMATED_GESTURE',
}
export const CustomTabView = forwardRef((props:any, ref) => {

  let RealCustomTabView

  const isReanimatedTabs = [TABS_TYPE.REANIMATED, TABS_TYPE.REANIMATED_GESTURE].includes(props.tabsType)

  if (isReanimatedTabs) {

    const isReanimatedGestureTabs = props.tabsType === TABS_TYPE.REANIMATED_GESTURE

    if (isReanimatedGestureTabs) {
      RealCustomTabView = require('./custom-tab-view.reanimated.gesture').CustomTabView
    } else {
      RealCustomTabView = require('./custom-tab-view.reanimated').CustomTabView
    }

  } else {

    const isAnimatedRefTabs = props.tabsType === TABS_TYPE.ANIMATED_REF

    if (isAnimatedRefTabs) {
      RealCustomTabView = require('./custom-tab-view.animated.ref').CustomTabView
    } else {
      RealCustomTabView = require('./custom-tab-view.animated').CustomTabView
    }
  }

  return <RealCustomTabView {...props} ref={ref}/>
})
