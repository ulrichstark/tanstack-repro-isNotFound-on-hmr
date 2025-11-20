import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/link")({
    component: RouteComponent,
});

function RouteComponent() {
    return <Link to="/">Go to index route that throws notFound()</Link>;
}
