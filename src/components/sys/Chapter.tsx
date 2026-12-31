import { Marked } from "@/components/ui/Marked";
import type { Layer, Site, SysMe } from "@/lib/site";
import { DataPlatform } from "./DataPlatform";
import { StackAt } from "./JourneyMap";
import { Tools } from "./Tools";
import { Where } from "./Where";

function Part({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h3>{title}</h3>
      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
    </section>
  );
}

/** One layer: what changed is the story, the panels under it say what came out of it. */
export function Chapter({ layer, index, companies, ui }: { layer: Layer; index: number; companies: SysMe["companies"]; ui: Site["ui"] }) {
  return (
    <li id={layer.id} className="chapter">
      <header className="chapter-head">
        <div>
          <h2><bdi>{layer.tag}</bdi> {layer.name}</h2>
          <p>{layer.plain}</p>
        </div>
        <Where layer={layer} companies={companies} />
        <StackAt index={index} />
      </header>
      <p className="what-changed"><Marked text={layer.whatChanged} /></p>
      <div className="panel chapter-part">
        <Part title={ui.built} items={layer.built} />
        <Tools items={layer.stack} />
      </div>
      <div className="panel panel-lilac chapter-part chapter-gains">
        <Part title={ui.forTheTeam} items={layer.forTheTeam} />
        <Part title={ui.forMe} items={layer.forMe} />
      </div>
      {layer.architecture && <DataPlatform platform={layer.architecture} acrossLabel={ui.acrossEveryStage} />}
    </li>
  );
}
