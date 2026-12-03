import { Bot, GraduationCap, House, Image as ImageIcon, Search, Send, type LucideProps } from "lucide-react";
import type { InfoPage } from "@/lib/products";

const ICONS = { agent: Bot, send: Send, search: Search, home: House, image: ImageIcon, school: GraduationCap };

export default function ProductIcon({ name, ...props }: { name: InfoPage["icon"] } & LucideProps) {
  const Icon = ICONS[name];
  return <Icon aria-hidden {...props} />;
}
