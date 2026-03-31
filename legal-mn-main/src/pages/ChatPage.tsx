import { useState } from "react";
import { Scale, Send, Plus, MessageSquare, BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import DisclaimerBanner from "@/components/DisclaimerBanner";
import ReferencePanel from "@/components/ReferencePanel";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface CaseHistory {
  id: string;
  title: string;
  date: string;
}

const sampleCases: CaseHistory[] = [
  { id: "1", title: "Үл хөдлөх хөрөнгийн маргаан – Улаанбаатар", date: "2026-03-15" },
  { id: "2", title: "Хөдөлмөрийн гэрээ цуцлалт", date: "2026-03-14" },
  { id: "3", title: "Гэрээний зөрчлийн дүн шинжилгээ", date: "2026-03-12" },
];

const sampleReferences = [
  {
    id: "1",
    code: "Эрүүгийн хууль",
    article: "17.1 зүйл",
    title: "Эд хөрөнгөд учруулсан хохирлын хариуцлага",
    excerpt: "Бусдын эд хөрөнгийг санаатайгаар устгасан, эвдсэн этгээдэд торгууль, олон нийтэд тустай ажил хийлгэх, эсхүл хоёр жил хүртэл хугацаагаар хорих ял шийтгэнэ.",
  },
  {
    id: "2",
    code: "Иргэний хууль",
    article: "228 зүйл",
    title: "Хохирлоос үүсэх үүрэг",
    excerpt: "Бусдын биед болон эд хөрөнгөд хууль бусаар хохирол учруулсан этгээд тухайн хохирлыг бүрэн нөхөн төлнө.",
  },
  {
    id: "3",
    code: "Иргэний хууль",
    article: "232 зүйл",
    title: "Сэтгэл санааны хохирлын нөхөн төлбөр",
    excerpt: "Хувь хүний эд хөрөнгийн бус эрх нь зөрчигдсөн иргэн эд хөрөнгийн хохирлоос гадна сэтгэл санааны хохирлын нөхөн төлбөр нэхэмжлэх эрхтэй.",
  },
];

const ChatPage = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Хуулийн Оюун AI-д тавтай морил. Би Монгол Улсын хууль тогтоомжийн дагуу эрх зүйн хэргийг шинжлэхэд тань туслахад бэлэн байна. Эрх зүйн нөхцөл байдлаа тайлбарлана уу, би холбогдох дүн шинжилгээ болон хуулийн заалтуудыг өгөх болно.\n\nТа дараах асуудлуудаар асууж болно:\n- Эрүүгийн эрх зүйн асуудлууд\n- Иргэний маргаанууд\n- Гэрээний асуудлууд\n- Үл хөдлөх хөрөнгийн эрх зүй\n- Хөдөлмөрийн эрх зүй",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [refPanelOpen, setRefPanelOpen] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [activeCase, setActiveCase] = useState<string>("1");

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    setTimeout(() => {
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `Таны тайлбарт үндэслэн, энэ нь Монгол Улсын Иргэний хуулийн 228-232 зүйлийн хохирлоос үүсэх үүргийн заалтуудтай холбоотой байна.\n\n**Гол дүн шинжилгээ:**\n\n1. **Хамаарах хууль:** Монгол Улсын Иргэний хууль нь эд хөрөнгө болон гэрээний үүрэгтэй холбоотой иргэний маргааныг зохицуулдаг.\n\n2. **Холбогдох зүйл заалтууд:** 228 зүйл (Хохирлоос үүсэх үүрэг) ба 232 зүйл (Сэтгэл санааны хохирлын нөхөн төлбөр) нь хамгийн их хамааралтай.\n\n3. **Зөвлөмж:** Хохирлын бүх нотлох баримтыг баримтжуулж, албан ёсны ажиллагааны хувьд зөвшөөрөл бүхий өмгөөлөгчтэй зөвлөлдөнө үү.\n\nБаруун талын самбарт холбогдох хуулийн заалтуудыг ачааллаа.`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="flex h-screen flex-col bg-background">
      {/* Дээд хэсэг */}
      <header className="flex h-14 items-center justify-between border-b bg-card px-4">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="h-8 w-8"
          >
            {sidebarOpen ? <ChevronLeft className="h-4 w-4" /> : <MessageSquare className="h-4 w-4" />}
          </Button>
          <Link to="/" className="flex items-center gap-2">
            <Scale className="h-5 w-5 text-primary" />
            <span className="font-semibold text-foreground">Хуулийн Оюун AI</span>
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setRefPanelOpen(!refPanelOpen)}
            className="hidden md:inline-flex"
          >
            <BookOpen className="mr-1 h-4 w-4" />
            Заалтууд
          </Button>
          <Link to="/dashboard">
            <Button variant="outline" size="sm">Хуульчийн самбар</Button>
          </Link>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Хажуу самбар – Түүх */}
        {sidebarOpen && (
          <aside className="flex w-64 flex-col border-r bg-card">
            <div className="flex items-center justify-between border-b px-4 py-3">
              <span className="text-sm font-medium text-foreground">Түүх</span>
              <Button variant="ghost" size="icon" className="h-7 w-7" title="Шинэ яриа эхлүүлэх">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto p-2">
              {sampleCases.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActiveCase(c.id)}
                  className={`mb-1 flex w-full items-start gap-2 rounded-md px-3 py-2.5 text-left text-sm transition-colors ${
                    activeCase === c.id
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground hover:bg-muted/50"
                  }`}
                >
                  <MessageSquare className="mt-0.5 h-4 w-4 shrink-0" />
                  <div className="min-w-0">
                    <div className="truncate font-medium">{c.title}</div>
                    <div className="text-xs text-muted-foreground">{c.date}</div>
                  </div>
                </button>
              ))}
            </div>
          </aside>
        )}

        {/* Чат хэсэг */}
        <main className="flex flex-1 flex-col">
          <div className="flex-1 overflow-y-auto px-4 py-6">
            <div className="mx-auto max-w-3xl space-y-6">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-md px-4 py-3 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "border bg-card text-card-foreground"
                    }`}
                  >
                    <div className="whitespace-pre-wrap">{msg.content}</div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="rounded-md border bg-card px-4 py-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 animate-pulse rounded-full bg-accent" />
                      Таны хэргийг шинжилж байна...
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Оролт */}
          <div className="border-t bg-card px-4 py-4">
            <div className="mx-auto flex max-w-3xl items-end gap-3">
              <div className="flex-1">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder="Болсон явдлаа энд дэлгэрэнгүй бичнэ үү..."
                  rows={1}
                  className="w-full resize-none rounded-md border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <Button onClick={handleSend} disabled={!input.trim() || isLoading} size="icon" className="h-10 w-10 shrink-0">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </main>

        {/* Хуулийн заалтын самбар */}
        {refPanelOpen && (
          <ReferencePanel references={sampleReferences} onClose={() => setRefPanelOpen(false)} />
        )}
      </div>

      <DisclaimerBanner />
    </div>
  );
};

export default ChatPage;
