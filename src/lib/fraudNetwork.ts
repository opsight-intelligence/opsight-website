/**
 * The invented vishing network drawn on the fraud page: role-typed nodes around one operator and the links between them.
 * It illustrates the roles the platform separates; it is not collected data, and the page labels it Synthetic.
 * Pure geometry; components/site/NetworkExplorer.astro draws it and lets a visitor select a node to read its role.
 */

export type NetworkRole = 'operator' | 'recruiter' | 'mule' | 'collector' | 'launderer' | 'sim';
export type NetworkNode = { id: string; role: NetworkRole; x: number; y: number; r: number };
export type NetworkLink = { from: string; to: string; flow: boolean };
export type Network = { width: number; height: number; nodes: NetworkNode[]; links: NetworkLink[] };

/** Roles in reading order: the operator first, then the services it buys. */
export const NETWORK_ROLES: NetworkRole[] = ['operator', 'recruiter', 'mule', 'collector', 'launderer', 'sim'];
const WIDTH = 720;
const HEIGHT = 480;
const HUB_R = 18;
const NODE_R = 10;

// [id, role, x, y]; positions hand-placed so labels and links never cross the hub.
const PLACED: [string, NetworkRole, number, number][] = [
  ['op', 'operator', 360, 240],
  ['rc1', 'recruiter', 170, 110],
  ['rc2', 'recruiter', 120, 250],
  ['mu1', 'mule', 300, 80],
  ['mu2', 'mule', 450, 85],
  ['mu3', 'mule', 560, 150],
  ['co1', 'collector', 200, 380],
  ['co2', 'collector', 330, 410],
  ['la1', 'launderer', 560, 330],
  ['la2', 'launderer', 640, 230],
  ['si1', 'sim', 470, 420],
];
// Money flows victim-side to laundering: accounts and collectors feed launderers.
const LINKS: [string, string, boolean][] = [
  ['op', 'rc1', false], ['op', 'rc2', false], ['op', 'mu1', true], ['op', 'mu2', true], ['op', 'mu3', true],
  ['op', 'co1', true], ['op', 'co2', true], ['op', 'la1', true], ['op', 'la2', true], ['op', 'si1', false],
  ['rc1', 'mu1', false], ['rc2', 'co1', false], ['mu3', 'la2', true], ['co2', 'la1', true], ['mu2', 'mu3', false],
];

/** The network with every node sized by its role (the operator is the hub). */
export function buildNetwork(): Network {
  const nodes = PLACED.map(([id, role, x, y]) => ({ id, role, x, y, r: role === 'operator' ? HUB_R : NODE_R }));
  return { width: WIDTH, height: HEIGHT, nodes, links: LINKS.map(([from, to, flow]) => ({ from, to, flow })) };
}
