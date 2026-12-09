"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { BookingForm } from "@/components/BookingForm";
import { CarriagesSection } from "@/components/CarriagesSection";
import { PricingCalculator } from "@/components/PricingCalculator";
import type {
  CalculatorTransferPayload,
  CarriageQuickSelectPayload,
} from "@/types";

interface BookingWorkspaceProps {
  itinerarySlot: ReactNode;
}

export function BookingWorkspace({ itinerarySlot }: BookingWorkspaceProps) {
  const [transferPayload, setTransferPayload] =
    useState<CalculatorTransferPayload | null>(null);
  const [quickSelection, setQuickSelection] =
    useState<CarriageQuickSelectPayload | null>(null);

  return (
    <>
      <CarriagesSection onQuickSelect={setQuickSelection} />
      {itinerarySlot}
      <PricingCalculator
        quickSelection={quickSelection}
        onTransferToBooking={setTransferPayload}
      />
      <BookingForm
        transferPayload={transferPayload}
        quickSelection={quickSelection}
      />
    </>
  );
}
