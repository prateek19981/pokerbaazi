import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={32}
    height={32}
    fill="none"
    {...props}
  >
    <Path
      fill="#16D"
      d="M14.972 31.967a16 16 0 1 1 2.056 0V18.859a2.892 2.892 0 1 0-2.056 0"
    />
  </Svg>
)
export default SvgComponent
