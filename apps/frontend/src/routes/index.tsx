import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@ai-starter/ui/components/button";

export const Route = createFileRoute("/")({
  component: Index,
  loader: async () => {
    const response = await globalThis.fetch("/api/hello");
    const data = await response.json();
    console.log(data);
    return data;
  },
});

function Index() {
  return (
    <div className="p-2">
      <Button>Click me</Button>
      <h3>Welcome Home!</h3>
    </div>
  );
}
