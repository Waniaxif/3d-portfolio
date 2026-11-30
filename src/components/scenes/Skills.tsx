import { skillGroups } from "@/data/skills";
import { Title } from "@/components/ui/Title";
import { Content } from "@/components/ui/Content";
import { Chip } from "@/components/ui/Chip";

export function Skills() {
  return (
    <>
      <Title size="sm">SKILLS</Title>
      <Content>
        {skillGroups.map((group) => (
          <div
            key={group.label}
            className="flex flex-col group-data-[side=right]/scene:items-end"
          >
            <div className="mt-4 text-[11px] uppercase tracking-[.16em] text-accent">
              {group.label}
            </div>
            <div className="mt-2 flex flex-wrap gap-2 group-data-[side=right]/scene:justify-end">
              {group.items.map((item) => (
                <Chip key={item}>{item}</Chip>
              ))}
            </div>
          </div>
        ))}
      </Content>
    </>
  );
}
