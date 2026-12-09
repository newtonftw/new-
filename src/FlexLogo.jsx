import { asset } from "./assets.js";

export default function FlexLogo() {
  return <img className="flex-logo" src={asset("logo.png")} alt="Flex" width="177" height="62" />;
}
