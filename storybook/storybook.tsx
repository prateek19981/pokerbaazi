import React, { FunctionComponent, useEffect } from 'react'
import { addons } from '@storybook/addons'
import { configure, getStorybookUI, getStorybook } from '@storybook/react-native'
import { createDrawerNavigator } from '@react-navigation/drawer'
require('../app/stories')
declare let module

addons.setConfig({
  /**
   * show story component as full screen
   * @type {Boolean}
   */
  isFullscreen: true,

  /**
   * display panel that shows a list of stories
   * @type {Boolean}
   */
  showNav: true,

  /**
   * display panel that shows addon configurations
   * @type {Boolean}
   */
  showPanel: true,

  /**
   * where to show the addon panel
   * @type {('bottom'|'right')}
   */
  panelPosition: 'bottom',

  /**
   * sidebar tree animations
   * @type {Boolean}
   */
  sidebarAnimations: true,

  /**
   * enable/disable shortcuts
   * @type {Boolean}
   */
  enableShortcuts: true,

  /**
   * show/hide tool bar
   * @type {Boolean}
   */
  isToolshown: true,

  /**
   * theme storybook, see link below
   */
  theme: undefined,

  /**
   * id to select an addon panel
   * @type {String}
   */
  selectedPanel: undefined,
})

configure(() => {}, module)

getStorybookUI({
  port: 9001,
  host: 'localhost',
  onDeviceUI: false,
  asyncStorage: require('react-native').AsyncStorage,
})

const Drawer = createDrawerNavigator()
const storyBook = getStorybook()

export const StorybookRoot: FunctionComponent = () => {
  useEffect(() => {
    ;(async () => {
      // await initFonts()
      // @ts-ignore
      if (typeof __TEST__ === 'undefined' || !__TEST__) {
        const Reactotron = require('../app/services/reactotron')
        const reactotron = new Reactotron.Reactotron()
        await reactotron.setup()
      }
    })()
  }, [])

  return (
    <Drawer.Navigator>
      {storyBook &&
        storyBook.map(storyItem =>
          storyItem.stories.map(story => (
            <Drawer.Screen key={story.name} name={story.name} component={story.render}/>
          )),
        )}
    </Drawer.Navigator>
  )
}
