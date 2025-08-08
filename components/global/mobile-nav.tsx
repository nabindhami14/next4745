"use client";

import { Button } from "@/components/ui/button";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { MenuIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  function handleClick() {
    setOpen(false);
  }
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon">
          <MenuIcon />
        </Button>
      </SheetTrigger>
      <SheetContent side="bottom" className="w-full h-full">
        <SheetHeader>
          <SheetTitle>TITLE</SheetTitle>
          <SheetDescription>DESCRIPTION</SheetDescription>
        </SheetHeader>

        <div className="px-4">
          <Accordion
            type="single"
            collapsible
            className="w-full"
            defaultValue="item-1"
          >
            <AccordionItem value="item-1">
              <AccordionTrigger>TITLE 1</AccordionTrigger>
              <AccordionContent className="ml-2 flex flex-col gap-2">
                <Link href="/services" className="underline" onClick={handleClick}>
                  Services
                </Link>
                <Link href="/" className="underline" onClick={handleClick}>
                  Home
                </Link>
                <Link href="/" className="underline" onClick={handleClick}>
                  Home
                </Link>
                <Link href="/" className="underline" onClick={handleClick}>
                  Home
                </Link>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Shipping Details</AccordionTrigger>
              <AccordionContent className="ml-2">
                <p>CAT</p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>Return Policy</AccordionTrigger>
              <AccordionContent className="ml-2">
                <p>BANANA</p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="outline">Close</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
