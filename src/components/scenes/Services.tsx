import { services } from "@/data/services";
import { Title } from "@/components/ui/Title";
import { Content } from "@/components/ui/Content";
import { Card } from "@/components/ui/Card";

export function Services() {
  return (
    <>
      <Title size="sm">SERVICES</Title>
      <Content>
        <div className="grid grid-cols-2 gap-3 max-md:grid-cols-1">
          {services.map((service) => (
            <Card key={service.title}>
              <b className="block text-base">{service.title}</b>
              <span className="mt-0.5 block text-[13px] leading-normal text-mute">
                {service.summary}
              </span>
            </Card>
          ))}
        </div>
      </Content>
    </>
  );
}
