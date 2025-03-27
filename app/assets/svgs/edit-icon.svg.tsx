import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={16}
    height={17}
    fill="none"
    {...props}
  >
    <Path
      fill="#208EF7"
      d="M10.734 3.06a1.915 1.915 0 0 1 2.707 2.708l-.733.734L10 3.794l.734-.733Zm-1.44 1.441-5.956 5.955a1.65 1.65 0 0 0-.398.644l-.914 2.742a.5.5 0 0 0 .632.633L5.4 13.56c.243-.08.463-.216.644-.398L12 7.21 9.293 4.5v.001Z"
    />
  </Svg>
)
export default SvgComponent
