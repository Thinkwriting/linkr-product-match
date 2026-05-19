"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { RichEmailEditor } from "@/features/outreach/components/inbox-rich-editor";

// 「发起建联」从博主抽屉跳转进收件箱后展示的新建邮件编辑面板。
// 与 InboxReplyComposer（回复已有 thread）相对：这里是对一位尚无邮件
// 往来的博主发起首封建联邮件，收件人 / 主题 / 正文都可编辑。
// Phase 0：发送为前端模拟，点击后切到「已发送」确认态。

interface Props {
  // 形如 "@handle"；从 ?handle= 透传。
  handle: string | null;
  // 博主昵称；从 ?name= 透传，缺省时回退到 handle。
  name: string | null;
}

const DEFAULT_SUBJECT = "合作邀请 — 品牌内容合作";
const DEFAULT_BODY =
  "<div>Hi，</div><div><br></div>" +
  "<div>我们关注你的内容已有一段时间，非常欣赏你的创作风格，" +
  "希望能和你聊聊一次内容合作的可能。</div><div><br></div>" +
  "<div>期待你的回复！</div>";

export function InboxComposePane({ handle, name }: Props) {
  const recipientHandle = handle ?? "新博主";
  const recipientName = name ?? handle?.replace(/^@/, "") ?? "新博主";
  const avatar = (recipientName.trim()[0] ?? "?").toUpperCase();

  const [subject, setSubject] = useState(DEFAULT_SUBJECT);
  const [body, setBody] = useState(DEFAULT_BODY);
  const [sent, setSent] = useState(false);

  const canSend = subject.trim().length > 0 && body.replace(/<[^>]*>/g, "").trim().length > 0;

  if (sent) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#fff7f4] text-[#ff4f00]">
          <CheckCircle2 className="h-6 w-6" />
        </span>
        <p className="text-sm font-semibold text-[#201515]">建联邮件已发送给 {recipientHandle}</p>
        <p className="text-xs text-[#939084]">对方回复后会出现在收件箱，你可以在这里继续跟进。</p>
      </div>
    );
  }

  return (
    <>
      <div className="flex items-center gap-2.5 border-b border-[#c5c0b1] px-5 py-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#ff4f00] text-xs font-semibold text-[#fffefb]">
          {avatar}
        </span>
        <div className="min-w-0">
          <span className="font-semibold text-[#201515]">新建建联邮件</span>
          <p className="mt-0.5 truncate text-xs text-[#939084]">
            收件人 · {recipientName}（{recipientHandle}）
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-5">
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-[#36342e]">邮件主题</span>
          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="输入邮件主题"
            className="rounded-lg border border-[#c5c0b1] bg-[#fffefb] px-3 py-2 text-sm text-[#201515] placeholder:text-[#939084] focus:border-[#ff4f00]/40 focus:outline-none"
          />
        </label>
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-[#36342e]">邮件正文</span>
          <RichEmailEditor
            defaultHtml={DEFAULT_BODY}
            onChange={setBody}
            placeholder="撰写建联邮件..."
          />
        </div>
      </div>

      <div className="flex items-center justify-end border-t border-[#c5c0b1] px-4 py-3">
        <Button
          unstyled
          type="button"
          disabled={!canSend}
          onClick={() => setSent(true)}
          className={
            canSend
              ? "flex items-center gap-1.5 rounded-lg bg-[#ff4f00] px-4 py-2 text-sm font-medium text-[#fffefb] hover:bg-[#ff4f00]"
              : "flex cursor-not-allowed items-center gap-1.5 rounded-lg bg-[#eceae3] px-4 py-2 text-sm font-medium text-[#bdb9ad]"
          }
        >
          <Send className="h-3.5 w-3.5" />
          发送建联邮件
        </Button>
      </div>
    </>
  );
}
