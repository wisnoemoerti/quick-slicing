import type { Route } from "./+types/home";
import PageSelector from "../components/PageSelector";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Quick Slicing" },
    { name: "description", content: "Quick Slicing Project" },
  ];
}

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-light">
      <PageSelector />
    </div>
  );
}
