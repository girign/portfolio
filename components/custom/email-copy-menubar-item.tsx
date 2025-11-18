"use client";

import { toast } from "sonner";

import { MenubarItem } from "@/components/ui/menubar";

export default function EmailCopyMenubarItem() {
  async function handleCopyEmail() {
    await navigator.clipboard.writeText("giridhargnair93@gmail.com");
    console.log("copied!");
    toast.success("Email has been copied to clipboard!");
  }

  return <MenubarItem onClick={handleCopyEmail}>Copy</MenubarItem>;
}
