import { BlockTile } from "@/components/brand/SkillGlyph";
import type { Architecture } from "@/lib/site";
import { Tools } from "./Tools";

/** The way data takes, from where it starts to where somebody uses it. Each stage says what happens there before it names its tools. */
export function DataPlatform({ platform, acrossLabel }: { platform: Architecture; acrossLabel: string }) {
  return (
    <section className="panel panel-dark platform">
      <h3>{platform.title}</h3>
      <p className="platform-intro">{platform.intro}</p>
      <ol>
        {platform.stages.map((stage, i) => (
          <li key={stage.name}>
            <BlockTile name={`stage-${i}`} group="stage" />
            <div>
              <h4>{stage.name}</h4>
              <p>{stage.description}</p>
            </div>
            <Tools items={stage.items} />
          </li>
        ))}
      </ol>
      <div className="platform-across">
        <div>
          <h4>{acrossLabel}</h4>
          <p>{platform.crossCutting.description}</p>
        </div>
        <Tools items={platform.crossCutting.items} />
      </div>
    </section>
  );
}
