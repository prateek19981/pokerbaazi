import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={16}
    height={16}
    fill="none"
    {...props}
  >
    <Path d="M10.734 2.56a1.915 1.915 0 0 1 2.707 2.708l-.733.734L10 3.294l.734-.733Zm-1.44 1.441L3.338 9.955a1.65 1.65 0 0 0-.398.645l-.914 2.742a.5.5 0 0 0 .632.633L5.4 13.06c.243-.08.463-.216.644-.398L12 6.71 9.293 4v.001Z" />
  </Svg>
)
export default SvgComponent
