import type { ProjectPageRecord } from '../../types';
import Chromoly, { metadata as chromoly } from './Chromoly';
import Cipher, { metadata as cipher } from './Cipher';
import QuantumMindResearch, { metadata as quantumMindResearch } from './QuantumMindResearch';
import ShadowProxy, { metadata as shadowProxy } from './ShadowProxy';
import SimpleBroadcast, { metadata as simpleBroadcast } from './SimpleBroadcast';
import SimpleChatLite, { metadata as simpleChatLite } from './SimpleChatLite';

export const projectPages: ProjectPageRecord[] = [
  { meta: chromoly, Component: Chromoly },
  { meta: shadowProxy, Component: ShadowProxy },
  { meta: cipher, Component: Cipher },
  { meta: quantumMindResearch, Component: QuantumMindResearch },
  { meta: simpleBroadcast, Component: SimpleBroadcast },
  { meta: simpleChatLite, Component: SimpleChatLite }
];
