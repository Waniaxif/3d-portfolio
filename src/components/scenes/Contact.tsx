import { profile } from "@/data/profile";
import { Title } from "@/components/ui/Title";
import { Lead } from "@/components/ui/Lead";
import { Button } from "@/components/ui/Button";

export function Contact() {
  return (
    <>
      <Title>
        LET’S
        <br />
        TALK
      </Title>
      <Lead>{profile.availability}</Lead>
      <Button href={`mailto:${profile.email}`}>Say hello →</Button>
    </>
  );
}
