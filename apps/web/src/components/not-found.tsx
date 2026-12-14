import { buttonVariants } from "@heroui/react";
import { IconChevronLeft, IconFileAlert } from "@tabler/icons-react";
import { Link } from "@tanstack/react-router";

export function NotFoundComponent() {
  return (
    <div className="min-h-screen max-w-md mx-auto mt-35">
      <div className="flex flex-col items-center gap-4 p-3 text-center">
        <IconFileAlert />
        <h1 className="text-lg font-medium">Page not found.</h1>
        <p>Oops! the page you are looking for does not exist.</p>
        <Link
          to="/"
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          <IconChevronLeft />
          Go to home
        </Link>
      </div>
    </div>
  );
}
