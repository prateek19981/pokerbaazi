import * as React from "react"
import Svg, { SvgProps, Rect, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={41}
    height={40}
    fill="none"
    {...props}
  >
    <Rect width={40} height={40} x={0.879} fill="#fff" rx={8} />
    <Path
      fill="#061752"
      d="M12.96 18.272c.074-.011.149-.017.224-.016h12.698l-.277-.125a2.576 2.576 0 0 1-.727-.5l-3.561-3.46a1.268 1.268 0 0 1-.187-1.659 1.313 1.313 0 0 1 1.932-.162l6.44 6.257a1.227 1.227 0 0 1 0 1.77l-6.44 6.258a1.315 1.315 0 0 1-1.932-.125 1.268 1.268 0 0 1 .187-1.659l3.554-3.466c.19-.184.406-.338.644-.457l.386-.169H13.254c-.657.024-1.235-.423-1.358-1.051-.114-.682.363-1.325 1.065-1.436Z"
    />
  </Svg>
)
export default SvgComponent
