"use client";

import { useEffect } from "react";

let timerID: NodeJS.Timeout | undefined = undefined;

export default function Timer() {
  useEffect(() => {
    console.log("first render done");
    timerID = setInterval(() => {
      console.log("tik");
    }, 1000);
  }, []);

  useEffect(() => {
    return () => {
      clearInterval(timerID);
    };
  }, []);

  return <div style={{ color: "black" }}>Timer Placeholder</div>;
}
