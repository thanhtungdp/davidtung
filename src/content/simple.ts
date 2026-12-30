import type { Locale } from "@/i18n/config";

/** Install facts come from the Simple repo (README + install.sh). Keep them in sync. */
export const simpleRepo = "https://github.com/thanhtungdp/bot-simple-hermes";
const installGuide = `${simpleRepo}#install-on-your-server`;
const hermesGuide = `${simpleRepo}/blob/main/docs/hermes.md`;

const commands = (domain: string) => `git clone ${simpleRepo}.git /opt/simple
sudo /opt/simple/install.sh --domain ${domain} --prebuilt`;

type Shot = { src: string; alt: string; title: string; body: string };

export type SimplePage = {
  titleA: string;
  titleHighlight: string;
  titleB: string;
  lede: string;
  install: string;
  book: string;
  heroAlt: string;
  pillars: { title: string; body: string }[];
  replaceTitle: string;
  replaceBody: string;
  replaced: string[];
  shotsTitle: string;
  shotsLede: string;
  shots: Shot[];
  themesTitle: string;
  themesBody: string;
  themesAlt: string;
  installTitle: string;
  installLede: string;
  needs: { label: string; value: string }[];
  agentTitle: string;
  agentBody: string;
  agentPrompt: string;
  agentNote: string;
  manualTitle: string;
  manualBody: string;
  manualCommands: string;
  manualNote: string;
  copy: string;
  copied: string;
  repo: string;
};

const img = (name: string, locale: Locale) => `/simple/${name}-${locale}.webp`;

