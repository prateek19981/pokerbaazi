import * as React from "react"
import { storiesOf } from "@storybook/react-native"
import { StoryScreen, Story, UseCase } from "../../../storybook/views"
import { InternetConnectionErrorState } from "./internet-connection-error-state"

declare let module

storiesOf("InternetConnectionErrorState", module)
  .addDecorator(fn => <StoryScreen>{fn()}</StoryScreen>)
  .add("Style Presets", () => (
    <Story>
      <UseCase text="Primary" usage="The primary.">
        <InternetConnectionErrorState text="InternetConnectionErrorState" />
      </UseCase>
    </Story>
  ))
