import { Metadata } from "next";
import TypesPage from "@/components/pages/types-page";

export const metadata: Metadata = {
  title: "All Categories",
};

export default function Page() {
  return <TypesPage title="All Categories" type="categories" />;
}
