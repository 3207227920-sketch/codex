import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";

const FAQ = [
  { q: ["你好", "您好", "hi", "hello"], a: "你好！欢迎来到影讯指南，有什么可以帮你的吗？" },
  { q: ["怎么购票", "如何买票", "购票", "买票"], a: "在电影详情页点击「选座购票」按钮，选择影院、场次和座位即可完成购票。" },
  { q: ["退票", "退款", "取消订单"], a: "在个人中心的订单记录中，找到对应订单点击「退款」即可。已购买的订单在放映前24小时可免费退票。" },
  { q: ["附近影院", "最近影院", "电影院在哪里"], a: "点击导航栏的「附近影院」，可以查看长沙所有影院的列表和地图位置，支持按IMAX、杜比等条件筛选。" },
  { q: ["评分", "怎么评分", "打分"], a: "登录后，在电影详情页的评论区可以给电影评分（1-10分），还能发表影评。" },
  { q: ["注册", "怎么注册", "注册账号"], a: "点击导航栏的「登录」，在登录页面切换到「注册」标签，填写用户名、昵称和密码即可注册。" },
  { q: ["管理员", "admin"], a: "管理员账号为 admin，密码 admin123。登录后会自动进入管理后台，可管理影片、评论和用户。" },
  { q: ["最新电影", "热门电影", "上映"], a: "首页有正在热映和即将上映的影片列表，也提供票房排行供你参考。" },
  { q: ["价格", "多少钱", "票价"], a: "不同影院、不同场次价格不同。在影院详情页可以查看各影院的起票价。" },
  { q: ["IMAX", "杜比", "巨幕"], a: "在附近影院页面，可以使用特色厅筛选功能，快速找到有IMAX、杜比全景声、中国巨幕等特效厅的影院。" },
  { q: ["订单", "我的订单", "购买记录"], a: "登录后，在个人中心可以查看所有订单，包括已购买、购物车和已退款的状态。" },
  { q: ["客服", "人工客服", "帮助"], a: "我是智能客服小影，可以回答常见问题。如需人工帮助，请拨打客服热线 400-888-8888。" },
];

function findAnswer(input) {
  const text = input.toLowerCase().trim();
  for (const faq of FAQ) {
    if (faq.q.some((k) => text.includes(k))) return faq.a;
  }
  return "抱歉，我暂时无法回答这个问题。您可以试试问：怎么购票、退票流程、附近影院、如何评分、最新电影等。";
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "你好！我是小影，有什么可以帮助你的吗？😊" },
  ]);
  const [input, setInput] = useState("");
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages]);

  const send = (e) => {
    e?.preventDefault();
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { from: "user", text: input.trim() }]);
    setTimeout(() => {
      const reply = findAnswer(input.trim());
      setMessages((prev) => [...prev, { from: "bot", text: reply }]);
    }, 400);
    setInput("");
  };

  if (!open) {
    return (
      <button className="chatbot-fab" onClick={() => setOpen(true)} title="智能客服">
        <MessageCircle size={24} />
      </button>
    );
  }

  return (
    <div className="chatbot-window">
      <div className="chatbot-header">
        <div className="chatbot-header-left">
          <Bot size={18} />
          <span>小影智能客服</span>
        </div>
        <button className="chatbot-close" onClick={() => setOpen(false)}><X size={18} /></button>
      </div>
      <div className="chatbot-messages" ref={listRef}>
        {messages.map((m, i) => (
          <div key={i} className={`chatbot-msg ${m.from}`}>
            <div className="chatbot-msg-avatar">
              {m.from === "bot" ? <Bot size={14} /> : <User size={14} />}
            </div>
            <div className="chatbot-msg-text">{m.text}</div>
          </div>
        ))}
      </div>
      <form className="chatbot-input" onSubmit={send}>
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="输入您的问题..." />
        <button type="submit" disabled={!input.trim()}><Send size={16} /></button>
      </form>
    </div>
  );
}
