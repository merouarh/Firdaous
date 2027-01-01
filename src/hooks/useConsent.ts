"use client";
import { useSyncExternalStore } from "react";
import { consentStore } from "@/lib/consent";

export const useConsent = () => useSyncExternalStore(consentStore.subscribe, consentStore.get, consentStore.getServer);
