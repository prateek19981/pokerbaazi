import * as React from "react"
import Svg, { SvgProps, G, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg xmlns="http://www.w3.org/2000/svg" width={12} height={12} {...props}>
    <G className="b">
      <Path
        d="M11.5 5.5h-5v-5a.5.5 0 0 0-1 0v5h-5a.5.5 0 1 0 0 1h5v5a.5.5 0 0 0 1 0v-5h5a.5.5 0 1 0 0-1Z"
        className="c"
      />
    </G>
  </Svg>
)
export default SvgComponent
