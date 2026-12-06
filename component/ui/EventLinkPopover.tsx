"use client";

import { useState } from "react";
import {
  ArrowUpRightIcon,
  CaretDownIcon,
  CaretRightIcon,
} from "@phosphor-icons/react";
import { Popover } from "@base-ui/react/popover";

type RegistrationOption = {
  label: string;
  href: string;
};

type EventLinkPopoverProps = {
  options: RegistrationOption[];
  title?: string;
  external?: boolean;
  triggerVariant?: "registration" | "navbar";
  side?: "top" | "bottom";
  align?: "start" | "center" | "end";
};

export default function EventLinkPopover({
  options,
  title = "Choose your category",
  external = true,
  triggerVariant = "registration",
  side = "top",
  align = "start",
}: EventLinkPopoverProps) {
  const [open, setOpen] = useState(false);
  const isNavbarTrigger = triggerVariant === "navbar";

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger
        className={
          isNavbarTrigger
            ? "flex items-center gap-1 rounded-lg bg-red-500 px-2 py-1 text-sm font-semibold tracking-tight text-neutral-900 transition-colors hover:bg-red-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-300 sm:text-lg"
            : "inline-flex items-center gap-2 rounded-full bg-red-500 py-1.5 pl-4 pr-1.5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-red-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-300"
        }
      >
        Register Now
        <span
          className={
            isNavbarTrigger
              ? "flex items-center justify-center rounded-sm bg-white p-0.5 text-neutral-900"
              : "flex size-7 items-center justify-center rounded-full bg-white text-neutral-950"
          }
        >
          {isNavbarTrigger ? (
            <CaretDownIcon size={16} aria-hidden="true" />
          ) : (
            <ArrowUpRightIcon size={16} weight="bold" aria-hidden="true" />
          )}
        </span>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner
          side={side}
          align={align}
          sideOffset={8}
          className="z-[60]"
        >
          <Popover.Popup className="w-56 rounded-xl border border-red-500/30 bg-neutral-950 p-3 text-neutral-100 shadow-xl">
            <Popover.Title className="px-2 pb-2 text-sm font-semibold text-neutral-300">
              {title}
            </Popover.Title>
            <div className="grid gap-1">
              {options.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-neutral-100 transition-colors hover:bg-neutral-800 hover:text-red-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-300"
                >
                  {label}
                  {external ? (
                    <ArrowUpRightIcon size={16} aria-hidden="true" />
                  ) : (
                    <CaretRightIcon size={16} aria-hidden="true" />
                  )}
                </a>
              ))}
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
