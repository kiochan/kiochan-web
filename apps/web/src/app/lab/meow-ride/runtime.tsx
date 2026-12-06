"use client";
import dynamic from "next/dynamic";

import { LoadingState } from "@/components/loading-state";

const Experiment = dynamic(
  () =>
    import("@kiochan/lab-meow-ride").then((module) => module.MeowRideGenerator),
  { loading: () => <LoadingState label="Loading experiment" /> },
);

export default function MeowRideRuntime(props: {
  asset: string;
  title: string;
}) {
  return <Experiment {...props} />;
}
