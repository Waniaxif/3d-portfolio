import { processSteps } from "@/data/process";
import { Title } from "@/components/ui/Title";
import { Content } from "@/components/ui/Content";

export function Process() {
  return (
    <>
      <Title size="sm">PROCESS</Title>
      <Content>
        <ol className="text-left">
          {processSteps.map((s) => (
            <li key={s.step} className="flex gap-4 border-b border-line py-2.5">
              <span className="min-w-[46px] text-[28px] font-bold text-accent">
                {s.step}
              </span>
              <div>
                <b className="block text-base">{s.title}</b>
                <span className="mt-0.5 block text-[13px] leading-normal text-mute">
                  {s.summary}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </Content>
    </>
  );
}
