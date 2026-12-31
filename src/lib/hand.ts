/**
 * A hand made of 21 points, in the order hand-tracking software uses:
 * wrist, then four points each for thumb, index, middle, ring and little finger.
 * Poses count or relax; they are not meant as sign language.
 */

type Point = [x: number, y: number, z: number];

/** Curl of index, middle, ring, little finger and thumb (0 straight, 1 folded), then how far the fingers spread. */
export type Pose = readonly number[];

export const POSES = {
  open: [0.03, 0, 0.03, 0.06, 0, 1.25],
  rest: [0.22, 0.26, 0.3, 0.34, 0.25, 0.7],
  one: [0, 0.95, 0.97, 0.95, 0.95, 0.5],
  two: [0, 0, 0.97, 0.95, 0.95, 1.3],
  three: [0, 0, 0, 0.95, 0.95, 1.1],
  four: [0, 0, 0, 0.02, 0.95, 0.95],
} as const satisfies Record<string, Pose>;

/** Index 0 holds up one finger. */
export const COUNT: readonly Pose[] = [POSES.one, POSES.two, POSES.three, POSES.four];

export const HAND_VIEWBOX = { x: -100, y: -212, width: 200, height: 240 };

const RAD = Math.PI / 180;
const KNUCKLES = [[-34, 92], [-10, 98], [13, 92], [34, 80]];
const BONE_LENGTHS = [[44, 27, 20], [49, 30, 21], [45, 28, 21], [35, 21, 18]];
const FAN = [-8, -1, 6, 15];
const JOINT_BEND = [82, 100, 62];

function solve(pose: Pose, yaw: number, pitch: number): Point[] {
  const points: Point[] = [[0, 0, 0]];

  const curl = pose[4];
  const swing = [-52 + 22 * curl, -40 + 72 * curl, -30 + 100 * curl];
  const lift = [10 + 25 * curl, 8 + 22 * curl, 6 + 4 * curl];
  let [x, y, z]: Point = [-24, 24, 4];
  points.push([x, y, z]);
  [36, 30, 25].forEach((length, i) => {
    const a = swing[i] * RAD;
    const b = lift[i] * RAD;
    x += length * Math.sin(a) * Math.cos(b);
    y += length * Math.cos(a) * Math.cos(b);
    z += length * Math.sin(b);
    points.push([x, y, z]);
  });

  KNUCKLES.forEach(([kx, ky], finger) => {
    const side = FAN[finger] * pose[5] * RAD;
    let bend = 0;
    [x, y, z] = [kx, ky, 0];
    points.push([x, y, z]);
    JOINT_BEND.forEach((degrees, joint) => {
      bend += degrees * pose[finger] * RAD;
      const length = BONE_LENGTHS[finger][joint];
      x += length * Math.cos(bend) * Math.sin(side);
      y += length * Math.cos(bend) * Math.cos(side);
      z += length * Math.sin(bend);
      points.push([x, y, z]);
    });
  });

  return points.map(([px, py, pz]) => {
    const depth = pz * Math.cos(yaw) - px * Math.sin(yaw);
    return [px * Math.cos(yaw) + pz * Math.sin(yaw), -(py * Math.cos(pitch) - depth * Math.sin(pitch)), depth];
  });
}

const CHAINS = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16], [17, 18, 19, 20]];
const BONES = [[1, 0, 5, 9, 13, 17, 0], ...CHAINS];

const at = (x: number, y: number) => `${x.toFixed(1)} ${y.toFixed(1)}`;

/** SVG path data for each layer of the drawing. */
export function drawHand(pose: Pose, yaw = -0.12, pitch = 0) {
  const p = solve(pose, yaw, pitch);
  const line = (chain: number[]) => "M" + chain.map((i) => at(p[i][0], p[i][1])).join("L");
  const [wx, wy] = p[0];
  const palm = [
    at(wx - 13, wy),
    ...[1, 5, 9, 13, 17].map((i) => at(p[i][0], p[i][1])),
    at(p[17][0] - 3, p[17][1] * 0.45),
    at(wx + 16, wy),
  ];
  return {
    arm: `M${at(wx + 1.5, -6)}V60`,
    palm: `M${palm.join("L")}Z`,
    fingers: CHAINS.map(line).join(""),
    bones: BONES.map(line).join(""),
    points: p.map(([x, y]) => `M${at(x, y)}h0`).join(""),
  };
}

export type HandLayer = keyof ReturnType<typeof drawHand>;
