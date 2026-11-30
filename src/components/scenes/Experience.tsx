import { experience } from "@/data/experience";
import { Title } from "@/components/ui/Title";
import { Content } from "@/components/ui/Content";

export function Experience() {
  return (
    <>
      <Title size="sm">EXPERIENCE</Title>
      <Content>
        <ol className="text-left">
          {experience.map((item) => (
            <li
              key={`${item.title}-${item.period}`}
              className="relative border-l-2 border-line pb-[18px] pl-[18px] before:absolute before:-left-[6px] before:top-[3px] before:size-2.5 before:rounded-full before:bg-accent before:content-['']"
            >
              <b className="block text-base">
                {item.title} · {item.org}
              </b>
              <span className="mt-0.5 block text-[13px] leading-normal text-mute">
                {item.period} · {item.summary}
              </span>
            </li>
          ))}
        </ol>
      </Content>
    </>
  );
}
