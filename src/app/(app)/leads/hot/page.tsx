import { redirect } from "next/navigation";

/** Hot Leads is now a filter on All Leads. */
export default function HotLeadsPage() {
  redirect("/leads?tier=hot");
}
