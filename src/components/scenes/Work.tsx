import { projects } from "@/data/projects";
import { Title } from "@/components/ui/Title";
import { Card } from "@/components/ui/Card";

export function Work() {
  return (
    <>
      <Title>
        SELECTED
        <br />
        WORK
      </Title>
      <div className="mt-6 flex flex-wrap gap-3.5 group-data-[side=right]/scene:justify-end">
        {projects.map((p) => (
          <Card key={p.title} className="w-[190px]">
            <b className="block text-[15px]">{p.title}</b>
            <span className="text-xs text-mute">{p.stack}</span>
          </Card>
        ))}
      </div>
    </>
  );
}
