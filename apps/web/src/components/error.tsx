import { Button, buttonVariants } from "@heroui/react";
import {
  IconAlertTriangle,
  IconChevronLeft,
  IconRefresh
} from "@tabler/icons-react";
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

interface Props {
  error?: unknown;
  reset?: () => void;
}

const FALLBACK_ERROR_MESSAGE = "An unexpected error occurred.";
const LOCAL_HOSTNAMES = ["localhost", "127.0.0.1", "[::1]", "::1"];

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  return typeof error === "string" ? error : undefined;
}

export function ErrorComponent({ error, reset }: Props) {
  const [hostname, setHostname] = useState<string | null>(null);

  useEffect(() => {
    setHostname(window.location.hostname);
  }, []);

  const isLocalhost = hostname !== null && LOCAL_HOSTNAMES.includes(hostname);

  const errorMessage = isLocalhost
    ? getErrorMessage(error) || FALLBACK_ERROR_MESSAGE
    : FALLBACK_ERROR_MESSAGE;

  function handleRefresh() {
    if (reset) {
      reset();
      return;
    }

    window.location.reload();
  }

  return (
    <div className="min-h-screen max-w-md mx-auto mt-35">
      <div className="flex flex-col items-center gap-4 p-3 text-center">
        <IconAlertTriangle aria-hidden="true" size={18} />
        <h1 className="text-lg font-medium">Error!</h1>
        <p className="text-danger" role="alert">
          {errorMessage}
        </p>
        <div className="flex items-center gap-2">
          <Link
            to="/"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            <IconChevronLeft aria-hidden="true" size={18} />
            Go to home
          </Link>
          <Button variant="outline" size="sm" onPress={handleRefresh}>
            <IconRefresh aria-hidden="true" size={18} />
            Refresh
          </Button>
        </div>
      </div>
    </div>
  );
}
