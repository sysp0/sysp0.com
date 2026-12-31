import { ISO_MATRIX } from "@/lib/iso";
import { Cylinder, line, Packet, Raised, Rounded } from "./IsoParts";
import { Symbol } from "./Symbol";

const REACH = 80;
const CABLES = [`M0 0V${-REACH}`, `M0 0H${-REACH}`, `M0 0H${REACH}`, `M0 0V${REACH}`];

function Network() {
  const node = { width: 35, radius: 10, height: 13, tone: "white" } as const;
  return (
    <>
      <Raised height={3} tone="carbon"><path {...line} d={CABLES.join("")} strokeWidth="8" /></Raised>
      {CABLES.map((cable, i) => <Packet key={cable} path={cable} z={4} dur={1.8} begin={i * 0.45} r={4} />)}
      <Rounded y={-REACH} {...node} />
      <Rounded x={-REACH} {...node} />
      <Rounded width={56} radius={15} height={20} tone="carbon">
        <g transform={ISO_MATRIX} fill="#fff"><circle cx="-13" cy="13" r="4.5" fill="var(--color-orange)" /><circle cx="0" cy="13" r="4.5" /><circle cx="13" cy="13" r="4.5" /></g>
      </Rounded>
      <Rounded x={REACH} {...node} />
      <Rounded y={REACH} {...node} />
    </>
  );
}

function Backend() {
  return (
    <>
      <Raised height={13} tone="white"><path {...line} strokeWidth="17" d="M-34 -42L-86 0L-34 42" /></Raised>
      <Raised height={13} tone="orange"><path {...line} strokeWidth="17" d="M15 -56L-15 56" /></Raised>
      <Raised height={13} tone="white"><path {...line} strokeWidth="17" d="M34 -42L86 0L34 42" /></Raised>
    </>
  );
}

const LOOP = "M0 0C14 -20 27 -37 47 -37A37 37 0 0 1 47 37C27 37 14 20 0 0S-27 -37 -47 -37A37 37 0 0 0 -47 37C-27 37 -14 20 0 0Z";

function DevOps() {
  return (
    <>
      <Raised height={13} tone="white"><path {...line} strokeWidth="19" d={LOOP} /></Raised>
      <Packet path={LOOP} z={13} dur={5} r={7.5} fill="var(--color-orange)" />
    </>
  );
}

function Data() {
  return (["orange", "white", "white"] as const).map((tone, i) => <Cylinder key={i} z={i * 22} radius={54} height={17} tone={tone} />);
}

const PINS = [-28, 0, 28];
const TRACES = PINS.flatMap((at) => [`M${at} 0V${at ? 74 : 88}`, `M${at} 0V${at ? -74 : -88}`, `M0 ${at}H${at ? 74 : 88}`, `M0 ${at}H${at ? -74 : -88}`]);

function Intelligence() {
  return (
    <>
      <Raised height={2} tone="orange"><path {...line} strokeWidth="7" d={TRACES.join("")} /></Raised>
      {[TRACES[4], TRACES[7], TRACES[6], TRACES[5]].map((trace, i) => <Packet key={trace} path={trace} z={3} dur={1.7} begin={i * 0.5} r={3.8} />)}
      <Rounded width={100} radius={22} height={20} tone="white">
        <g transform={`${ISO_MATRIX} translate(-39 -41)`}><Symbol tone="light" size={78} /></g>
      </Rounded>
    </>
  );
}

const SCENES = [Network, Backend, DevOps, Data, Intelligence];

/** What stands on a layer: a network, code, a loop that never stops, a database, and a chip that carries the logo. */
export function LayerScene({ index }: { index: number }) {
  const Scene = SCENES[index];
  return <Scene />;
}
