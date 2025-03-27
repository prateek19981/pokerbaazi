import * as React from "react"
import Svg, {
  SvgProps,
  Path,
  Mask,
  Defs,
  RadialGradient,
  Stop,
  LinearGradient,
} from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={60}
    height={34}
    fill="none"
    {...props}
  >
    <Path fill="#212427" d="M18.41 9h33a8 8 0 0 1 8 8v5h-41V9Z" />
    <Path
      fill="#fff"
      d="m32.91 19-1.53-2.77h-.84V19h-1.32v-6.91h2.06c1.81 0 2.74.66 2.74 2.03 0 .94-.46 1.5-1.4 1.87L34.43 19h-1.52Zm-2.37-5.95v2.23h.82c.82 0 1.28-.33 1.28-1.16 0-.75-.43-1.07-1.39-1.07h-.71Zm8.69 4.55c0 .43.14.58.4.68l-.27.85c-.59-.05-.97-.25-1.17-.77-.38.56-.95.79-1.59.79-1.05 0-1.7-.67-1.7-1.63 0-1.15.86-1.77 2.4-1.77h.67v-.3c0-.69-.31-.92-.99-.92-.36 0-.87.1-1.41.28l-.29-.87c.65-.25 1.32-.38 1.91-.38 1.42 0 2.04.65 2.04 1.82v2.22Zm-2.28.62c.44 0 .78-.23 1.02-.65V16.5h-.53c-.83 0-1.24.3-1.24.92 0 .51.26.8.75.8Zm6.755-4.66c.95 0 1.5.6 1.5 1.61V19h-1.28v-3.63c0-.66-.25-.85-.65-.85-.46 0-.8.31-1.11.8V19h-1.28v-5.29h1.11l.1.69c.41-.53.94-.84 1.61-.84Zm4.347-2.11V19h-1.28v-7.41l1.28-.14Zm3.17 2.26-1.76 2.33 1.93 2.96h-1.47l-1.82-2.89 1.77-2.4h1.35Z"
    />
    <Path
      fill="#212427"
      d="M30.07 9.504 26.412 5v4.504h3.66ZM26.41 5v14.086l-10.204 6.882L6 19.086V5h20.41Z"
    />
    <Path
      fill="url(#a)"
      stroke="url(#b)"
      strokeWidth={1.045}
      d="m7.409 18.598-.23-.155V6.198h18.054V18.443l-.23.155-8.505 5.738-.292.197-.293-.197-8.504-5.738Zm8.797 6.74 9.682-6.53V5.523H6.523v13.285l9.683 6.53Z"
    />
    <Mask id="e" fill="#fff">
      <Path d="m8.552 17.781 7.654 5.162 7.654-5.162v-.796l-7.654 5.162-7.654-5.162v.796Z" />
    </Mask>
    <Path
      fill="url(#c)"
      d="m8.552 17.781 7.654 5.162 7.654-5.162v-.796l-7.654 5.162-7.654-5.162v.796Z"
    />
    <Path
      fill="url(#d)"
      d="m8.552 17.781-.584.867-.461-.31v-.557h1.045Zm7.654 5.162.585.866-.585.394-.584-.394.584-.866Zm7.654-5.162h1.045v.556l-.46.31-.585-.866Zm0-.796-.584-.866 1.63-1.1v1.966H23.86Zm-7.654 5.162.585.866-.585.394-.584-.393.584-.867Zm-7.654-5.162H7.507V15.02l1.63 1.099-.585.866Zm.584-.07 7.655 5.161-1.169 1.733-7.654-5.161 1.168-1.733Zm6.486 5.161 7.654-5.161 1.168 1.733-7.653 5.161-1.17-1.733Zm7.193-4.295v-.796h2.09v.796h-2.09Zm1.63.07-7.654 5.162-1.17-1.733 7.655-5.161 1.168 1.733Zm-8.823 5.163-7.654-5.162 1.168-1.733 7.655 5.161-1.169 1.733Zm-6.025-6.029v.796h-2.09v-.796h2.09Z"
      mask="url(#e)"
    />
    <Path
      fill="#fff"
      d="M16.666 8.78c1.668 0 2.628 1.008 2.628 2.268 0 1.368-.78 2.364-3.276 4.74h3.456L19.306 17h-5.028v-1.128c2.76-2.808 3.432-3.564 3.432-4.704 0-.744-.468-1.176-1.164-1.176-.636 0-1.056.264-1.56.852l-.936-.744c.648-.84 1.5-1.32 2.616-1.32Z"
    />
    <Defs>
      <RadialGradient
        id="b"
        cx={0}
        cy={0}
        r={1}
        gradientTransform="rotate(50.887 -4.437 21.01) scale(14.7923 61.621)"
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#B6B6B6" />
        <Stop offset={1} stopColor="#666" />
      </RadialGradient>
      <RadialGradient
        id="d"
        cx={0}
        cy={0}
        r={1}
        gradientTransform="rotate(24.982 -34.786 43.341) scale(7.72139 25.1565)"
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#B6B6B6" />
        <Stop offset={1} stopColor="#666" />
      </RadialGradient>
      <LinearGradient
        id="a"
        x1={16.206}
        x2={16.206}
        y1={5}
        y2={25.968}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#28282E" />
        <Stop offset={0.604} stopColor="#1A1A1C" />
        <Stop offset={1} stopColor="#1A1A1C" />
      </LinearGradient>
      <LinearGradient
        id="c"
        x1={16.206}
        x2={16.206}
        y1={16.985}
        y2={22.943}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#28282E" />
        <Stop offset={0.604} stopColor="#1A1A1C" />
        <Stop offset={1} stopColor="#1A1A1C" />
      </LinearGradient>
    </Defs>
  </Svg>
)
export default SvgComponent
