"use client";

import { MenubarItem } from "@/components/ui/menubar";

export default function LinkedInMenubarItem() {
  return (
    <MenubarItem
      onClick={() =>
        window.open("https://www.linkedin.com/in/giridhar-nair-b08566148/")
      }
    >
      LinkedIn
    </MenubarItem>
  );
}
