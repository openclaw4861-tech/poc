import type { Metadata } from "next";
import Bookshelf from "./Bookshelf";

export const metadata: Metadata = {
  title: "The Bookshelf · Division8",
  description: "Every book Steve Watts has read since 2013, shelved by year.",
};

export default function BookshelfPage() {
  return <Bookshelf />;
}
