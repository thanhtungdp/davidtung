import type { Locale } from "@/i18n/config";

/** Install facts come from the Simple repo (README + install.sh). Keep them in sync. */
export const simpleRepo = "https://github.com/thanhtungdp/bot-simple-hermes";
const guides = {
  vi: { install: `${simpleRepo}/blob/main/README.vi.md#cài-lên-máy-chủ`, hermes: `${simpleRepo}/blob/main/docs/hermes.vi.md` },
  en: { install: `${simpleRepo}#install-on-your-server`, hermes: `${simpleRepo}/blob/main/docs/hermes.md` },
};

const commands = (domain: string) => `git clone ${simpleRepo}.git /opt/simple
sudo /opt/simple/install.sh --domain ${domain} --prebuilt`;

type Shot = { src: string; alt: string; title: string; body: string };

export type UseCase = {
  key: "services" | "farm" | "rice" | "bakery" | "agency" | "distribution" | "install";
  industry: string;
  teaser: string;
  bot: { name: string; color: "orange" | "teal" | "pink" | "violet" | "blue" | "green"; shape: "round" | "square" | "hex" };
  asker: string;
  ask: string;
  steps: string[];
  result: string;
  file?: string;
  approval?: string;
};

export type UseCaseCopy = {
  title: string;
  lede: string;
  open: string;
  working: string;
  done: string;
  approve: string;
  reject: string;
  replay: string;
  close: string;
  waiting: string;
  cases: UseCase[];
};

export type OrgSeat = { role: string; holder: string; bot?: boolean };
export type OrgDept = { name: string; tint: "sky" | "orange" | "mint" | "lilac" | "butter"; seats: OrgSeat[] };
export type OrgChartCopy = { live: string; draft: string; person: string; bot: string; message: string; call: string; top: OrgDept; departments: OrgDept[] };

