import { redirect } from "next/navigation";

/** Home and Dashboard were two views of the same numbers; Dashboard is the one screen now. */
export default function HomePage() {
  redirect("/dashboard");
}
