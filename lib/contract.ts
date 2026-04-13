import { Contract, Signer, Provider } from "ethers";
import { dreamCatcherAbi } from "./abi";

const CONTRACT_ADDRESS = "0x53A3D8DeD3fCFA04f71C9B870a8F1b7284c16Bf1";

/**
 * Gets the DreamCatcher contract instance connected to the given Signer or Provider.
 */
export const getDreamCatcherContract = (runner: Signer | Provider): Contract => {
  return new Contract(CONTRACT_ADDRESS, dreamCatcherAbi, runner);
};
