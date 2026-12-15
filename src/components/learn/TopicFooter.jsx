import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export default function TopicFooter({ showAdvanced = true }) {
  return (
    <div className="mt-10 flex flex-col gap-3 sm:flex-row">
      <Button asChild className="rounded-full px-6">
        <Link to="/learn">Education hub</Link>
      </Button>
      <Button asChild variant="ghost" className="rounded-full px-6">
        <Link to="/learn/lessons">The six lessons</Link>
      </Button>
      {showAdvanced ? (
        <Button asChild variant="ghost" className="rounded-full px-6">
          <Link to="/learn/advanced">Advanced learning</Link>
        </Button>
      ) : null}
    </div>
  );
}