export type SimplePage = {
  badge: string;
  titleA: string;
  titleHighlight: string;
  titleB: string;
  lede: string;
  install: string;
  book: string;
  heroAlt: string;
  videoTitle: string;
  pillars: { title: string; body: string }[];
  replaceTitle: string;
  replaceBody: string;
  replaced: string[];
  shotsTitle: string;
  shotsLede: string;
  shots: Shot[];
  useCases: UseCaseCopy;
  orgTitle: string;
  orgBody: string;
  org: OrgChartCopy;
  themesTitle: string;
  themesBody: string;
  themesAlt: string;
  docsTitle: string;
  docsLede: string;
  docs: { title: string; body: string; href: string; cover: string; meta: string }[];
  download: string;
  installTitle: string;
  installLede: string;
  needs: { label: string; value: string }[];
  agentTitle: string;
  agentBody: string;
  agentOptions: { label: string; hint: string; prompt: string }[];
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
    badge: "Mã nguồn mở cho người dùng Hermes Agent",
    titleA: "Nơi người và",
    titleHighlight: "AI Agent",
    titleB: "làm việc cạnh nhau.",
    lede: "Simple là mã nguồn mở, dành cho những ai đang dùng Hermes Agent. Người và nhân viên số Hermes làm việc chung một chỗ. Một ứng dụng thay cho Slack, Teams, Zalo, WhatsApp, GrokBot, Airtable và NocoDB, dành cho đội ngũ hiện đại và công ty một người.",
    install: "Cài lên máy chủ của bạn",
    book: "Đặt lịch tư vấn",
    heroAlt: "Nhóm chat nơi bot gửi bảng báo giá, và điện thoại hiện bot xin duyệt",
    videoTitle: "Xem Simple trong 40 giây.",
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
    useCases: {
      title: "Mỗi ngành một kiểu bot. Bấm để xem bot làm.",
      lede: "Simple có sẵn mẫu bảng dữ liệu cho từng ngành. Chọn một ngành để xem bot nhận việc, làm từng bước và trả kết quả.",
      open: "Xem bot làm",
      working: "Đang làm",
      done: "Xong",
      approve: "Duyệt",
      reject: "Sửa lại",
      replay: "Xem lại",
      close: "Đóng",
      waiting: "Chờ duyệt",
      cases: [
        { key: "services", industry: "Dịch vụ B2B", teaser: "Báo giá gói dịch vụ trong một phút.", bot: { name: "Bot Báo Giá", color: "orange", shape: "square" }, asker: "Lan Anh", ask: "@Báo Giá làm báo giá gói bảo trì 12 tháng cho Công ty An Phát", steps: ["Đọc bảng Khách hàng: An Phát là khách quen", "Lấy bảng giá gói bảo trì", "Tính giảm giá khách quen", "Soạn file báo giá"], result: "Báo giá gói bảo trì 12 tháng cho An Phát đã xong.", file: "Bao-gia-An-Phat.xlsx", approval: "Gửi báo giá này cho An Phát?" },
        { key: "farm", industry: "Nông sản", teaser: "Tổng sản lượng thu mua và giá bình quân mỗi ngày.", bot: { name: "Bot Thu Mua", color: "green", shape: "round" }, asker: "Quân", ask: "@Thu Mua hôm nay nhập bao nhiêu sầu riêng, giá bình quân bao nhiêu?", steps: ["Đọc phiếu nhập hôm nay", "Cộng sản lượng theo nhà vườn", "Tính giá bình quân", "So với hôm qua"], result: "Hôm nay nhập 4,2 tấn, giá bình quân 62.000 đ/kg, tăng 3 tấn so với hôm qua.", file: "Thu-mua-30-12.xlsx" },
        { key: "rice", industry: "Xay xát gạo", teaser: "Biết ngay còn đủ hàng giao đơn lớn hay không.", bot: { name: "Bot Kho Hàng", color: "violet", shape: "hex" }, asker: "Hùng", ask: "@Kho Hàng còn đủ gạo ST25 để giao đơn 20 tấn tuần sau không?", steps: ["Đọc tồn kho ST25", "Trừ các đơn đang chờ giao", "Thấy thiếu 3 tấn", "Xem lịch xay của xưởng"], result: "Thiếu 3 tấn. Em đề xuất xay thêm ca tối thứ Năm.", approval: "Thêm ca xay tối thứ Năm?" },
        { key: "bakery", industry: "Tiệm bánh", teaser: "Gom đơn bánh và lên lịch cho bếp.", bot: { name: "Bot Đặt Hàng", color: "pink", shape: "round" }, asker: "Tâm", ask: "@Đặt Hàng gom đơn bánh sinh nhật giao ngày mai", steps: ["Đọc đơn từ biểu mẫu đặt bánh", "Nhóm theo giờ giao", "Tính bột, kem cần dùng", "Lên lịch làm bánh cho bếp"], result: "Ngày mai có 18 đơn. Lịch bếp bắt đầu lúc 6 giờ sáng.", file: "Lich-bep-31-12.pdf" },
        { key: "agency", industry: "Agency", teaser: "Lên lịch đăng bài và gửi khách duyệt.", bot: { name: "Bot Nội Dung", color: "blue", shape: "square" }, asker: "Hạnh", ask: "@Nội Dung lên lịch đăng bài tuần sau cho khách Minh Long", steps: ["Đọc brief của Minh Long", "Lấy lịch chiến dịch tháng 1", "Viết 5 bài nháp", "Ghép thành lịch đăng"], result: "Lịch đăng 5 bài tuần sau đã xong.", file: "Lich-dang-Minh-Long.xlsx", approval: "Gửi lịch này cho Minh Long duyệt?" },
        { key: "distribution", industry: "Phân phối", teaser: "Nhắc công nợ quá hạn, đúng đại lý, đúng số.", bot: { name: "Bot Công Nợ", color: "teal", shape: "round" }, asker: "Minh Anh", ask: "@Công Nợ đại lý nào quá hạn trên 30 ngày?", steps: ["Đọc bảng công nợ", "Lọc quá hạn trên 30 ngày", "Soạn tin nhắc cho từng đại lý"], result: "Có 7 đại lý quá hạn. Em đã soạn sẵn 7 tin nhắc.", approval: "Gửi 7 tin nhắc công nợ?" },
        { key: "install", industry: "Lắp đặt", teaser: "Xếp lịch thợ theo khu vực trong vài giây.", bot: { name: "Bot Điều Phối", color: "orange", shape: "hex" }, asker: "Lan Anh", ask: "@Điều Phối xếp lịch lắp máy lạnh ngày mai", steps: ["Đọc đơn cần lắp ngày mai", "Xem thợ rảnh theo khu vực", "Xếp tuyến đi ngắn nhất", "Soạn tin báo thợ và khách"], result: "12 điểm lắp, chia cho 4 thợ, mỗi thợ một tuyến.", file: "Lich-lap-31-12.xlsx", approval: "Gửi lịch cho thợ và khách?" },
      ],
    },
    orgTitle: "Sơ đồ đội ngũ: người và bot trên cùng một sơ đồ.",
    orgBody: "Vẽ bộ phận, đặt ghế cho người và cho bot. Bấm vào ai đang ngồi ghế là nhắn hoặc gọi được ngay. Sửa trên bản nháp, xong mới áp dụng cho cả công ty.",
    org: {
      live: "Đang dùng",
      draft: "Bản nháp",
      person: "Người",
      bot: "Bot",
      message: "Nhắn",
      call: "Gọi",
      top: { name: "Ban điều hành", tint: "butter", seats: [{ role: "Giám đốc", holder: "Minh Anh" }, { role: "Bản tin sáng", holder: "Bot Trợ Lý", bot: true }] },
      departments: [
        { name: "Kinh doanh", tint: "sky", seats: [{ role: "Trưởng kinh doanh", holder: "Lan" }, { role: "Bán hàng", holder: "Quân" }, { role: "Báo giá", holder: "Bot Báo Giá", bot: true }] },
        { name: "Sản xuất", tint: "orange", seats: [{ role: "Trưởng sản xuất", holder: "Hùng" }, { role: "Kế hoạch sản xuất", holder: "Bot Kế Hoạch", bot: true }] },
        { name: "Kho", tint: "mint", seats: [{ role: "Trưởng kho", holder: "Tâm" }, { role: "Tồn kho, phiếu kho", holder: "Bot Kho Hàng", bot: true }] },
        { name: "Tài chính và Hành chính", tint: "lilac", seats: [{ role: "Kế toán trưởng", holder: "Hạnh" }, { role: "Tiền vào, công nợ", holder: "Bot Kế Toán", bot: true }] },
      ],
    },
    themesTitle: "Nhìn là quen, không phải học lại.",
    themesBody: "Chín giao diện theo kiểu Zalo, Messenger, WhatsApp, Telegram. Mỗi người chọn kiểu mình quen, dùng trên web, điện thoại và máy tính bảng.",
    themesAlt: "Chín giao diện của Simple",
    docsTitle: "Hai tài liệu để bắt đầu.",
    docsLede: "Tải về đọc trước, gửi cho đội trước khi triển khai.",
    docs: [
      { title: "Simple cho CEO", body: "Đồng nghiệp AI ngay trong nhóm chat: Simple làm gì, thay được gì, quyền và chi phí.", href: "/simple/Simple-cho-CEO-David-Tung.pdf", cover: "/simple/cover-ceo.webp", meta: "PDF · 11 trang" },
      { title: "Sổ tay triển khai Simple", body: "Từ cài đặt tới bot làm việc thật: 30 ngày, 7 bước cho đội triển khai.", href: "/simple/So-tay-trien-khai-Simple-David-Tung.pdf", cover: "/simple/cover-impl.webp", meta: "PDF · 11 trang" },
    ],
    download: "Tải PDF",
    installTitle: "Chỉ cần một máy chủ đám mây là chạy.",
    installLede: "Mã nguồn mở, cài bằng một lệnh lên máy chủ của bạn. Chọn đã có Hermes hay chưa, rồi dán đoạn gợi ý cho AI Agent (Claude Code, Codex, Cursor hoặc Hermes) đang mở trên máy chủ.",
    needs: [
      { label: "Máy chủ", value: "VPS Linux, chip Intel, AMD hoặc ARM" },
      { label: "Bộ nhớ", value: "Từ 2 GB" },
      { label: "Phần mềm", value: "Docker có Compose v2" },
      { label: "Tên miền", value: "Không bắt buộc. Chưa có thì dùng địa chỉ thử theo IP" },
    ],
    agentTitle: "Dán cho AI Agent",
    agentBody: "Hướng dẫn chi tiết đã nằm trong GitHub, nên đoạn gợi ý chỉ cần ngắn.",
    agentOptions: [
      {
        label: "Chưa có Hermes",
        hint: "Agent cài cả Simple và Hermes trên cùng máy, bật Webapp (dashboard) của Hermes rồi đưa bạn địa chỉ để nối.",
        prompt: `Cài Simple và Hermes Agent lên máy chủ này, rồi chuẩn bị để tôi nối hai bên.

Làm đúng theo hai hướng dẫn:
1. Simple: ${guides.vi.install}
2. Hermes, cách A (cùng máy với Simple), bật Webapp ở cổng 9120: ${guides.vi.hermes}

Trước khi làm, hỏi tôi tên miền cho Simple. Chưa có thì bỏ --domain để bộ cài dùng địa chỉ IP.sslip.io.
Hỏi tôi trước khi cài Docker hay đổi thứ đang chạy. Không in mật khẩu, khóa hay file .env. Khóa mô hình AI tôi tự gõ trong terminal.

Khi xong, chỉ trả lời: địa chỉ Simple, link tạo tài khoản chủ sở hữu, địa chỉ Hermes để dán vào Simple, tên đăng nhập và lệnh để tôi xem mật khẩu.`,
      },
      {
        label: "Đã có Hermes",
        hint: "Agent chỉ cài Simple. Xong thì bạn vào Cài đặt, Kết nối agent để nối Hermes đang chạy.",
        prompt: `Cài Simple lên máy chủ này, làm đúng theo hướng dẫn: ${guides.vi.install}

Hermes của tôi đã chạy sẵn, không cài lại và không sửa Hermes.
Trước khi làm, hỏi tôi tên miền cho Simple. Chưa có thì bỏ --domain để bộ cài dùng địa chỉ IP.sslip.io.
Hỏi tôi trước khi cài Docker hay đổi thứ đang chạy. Không in mật khẩu, khóa hay file .env.

Khi xong, chỉ trả lời: địa chỉ Simple, link tạo tài khoản chủ sở hữu, và những gì đã đổi trên máy.`,
      },
    ],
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
    badge: "Open source for Hermes Agent users",
    titleA: "Where people and",
    titleHighlight: "AI agents",
    titleB: "work side by side.",
    lede: "Simple is open source, built for anyone already running Hermes Agent. People and Hermes AI agents share one workspace. One app to replace Slack, Teams, Zalo, WhatsApp, GrokBot, Airtable and NocoDB, built for modern teams and one-person companies.",
    install: "Install on your server",
    book: "Book a call",
    heroAlt: "A group chat where a bot delivers a quote, and a phone showing the bot asking for approval",
    videoTitle: "See Simple in 40 seconds.",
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
    useCases: {
      title: "A bot for every trade. Tap to watch it work.",
      lede: "Simple comes with data templates for each industry. Pick one to watch a bot take the job, work step by step and hand back the result.",
      open: "Watch the bot",
      working: "Working",
      done: "Done",
      approve: "Approve",
      reject: "Send back",
      replay: "Replay",
      close: "Close",
      waiting: "Waiting for approval",
      cases: [
        { key: "services", industry: "B2B services", teaser: "A service quote in a minute.", bot: { name: "Quote Bot", color: "orange", shape: "square" }, asker: "Lan Anh", ask: "@Quote make a 12-month maintenance quote for An Phat Co.", steps: ["Read Customers: An Phat is a regular", "Get the maintenance price list", "Apply the regular-customer discount", "Write the quote file"], result: "The 12-month maintenance quote for An Phat is ready.", file: "Quote-An-Phat.xlsx", approval: "Send this quote to An Phat?" },
        { key: "farm", industry: "Farm produce", teaser: "Daily purchase volume and average price.", bot: { name: "Buying Bot", color: "green", shape: "round" }, asker: "Quân", ask: "@Buying how much durian came in today, at what average price?", steps: ["Read today's intake slips", "Add up volume by farm", "Work out the average price", "Compare with yesterday"], result: "4.2 tonnes today at 62,000 VND/kg on average, 3 tonnes more than yesterday.", file: "Buying-30-12.xlsx" },
        { key: "rice", industry: "Rice milling", teaser: "Know at once if stock covers a big order.", bot: { name: "Stock Bot", color: "violet", shape: "hex" }, asker: "Hùng", ask: "@Stock do we have enough ST25 rice for a 20-tonne order next week?", steps: ["Read ST25 stock", "Subtract orders waiting to ship", "Find a 3-tonne gap", "Check the mill schedule"], result: "We are 3 tonnes short. I suggest an extra evening shift on Thursday.", approval: "Add a Thursday evening milling shift?" },
        { key: "bakery", industry: "Bakery", teaser: "Gather cake orders and plan the kitchen.", bot: { name: "Orders Bot", color: "pink", shape: "round" }, asker: "Tâm", ask: "@Orders gather tomorrow's birthday cake orders", steps: ["Read orders from the order form", "Group them by delivery time", "Work out flour and cream needed", "Plan the kitchen schedule"], result: "18 orders tomorrow. The kitchen starts at 6 AM.", file: "Kitchen-31-12.pdf" },
        { key: "agency", industry: "Agency", teaser: "Plan next week's posts and send them for approval.", bot: { name: "Content Bot", color: "blue", shape: "square" }, asker: "Hạnh", ask: "@Content plan next week's posts for Minh Long", steps: ["Read Minh Long's brief", "Get the January campaign calendar", "Draft 5 posts", "Build the posting schedule"], result: "Next week's 5-post schedule is ready.", file: "Posts-Minh-Long.xlsx", approval: "Send this schedule to Minh Long for approval?" },
        { key: "distribution", industry: "Distribution", teaser: "Chase overdue dealers with the right amounts.", bot: { name: "Receivables Bot", color: "teal", shape: "round" }, asker: "Minh Anh", ask: "@Receivables which dealers are more than 30 days overdue?", steps: ["Read the receivables table", "Filter over 30 days overdue", "Draft a reminder for each dealer"], result: "7 dealers are overdue. I drafted 7 reminders.", approval: "Send the 7 payment reminders?" },
        { key: "install", industry: "Installation", teaser: "Schedule technicians by area in seconds.", bot: { name: "Dispatch Bot", color: "orange", shape: "hex" }, asker: "Lan Anh", ask: "@Dispatch schedule tomorrow's air-con installs", steps: ["Read tomorrow's install orders", "Check free technicians by area", "Plan the shortest routes", "Draft messages to technicians and customers"], result: "12 installs, split across 4 technicians, one route each.", file: "Installs-31-12.xlsx", approval: "Send the schedule to technicians and customers?" },
      ],
    },
    orgTitle: "Team chart: people and bots on one chart.",
    orgBody: "Draw departments and give seats to people and to bots. Tap whoever holds a seat to message or call them. Edit a draft, then publish it to the whole company.",
    org: {
      live: "Live",
      draft: "Draft",
      person: "Person",
      bot: "Bot",
      message: "Message",
      call: "Call",
      top: { name: "Leadership", tint: "butter", seats: [{ role: "CEO", holder: "Minh Anh" }, { role: "Morning briefing", holder: "Assistant Bot", bot: true }] },
      departments: [
        { name: "Sales", tint: "sky", seats: [{ role: "Head of sales", holder: "Lan" }, { role: "Sales", holder: "Quân" }, { role: "Quotes", holder: "Quote Bot", bot: true }] },
        { name: "Production", tint: "orange", seats: [{ role: "Head of production", holder: "Hùng" }, { role: "Production planning", holder: "Planning Bot", bot: true }] },
        { name: "Warehouse", tint: "mint", seats: [{ role: "Warehouse lead", holder: "Tâm" }, { role: "Stock and slips", holder: "Stock Bot", bot: true }] },
        { name: "Finance and Admin", tint: "lilac", seats: [{ role: "Chief accountant", holder: "Hạnh" }, { role: "Payments and receivables", holder: "Accounting Bot", bot: true }] },
      ],
    },
    themesTitle: "Familiar at first sight.",
    themesBody: "Nine themes in the style of Zalo, Messenger, WhatsApp and Telegram. Everyone picks their own, on web, phone and tablet.",
    themesAlt: "The nine Simple themes",
    docsTitle: "Two guides to get started.",
    docsLede: "Download them, read them first, and share them with your team before rollout. Both are in Vietnamese.",
    docs: [
      { title: "Simple for CEOs", body: "AI colleagues in the group chat: what Simple does, what it replaces, access and cost.", href: "/simple/Simple-cho-CEO-David-Tung.pdf", cover: "/simple/cover-ceo.webp", meta: "PDF · 11 pages · Vietnamese" },
      { title: "Simple rollout handbook", body: "From install to bots doing real work: 30 days, 7 steps for the rollout team.", href: "/simple/So-tay-trien-khai-Simple-David-Tung.pdf", cover: "/simple/cover-impl.webp", meta: "PDF · 11 pages · Vietnamese" },
    ],
    download: "Download PDF",
    installTitle: "All you need is a cloud server.",
    installLede: "Open source, installed with one command on your own server. Pick whether you already run Hermes, then paste the prompt into an AI agent (Claude Code, Codex, Cursor or Hermes) on that server.",
    needs: [
      { label: "Server", value: "Linux VPS, Intel, AMD or ARM" },
      { label: "Memory", value: "2 GB or more" },
      { label: "Software", value: "Docker with Compose v2" },
      { label: "Domain", value: "Optional. Without one you get a test address from the IP" },
    ],
    agentTitle: "Paste into your AI agent",
    agentBody: "The full steps live on GitHub, so the prompt stays short.",
    agentOptions: [
      {
        label: "No Hermes yet",
        hint: "The agent installs Simple and Hermes on the same machine, turns on the Hermes Webapp (dashboard) and gives you the address to connect.",
        prompt: `Install Simple and Hermes Agent on this server, and get them ready for me to connect.

Follow these two guides exactly:
1. Simple: ${guides.en.install}
2. Hermes, Option A (same machine as Simple), with the Webapp on port 9120: ${guides.en.hermes}

Before you start, ask me which domain is for Simple. If I have none, leave out --domain and the installer uses an IP.sslip.io address.
Ask me before installing Docker or changing anything already running. Never print passwords, keys or .env files. I type the AI model key in the terminal myself.

When you finish, reply only with: the Simple address, the owner sign-up link, the Hermes address to paste into Simple, the username, and the command to see the password.`,
      },
      {
        label: "I have Hermes",
        hint: "The agent installs Simple only. Then open Settings, Agent connections, and connect the Hermes you already run.",
        prompt: `Install Simple on this server, following this guide exactly: ${guides.en.install}

My Hermes already runs. Do not reinstall or change it.
Before you start, ask me which domain is for Simple. If I have none, leave out --domain and the installer uses an IP.sslip.io address.
Ask me before installing Docker or changing anything already running. Never print passwords, keys or .env files.

When you finish, reply only with: the Simple address, the owner sign-up link, and what you changed on the machine.`,
      },
    ],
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

/** Entry for the "Dự án" menu (desktop mega menu and mobile sheet). */
export const simpleNav: Record<Locale, { name: string; tag: string; summary: string; metric: string }> = {
  vi: { name: "Simple", tag: "Mã nguồn mở", summary: "Người và AI Agent Hermes làm việc trong cùng nhóm chat, trên máy chủ của bạn.", metric: "Cài bằng 1 lệnh" },
  en: { name: "Simple", tag: "Open source", summary: "People and Hermes AI agents work in one group chat, on your own server.", metric: "One-command install" },
};
