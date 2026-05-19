"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

import type { ChatIntent } from "../chat-types";
import { INTENT_HERO } from "../data/intent-hero";
import { T } from "../data/tokens";

interface IntentHeroProps {
  intent: ChatIntent;
}

// 固定问候语 —— 不再随 intent 变化,只把每条入口的 oneLiner 作为副标题。
const GREETING = "今天可以帮你找什么样的达人？";

export function IntentHero({ intent }: IntentHeroProps) {
  const spec = INTENT_HERO[intent];
  return (
    <div className="flex w-full flex-col items-center pb-12 text-center">
      <Image
        src="/2linkr-logo.png"
        alt="Linkr"
        width={60}
        height={60}
        priority
        className="h-[60px] w-[60px]"
      />
      <p
        className="mt-6 text-[12px] font-medium tracking-[0.22em] uppercase"
        style={{ color: T.stone }}
      >
        LINKR · DISCOVERY
      </p>
      <h1
        className="mt-3 max-w-[680px] text-[32px] leading-[1.18] font-semibold tracking-[-0.022em] sm:text-[34px]"
        style={{ color: T.nearBlack }}
      >
        {GREETING}
      </h1>
      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={intent}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 max-w-[560px] text-[15px] leading-[1.7]"
          style={{ color: T.charcoal }}
        >
          {spec.oneLiner}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
