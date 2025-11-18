import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/ui/menubar";
import LinkedInMenubarItem from "./linkedin-menubar-item";
import Link from "next/link";
import EmailCopyMenubarItem from "./email-copy-menubar-item";

export default function AppMenu() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>Work Experience</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Marvix AI (2024-present)</MenubarItem>
          <MenubarSeparator />
          <MenubarItem>Mpowered Health (2022-2024)</MenubarItem>
          <MenubarItem>ICICI Lombard (2019-2022)</MenubarItem>
          <MenubarItem>Autoninja (2016-2019)</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Skills</MenubarTrigger>
        <MenubarContent>
          <MenubarSub>
            <MenubarSubTrigger>Active</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>Javascript / Typescript</MenubarItem>
              <MenubarItem>React</MenubarItem>
              <MenubarItem>Python</MenubarItem>
              <MenubarItem>FastAPI</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>

          <MenubarSub>
            <MenubarSubTrigger>Archived</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>PHP</MenubarItem>
              <MenubarItem>Angular</MenubarItem>
              <MenubarItem>AngularJS</MenubarItem>
              <MenubarItem>Vite</MenubarItem>
              <MenubarItem>MySQL</MenubarItem>
              <MenubarItem>Neo4j</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>

          <MenubarSeparator />
          <MenubarItem>Leadership / Mentorship</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Education</MenubarTrigger>
        <MenubarContent>
          <MenubarSub>
            <MenubarSubTrigger>College</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>
                National Institute of Technology, Calicut
              </MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSub>
            <MenubarSubTrigger>Schooling</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>Indian School Al Ghubra</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Socials</MenubarTrigger>
        <MenubarContent>
          <MenubarSub>
            <MenubarSubTrigger>giridhargnair93@gmail.com</MenubarSubTrigger>
            <MenubarSubContent>
              <EmailCopyMenubarItem />
              <Link href="mailto:giridhargnair93@gmail.com">
                <MenubarItem>Send Email</MenubarItem>
              </Link>
            </MenubarSubContent>
          </MenubarSub>

          <LinkedInMenubarItem />
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}
