"use client";

import { useState } from "react";
import { BookingForm } from "@/components/BookingForm";
import { PricingCalculator } from "@/components/PricingCalculator";
import type { CalculatorTransferPayload } from "@/types";

export function BookingWorkspace() {
  const [transferPayload, setTransferPayload] =
    useState<CalculatorTransferPayload | null>(null);

  return (
    <>
      <PricingCalculator onTransferToBooking={setTransferPayload} />
      <BookingForm transferPayload={transferPayload} />
    </>
  );
}
