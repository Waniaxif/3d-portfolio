import { profile } from "@/data/profile";
import { Title } from "@/components/ui/Title";
import { Lead } from "@/components/ui/Lead";

export function Hello() {
  return (
    <>
      <Title>
        HELLO,
        <br />
        I’M {profile.firstName.toUpperCase()}
      </Title>
      <Lead>{profile.tagline}</Lead>
    </>
  );
}