export const simplePage: Record<Locale, SimplePage> = {
  vi: {
    titleA: "Nơi người và",
    titleHighlight: "AI Agent",
    titleB: "làm việc cạnh nhau.",
    lede: "Simple là một nơi làm việc chung cho người và nhân viên số Hermes. Một ứng dụng thay cho Slack, Teams, Zalo, WhatsApp, GrokBot, Airtable và NocoDB, dành cho đội ngũ hiện đại và công ty một người.",
    install: "Cài lên máy chủ của bạn",
    book: "Đặt lịch tư vấn",
    heroAlt: "Nhóm chat nơi bot gửi bảng báo giá, và điện thoại hiện bot xin duyệt",
    pillars: [
      { title: "Bot là thành viên", body: "Có tên, có mặt, có việc. Ai cũng gọi được bằng @, cả nhóm cùng thấy bot làm và cùng nhận kết quả." },
      { title: "Người quyết định", body: "Bot dừng lại trước việc rủi ro. Chỉ người được giao mới duyệt được, bot không tự cấp quyền cho mình." },
      { title: "Dữ liệu ở máy chủ của bạn", body: "Tin nhắn, tệp và bảng dữ liệu nằm trên máy chủ riêng. Không tính tiền theo đầu người." },
    ],
    replaceTitle: "Một ứng dụng thay cho cả chồng công cụ.",
    replaceBody: "Chat nhóm, gọi điện, bảng dữ liệu, biểu mẫu và tự động hóa ở cùng một chỗ. Đội ngũ nhắn tin như trước, AI làm thêm phần việc.",
    replaced: ["Slack", "Teams", "Zalo", "WhatsApp", "GrokBot", "Airtable", "NocoDB"],
    shotsTitle: "Giao việc trong nhóm chat, nhận về tệp dùng được ngay.",
    shotsLede: "Gửi một tin nhắn. Bot làm việc, hỏi trước khi làm điều rủi ro, rồi trả về tệp, con số, việc đã xong.",
    shots: [
      { src: img("approve", "vi"), alt: "Bot dừng lại xin duyệt trước khi gửi đơn mua hàng", title: "Xin duyệt trước việc rủi ro", body: "Bot hỏi trước khi gửi, trả tiền hay xóa. Chỉ đúng người mới bấm duyệt được." },
      { src: img("files", "vi"), alt: "Bảng tính do bot làm, mở ngay trong chat", title: "Tệp xem ngay trong chat", body: "Excel, PDF, ảnh, âm thanh, video mở luôn, không phải tải về." },
      { src: img("screen", "vi"), alt: "Xem màn hình riêng của bot và cầm chuột giúp bot", title: "Xem bot làm việc", body: "Xem màn hình của bot trực tiếp, cầm chuột khi bot cần giúp rồi trả lại." },
      { src: img("data-bot", "vi"), alt: "Bot trả lời câu hỏi trong bình luận của một đơn hàng", title: "Bảng dữ liệu kiểu Airtable", body: "Bảng, liên kết, công thức, Kanban, lịch, bản đồ. Gắn @bot vào một dòng để hỏi hoặc cập nhật." },
      { src: img("call", "vi"), alt: "Gọi thoại với bot", title: "Gọi thoại với bot", body: "Nói như gọi điện, cuộc gọi được lưu lại thành tin nhắn." },
      { src: img("topics", "vi"), alt: "Một nhóm chia thành nhiều chủ đề", title: "Chủ đề, trả lời nhanh, ghim", body: "Chia nhóm thành chủ đề như Telegram, vuốt để trả lời, bảng ghim cho cả nhóm." },
    ],
    themesTitle: "Nhìn là quen, không phải học lại.",
    themesBody: "Chín giao diện theo kiểu Zalo, Messenger, WhatsApp, Telegram. Mỗi người chọn kiểu mình quen, dùng trên web, điện thoại và máy tính bảng.",
    themesAlt: "Chín giao diện của Simple",
    installTitle: "Chỉ cần một máy chủ đám mây là chạy.",
    installLede: "Simple là mã nguồn mở, cài bằng một lệnh lên máy chủ của bạn. Dán đoạn bên dưới cho AI Agent (Claude Code, Codex, Cursor hoặc Hermes) đang mở trên máy chủ, nó tự làm phần còn lại.",
    needs: [
      { label: "Máy chủ", value: "VPS Linux, chip Intel, AMD hoặc ARM" },
      { label: "Bộ nhớ", value: "Từ 2 GB" },
      { label: "Phần mềm", value: "Docker có Compose v2" },
      { label: "Tên miền", value: "Không bắt buộc. Chưa có thì dùng địa chỉ thử theo IP" },
    ],
    agentTitle: "Dán cho AI Agent",
    agentBody: "Mở AI Agent ngay trên máy chủ, dán đoạn này và trả lời câu hỏi đầu tiên.",
    agentPrompt: `Cài Simple lên máy chủ này. Simple là ứng dụng chat cho người và AI Agent Hermes.

Đọc hướng dẫn này trước và làm đúng theo: ${installGuide}

Hỏi tôi một điều và chờ tôi trả lời rồi mới làm: tên miền nào dùng cho Simple, đã trỏ về IP của máy này chưa? Nếu tôi chưa có tên miền, chạy lệnh cài không có --domain, bộ cài sẽ tự dùng địa chỉ thử dạng IP.sslip.io.

Quy tắc:
- Hỏi tôi trước khi cài Docker, đổi tường lửa, Nginx, Caddy hay bất cứ thứ gì đang chạy.
- Không in mật khẩu, khóa hay nội dung file .env.
- Nếu /opt/simple đã có thì không xóa. Chạy lại lệnh cài là cập nhật bản mới, dữ liệu giữ nguyên.

Các bước:
1. Kiểm tra máy: Linux, bộ nhớ từ 2 GB, có git, openssl, Docker với Compose v2, cổng 80 và 443 còn trống. Báo tôi những gì thấy.
2. Thiếu Docker thì xin phép tôi rồi cài theo hướng dẫn chính thức tại https://docs.docker.com/engine/install/
3. Nếu cổng 80 hoặc 443 đã có Nginx hay Caddy: hỏi tôi, rồi thêm --behind-proxy và trỏ tên miền vào 127.0.0.1:8080 như phần "Already running Nginx or Caddy" trong hướng dẫn.
4. Cài bằng bản dựng sẵn:
   git clone ${simpleRepo}.git /opt/simple
   sudo /opt/simple/install.sh --domain <TÊN_MIỀN> --prebuilt
5. Nếu lệnh báo lỗi, xem nhật ký bằng: cd /opt/simple && sudo docker compose logs --tail 50, sửa rồi chạy lại.

Khi xong, chỉ trả lời tôi: địa chỉ Simple, link tạo tài khoản chủ sở hữu mà bộ cài in ra (chỉ dùng được một lần), và những gì đã thay đổi trên máy. Nhắc tôi vào Cài đặt để nối Hermes. Nếu tôi chưa có Hermes, hướng dẫn cài ở đây: ${hermesGuide}`,
    agentNote: "AI Agent sẽ chạy lệnh trên máy chủ. Đọc từng lệnh trước khi cho phép, và đừng dán mật khẩu hay khóa API vào khung chat của nó.",
    manualTitle: "Hoặc tự chạy hai lệnh",
    manualBody: "Đổi chat.congty.vn thành tên miền đã trỏ về máy chủ. Chưa có tên miền thì bỏ cả phần --domain chat.congty.vn.",
    manualCommands: commands("chat.congty.vn"),
    manualNote: "Lệnh tự tạo khóa, xin HTTPS, khởi động mọi thứ rồi in ra link tạo tài khoản chủ sở hữu. Sao lưu tự chạy mỗi đêm, cập nhật bằng một nút trong Cài đặt.",
    copy: "Sao chép",
    copied: "Đã chép",
    repo: "Xem mã nguồn",
  },
  en: {
    titleA: "Where people and",
    titleHighlight: "AI agents",
    titleB: "work side by side.",
    lede: "Simple is one workspace for people and Hermes AI agents. One app to replace Slack, Teams, Zalo, WhatsApp, GrokBot, Airtable and NocoDB, built for modern teams and one-person companies.",
    install: "Install on your server",
    book: "Book a call",
    heroAlt: "A group chat where a bot delivers a quote, and a phone showing the bot asking for approval",
    pillars: [
      { title: "A bot is a member", body: "It has a name, a face and a job. Anyone can call it with @, and the whole group sees the work and the result." },
      { title: "People decide", body: "Bots stop before anything risky. Only the right people can approve, and a bot never grants itself access." },
      { title: "Your server, your data", body: "Messages, files and tables live on your own server. Nothing is billed per person." },
    ],
    replaceTitle: "One app instead of a stack of tools.",
    replaceBody: "Group chat, calls, data tables, forms and automations in one place. Your team messages as before, and AI does the extra work.",
    replaced: ["Slack", "Teams", "Zalo", "WhatsApp", "GrokBot", "Airtable", "NocoDB"],
    shotsTitle: "Brief the bot in the group chat. Get back a file you can use.",
    shotsLede: "Send one message. The bot does the work, asks before anything risky, and hands back files, numbers and finished work.",
    shots: [
      { src: img("approve", "en"), alt: "A bot stops and asks before it sends a purchase order", title: "Approval before risky steps", body: "The bot asks before it sends, pays or deletes. Only the right people can approve." },
      { src: img("files", "en"), alt: "A spreadsheet made by a bot, open inside the chat", title: "Files open in the chat", body: "Excel, PDF, images, audio and video open right there, no download." },
      { src: img("screen", "en"), alt: "Watching the bot’s own desktop live and taking the mouse", title: "Watch the bot work", body: "See the bot’s screen live, take the mouse when it needs help, then hand it back." },
      { src: img("data-bot", "en"), alt: "A bot answers a question in the comments of an order", title: "Airtable-style data tables", body: "Tables, links, formulas, Kanban, calendar and map. Tag @bot on a row to ask or update." },
      { src: img("call", "en"), alt: "A voice call with a bot", title: "Voice calls with bots", body: "Talk like on the phone, and the call is kept as messages." },
      { src: img("topics", "en"), alt: "One group split into topics", title: "Topics, swipe to reply, pins", body: "Split a group into topics like Telegram, swipe to reply, and a shared board of pins." },
    ],
    themesTitle: "Familiar at first sight.",
    themesBody: "Nine themes in the style of Zalo, Messenger, WhatsApp and Telegram. Everyone picks their own, on web, phone and tablet.",
    themesAlt: "The nine Simple themes",
    installTitle: "All you need is a cloud server.",
    installLede: "Simple is open source and installs with one command on your own server. Paste the text below into an AI agent (Claude Code, Codex, Cursor or Hermes) running on that server, and it does the rest.",
    needs: [
      { label: "Server", value: "Linux VPS, Intel, AMD or ARM" },
      { label: "Memory", value: "2 GB or more" },
      { label: "Software", value: "Docker with Compose v2" },
      { label: "Domain", value: "Optional. Without one you get a test address from the IP" },
    ],
    agentTitle: "Paste into your AI agent",
    agentBody: "Open an AI agent on the server, paste this, and answer its first question.",
    agentPrompt: `Install Simple on this server. Simple is a chat app for people and Hermes AI agents.

Read this guide first and follow it exactly: ${installGuide}

Ask me one thing and wait for my answer before you start: which domain is for Simple, and does it already point to this machine's IP? If I have no domain, run the installer without --domain and it will use a test address like IP.sslip.io.

Hard rules:
- Ask me before installing Docker or changing the firewall, Nginx, Caddy or anything already running.
- Never print passwords, keys or the contents of .env files.
- If /opt/simple already exists, do not delete it. Running the installer again updates Simple and keeps the data.

What to do:
1. Check the machine: Linux, 2 GB of memory or more, git, openssl, Docker with Compose v2, and whether ports 80 and 443 are free. Tell me what you found.
2. If Docker is missing, ask me, then install it from the official guide at https://docs.docker.com/engine/install/
3. If Nginx or Caddy already uses port 80 or 443: ask me, then add --behind-proxy and point the domain at 127.0.0.1:8080 as in "Already running Nginx or Caddy" in the guide.
4. Install with the ready-made images:
   git clone ${simpleRepo}.git /opt/simple
   sudo /opt/simple/install.sh --domain <DOMAIN> --prebuilt
5. If it fails, read the logs with: cd /opt/simple && sudo docker compose logs --tail 50, fix the cause and run it again.

When you finish, reply only with: the Simple address, the one-time owner sign-up link the installer printed, and what you changed on the machine. Remind me to open Settings and connect Hermes. If I have no Hermes yet, the guide is here: ${hermesGuide}`,
    agentNote: "The agent runs commands on your server. Read each command before you allow it, and never paste passwords or API keys into its chat.",
    manualTitle: "Or run two commands yourself",
    manualBody: "Replace chat.example.com with a domain that points to the server. No domain yet? Drop --domain chat.example.com entirely.",
    manualCommands: commands("chat.example.com"),
    manualNote: "It creates the keys, sets up HTTPS, starts everything and prints a link for the owner account. Backups run every night, and updates are one button in Settings.",
    copy: "Copy",
    copied: "Copied",
    repo: "View source",
  },
};
