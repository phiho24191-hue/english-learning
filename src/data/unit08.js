const words = [
  [
    "assume",
    "/əˈsuːm/",
    "v.",
    "đảm nhận, cho rằng, giả định",
    [
      "assumption (n.) giả định",
      "assumed (adj.) được cho là",
      "undertake, take on · đảm nhận",
      "suppose · giả định",
    ],
    [
      "assume / take responsibility for",
      "assume the role of",
      "assume that + mệnh đề",
    ],
    [
      [
        "Harriet Trudeau will assume the position vacated by Mr. Zablonski.",
        "Harriet Trudeau sẽ đảm nhận vị trí mà ông Zablonski đã rời khỏi.",
      ],
      [
        "The company assumes customers will pay more for higher-quality products.",
        "Công ty cho rằng khách hàng sẽ trả nhiều hơn cho sản phẩm chất lượng cao hơn.",
      ],
    ],
    [
      "I assumed the client had approved the design.",
      "Tôi đã tưởng khách hàng duyệt thiết kế rồi.",
    ],
  ],
  [
    "emerge",
    "/ɪˈmɝːdʒ/",
    "v.",
    "xuất hiện, nổi lên",
    ["emergence (n.) sự xuất hiện", "emerging (adj.) mới nổi", "appear, arise"],
    [
      "emerge as a leader",
      "emerge from a crisis",
      "an emerging fashion designer · nhà thiết kế thời trang mới nổi",
    ],
    [
      [
        "Felton Building Co. has emerged as the industry leader in housing.",
        "Công ty xây dựng Felton đã vươn lên dẫn đầu ngành xây dựng nhà ở.",
      ],
    ],
    [
      "A new pattern emerged as we reviewed the data.",
      "Một quy luật mới xuất hiện khi chúng tôi xem lại dữ liệu.",
    ],
  ],
  [
    "observe",
    "/əbˈzɝːv/",
    "v.",
    "tuân thủ, quan sát, theo dõi",
    [
      "observance (n.) sự tuân thủ",
      "observation (n.) sự quan sát",
      "observant (adj.) tinh ý",
      "comply with, watch",
    ],
    [
      "observe safety regulations",
      "observe someone doing something",
      "observe a rule = comply with a rule",
    ],
    [
      [
        "The company observes strict standards regarding environmental protection.",
        "Công ty tuân thủ các tiêu chuẩn nghiêm ngặt về bảo vệ môi trường.",
      ],
      [
        "You are welcome to observe the shooting of the scenes.",
        "Bạn có thể đến quan sát quá trình quay các cảnh phim.",
      ],
      [
        "All staff must observe safety regulations when using work equipment.",
        "Mọi nhân viên phải tuân thủ quy định an toàn khi sử dụng thiết bị làm việc.",
      ],
    ],
    [
      "We observed five customers using the new checkout page.",
      "Chúng tôi quan sát năm khách hàng sử dụng trang thanh toán mới.",
    ],
  ],
  [
    "expose",
    "/ɪkˈspoʊz/",
    "v.",
    "để lộ, phơi bày, làm cho tiếp xúc",
    [
      "exposed (adj.) bị lộ, tiếp xúc",
      "exposure (n.) sự tiếp xúc, mức độ được công chúng biết đến",
      "reveal, uncover",
    ],
    [
      "expose A to B",
      "be exposed to moisture",
      "media exposure · mức độ xuất hiện trên truyền thông",
    ],
    [
      [
        "This ceiling light is not recommended for rooms exposed to moisture.",
        "Không nên dùng đèn trần này trong phòng có độ ẩm cao.",
      ],
    ],
    [
      "The review exposed a gap in our training plan.",
      "Buổi đánh giá cho thấy một thiếu sót trong kế hoạch đào tạo.",
    ],
  ],
  [
    "restrict",
    "/rɪˈstrɪkt/",
    "v.",
    "hạn chế, giới hạn",
    [
      "restriction (n.) sự hạn chế, quy định giới hạn",
      "restricted (adj.) bị giới hạn",
      "limit, confine",
    ],
    [
      "restrict access to something",
      "be restricted to members",
      "lift a restriction · dỡ bỏ hạn chế",
    ],
    [
      [
        "Access to the office building is restricted during evening hours.",
        "Việc ra vào tòa nhà văn phòng bị hạn chế vào buổi tối.",
      ],
    ],
    [
      "Access to this folder is restricted to the finance team.",
      "Chỉ nhóm tài chính được truy cập thư mục này.",
    ],
  ],
  [
    "finalize",
    "/ˈfaɪnəˌlaɪz/",
    "v.",
    "hoàn tất, chốt phương án",
    [
      "finalization (n.) việc hoàn tất",
      "final (adj.) cuối cùng, đã chốt",
      "final (n.) trận chung kết",
      "finally (adv.) cuối cùng",
      "complete, settle",
    ],
    ["finalize a proposal", "finalize a schedule", "make a final decision"],
    [
      [
        "I’ll provide you with a complete schedule once it is finalized.",
        "Tôi sẽ gửi bạn lịch trình đầy đủ ngay khi lịch được chốt.",
      ],
    ],
    [
      "We finalized the project budget yesterday.",
      "Hôm qua chúng tôi đã chốt ngân sách dự án.",
    ],
  ],
  [
    "argue",
    "/ˈɑrɡjuː/",
    "v.",
    "tranh luận, lập luận, cãi nhau",
    [
      "argument (n.) cuộc tranh luận, lập luận",
      "arguable (adj.) còn có thể tranh luận",
      "claim, debate",
    ],
    [
      "argue that + mệnh đề",
      "argue with someone about something",
      "argue for / against a plan",
    ],
    [
      [
        "Residents argue that the new shopping center is not financially sound.",
        "Người dân cho rằng trung tâm mua sắm mới không vững về tài chính.",
      ],
    ],
    [
      "The designer argued that a shorter form would be easier to use.",
      "Nhà thiết kế lập luận rằng biểu mẫu ngắn hơn sẽ dễ sử dụng hơn.",
    ],
  ],
  [
    "forward",
    "/ˈfɔrwɚd/",
    "v., adv.",
    "chuyển tiếp, thúc đẩy, về phía trước",
    [
      "forwarding (n.) việc chuyển tiếp",
      "forward-looking (adj.) có tầm nhìn",
      "send on, advance",
    ],
    [
      "forward a résumé to someone",
      "go / move forward with a plan",
      "look forward to doing something",
    ],
    [
      [
        "Interested parties should forward their résumés to hiring@capt.com.",
        "Người quan tâm nên gửi hồ sơ xin việc đến hiring@capt.com.",
      ],
      [
        "At a time that is convenient for you, I’d like to go forward with this interview.",
        "Tôi muốn tiến hành cuộc phỏng vấn này vào lúc bạn thấy thuận tiện.",
      ],
    ],
    [
      "Please forward the revised schedule to the client.",
      "Vui lòng chuyển lịch trình đã chỉnh sửa cho khách hàng.",
    ],
  ],
  [
    "insert",
    "/ɪnˈsɝːt/",
    "v.",
    "đặt vào, chèn, lắp vào",
    [
      "insertion (n.) sự chèn vào",
      "insert (n.) /ˈɪnsɝːt/ tờ đính kèm",
      "put in, add",
    ],
    ["insert A into B", "insert a row", "be inserted properly"],
    [
      [
        "Please check that the filter basket is inserted properly.",
        "Hãy kiểm tra xem giỏ lọc đã được lắp đúng chưa.",
      ],
    ],
    [
      "Insert a short summary before the first chart.",
      "Hãy chèn một đoạn tóm tắt ngắn trước biểu đồ đầu tiên.",
    ],
  ],
  [
    "speculate",
    "/ˈspekjəˌleɪt/",
    "v.",
    "suy đoán khi chưa có đủ thông tin",
    [
      "speculation (n.) sự suy đoán",
      "speculative (adj.) mang tính phỏng đoán",
      "guess, theorize",
    ],
    [
      "speculate about something",
      "speculate that + mệnh đề",
      "there is speculation that…",
    ],
    [
      [
        "Reporters speculated that Janggok Media would release its next film by year’s end.",
        "Các phóng viên suy đoán Janggok Media sẽ phát hành bộ phim tiếp theo chậm nhất vào cuối năm.",
      ],
    ],
    [
      "Let’s review the logs before we speculate about the cause.",
      "Hãy xem nhật ký hệ thống trước khi suy đoán nguyên nhân.",
    ],
  ],
  [
    "qualify",
    "/ˈkwɑːləˌfaɪ/",
    "v.",
    "đủ điều kiện, giúp ai đủ tư cách",
    [
      "qualification (n.) trình độ, chứng chỉ, điều kiện",
      "qualified (adj.) đủ năng lực hoặc điều kiện",
      "be eligible for",
    ],
    [
      "qualify for a bonus",
      "qualify as an instructor",
      "be qualified to do something",
    ],
    [
      [
        "The sales team must meet the annual target in order to qualify for bonuses.",
        "Đội ngũ bán hàng phải đạt chỉ tiêu năm để đủ điều kiện nhận thưởng.",
      ],
    ],
    [
      "Does this order qualify for free shipping?",
      "Đơn hàng này có đủ điều kiện giao miễn phí không?",
    ],
  ],
  [
    "surpass",
    "/sɚˈpæs/",
    "v.",
    "vượt qua, vượt trội hơn",
    [
      "surpassingly (adv.) vượt trội, hiếm dùng",
      "unsurpassed (adj.) chưa gì vượt qua được",
      "exceed, outperform",
    ],
    [
      "surpass initial expectations",
      "surpass a target",
      "unsurpassed quality · chất lượng hàng đầu",
    ],
    [
      [
        "Sales of compact cars have surpassed industry analysts’ predictions.",
        "Doanh số xe cỡ nhỏ đã vượt dự đoán của các nhà phân tích trong ngành.",
      ],
    ],
    [
      "The trial results surpassed our initial expectations.",
      "Kết quả thử nghiệm vượt kỳ vọng ban đầu của chúng tôi.",
    ],
  ],
  [
    "interfere",
    "/ˌɪntɚˈfɪr/",
    "v.",
    "gây trở ngại, can thiệp",
    [
      "interference (n.) sự can thiệp, nhiễu",
      "interfering (adj.) hay xen vào",
      "disrupt, hinder",
    ],
    [
      "interfere with operations",
      "interfere in someone’s affairs",
      "signal interference",
    ],
    [
      [
        "Travelers must not interfere with the airport’s daily operations.",
        "Hành khách không được cản trở hoạt động hằng ngày của sân bay.",
      ],
    ],
    [
      "Will the update interfere with our scheduled calls?",
      "Bản cập nhật có làm gián đoạn các cuộc gọi đã lên lịch không?",
    ],
  ],
  [
    "refer",
    "/rɪˈfɝː/",
    "v.",
    "tham khảo, đề cập, gọi là, chuyển đến",
    [
      "reference (n.) sự tham khảo, lời giới thiệu",
      "referral (n.) sự chuyển gửi, giới thiệu",
      "consult, mention",
    ],
    [
      "refer to a document",
      "refer to A as B",
      "refer a customer to a specialist",
    ],
    [
      [
        "Please refer to the informational binder on the desk in your guest room.",
        "Vui lòng xem tập tài liệu thông tin trên bàn trong phòng nghỉ của bạn.",
      ],
      [
        "Should I refer to you as Dr. Smith or Professor Smith?",
        "Tôi nên gọi thầy là Tiến sĩ Smith hay Giáo sư Smith?",
      ],
    ],
    [
      "Please refer to the latest guide before you submit the form.",
      "Hãy xem hướng dẫn mới nhất trước khi gửi biểu mẫu.",
    ],
  ],
  [
    "rely",
    "/rɪˈlaɪ/",
    "v.",
    "dựa vào, trông cậy vào",
    [
      "reliance (n.) sự phụ thuộc",
      "reliable (adj.) đáng tin cậy",
      "reliability (n.) độ tin cậy",
      "depend on, rest on",
    ],
    [
      "rely heavily on · phụ thuộc nhiều vào",
      "rely solely on · chỉ dựa vào",
      "rely on someone to do something",
      "Phân biệt reply /rɪˈplaɪ/ to · trả lời.",
    ],
    [
      [
        "Estway Theater’s advertising strategy relies on digital media.",
        "Chiến lược quảng cáo của Nhà hát Estway dựa vào truyền thông số.",
      ],
    ],
    [
      "We rely on customer feedback to improve the product.",
      "Chúng tôi dựa vào phản hồi khách hàng để cải tiến sản phẩm.",
    ],
  ],
  [
    "disregard",
    "/ˌdɪsrɪˈɡɑrd/",
    "v., n.",
    "bỏ qua, phớt lờ, sự coi nhẹ",
    [
      "regard (n.) sự quan tâm",
      "disregard (n.) sự xem nhẹ",
      "ignore, pay no attention to",
    ],
    [
      "disregard a notice",
      "show disregard for a rule",
      "disregard earlier instructions",
    ],
    [
      [
        "If you have recently renewed your membership, please disregard this notice.",
        "Nếu gần đây bạn đã gia hạn tư cách thành viên, vui lòng bỏ qua thông báo này.",
      ],
    ],
    [
      "Please disregard the first email and use the revised file.",
      "Vui lòng bỏ qua email đầu và dùng tệp đã sửa.",
    ],
  ],
  [
    "object",
    "/əbˈdʒekt/ (v.) · /ˈɑːbdʒekt/ (n.)",
    "v., n.",
    "phản đối, đồ vật, mục tiêu",
    [
      "objection (n.) sự phản đối",
      "objective (adj.) khách quan",
      "objective (n.) mục tiêu",
      "objectivity (n.) tính khách quan",
      "oppose, protest",
    ],
    ["object to a proposal", "object to doing something", "raise an objection"],
    [
      [
        "The president objected to several of the conditions listed in the contract.",
        "Chủ tịch phản đối một số điều kiện nêu trong hợp đồng.",
      ],
    ],
    [
      "The client objected to paying an extra fee.",
      "Khách hàng phản đối việc phải trả thêm phí.",
    ],
  ],
  [
    "summarize",
    "/ˈsʌməˌraɪz/",
    "v.",
    "tóm tắt, trình bày ý chính",
    ["summary (n.) bản tóm tắt", "in summary · tóm lại", "sum up, outline"],
    [
      "summarize the results",
      "summarize a report in one paragraph",
      "an executive summary",
    ],
    [
      [
        "This report summarizes the results of the survey.",
        "Báo cáo này tóm tắt kết quả khảo sát.",
      ],
    ],
    [
      "Could you summarize the main risks in three sentences?",
      "Bạn có thể tóm tắt các rủi ro chính trong ba câu không?",
    ],
  ],
  [
    "waive",
    "/weɪv/",
    "v.",
    "miễn một khoản phí, từ bỏ một quyền",
    [
      "waiver (n.) sự miễn trừ, văn bản từ bỏ quyền",
      "waived (adj.) được miễn",
      "give up, relinquish (a right)",
    ],
    [
      "waive a registration fee",
      "waive a requirement",
      "waive the right to something",
    ],
    [
      [
        "Registration fees were waived for those who volunteered to work.",
        "Những người tình nguyện làm việc đã được miễn phí đăng ký.",
      ],
    ],
    [
      "We waived the setup fee for our first ten clients.",
      "Chúng tôi đã miễn phí thiết lập cho mười khách hàng đầu tiên.",
    ],
  ],
  [
    "overhaul",
    "/ˌoʊvɚˈhɔl/",
    "v.",
    "đại tu, cải tổ toàn diện",
    [
      "overhaul (n.) /ˈoʊvɚˌhɔl/ đợt đại tu",
      "overhauled (adj.) đã được cải tổ",
      "revamp, renovate",
    ],
    ["overhaul a bridge", "overhaul a system", "a complete overhaul"],
    [
      [
        "The objective of the project is to overhaul bridges in need of repairs.",
        "Mục tiêu của dự án là đại tu các cây cầu cần sửa chữa.",
      ],
    ],
    [
      "We overhauled the entire checkout process last year.",
      "Năm ngoái chúng tôi cải tổ toàn bộ quy trình thanh toán.",
    ],
  ],
];
const artCaptions = [
  "Bàn giao trách nhiệm cho người đảm nhận vị trí mới.",
  "Mầm cây mới nổi lên khỏi mặt đất.",
  "Quan sát quá trình quay một cảnh phim.",
  "Bóng đèn trần tiếp xúc với hơi ẩm.",
  "Cổng ra vào chỉ mở cho người có thẻ.",
  "Đánh dấu hoàn tất lịch trình đã chốt.",
  "Hai bên tranh luận về hai ý kiến khác nhau.",
  "Chuyển tiếp email cho người nhận kế tiếp.",
  "Lắp giỏ lọc vào đúng khe.",
  "Dự đoán một xu hướng còn chưa chắc chắn.",
  "Đạt chỉ tiêu để đủ điều kiện nhận thưởng.",
  "Doanh số thực tế vượt đường dự báo.",
  "Nhiễu làm gián đoạn đường truyền.",
  "Mở tập tài liệu để tra cứu thông tin.",
  "Cây non dựa vào cọc đỡ.",
  "Bỏ qua thông báo cũ sau khi gia hạn.",
  "Giơ biển phản đối một điều khoản.",
  "Rút gọn một báo cáo dài thành ba ý chính.",
  "Phí đăng ký được giảm về không.",
  "Cầu đang được đại tu.",
];

const part5 = [
  [
    "Please ___ the owner’s manual before using your Kivi Craft oven for the first time.",
    ["consulting", "consulted", "consults", "consult"],
    3,
    "Câu yêu cầu lịch sự dùng Please + động từ gốc. Consult the manual nghĩa là xem sách hướng dẫn.",
  ],
  [
    "Due to her strong background in tax law, Ms. Sakai was a natural ___ to lead Celina Associates.",
    ["choose", "chosen", "to choose", "choice"],
    3,
    "Sau a và tính từ natural cần danh từ số ít. A natural choice chỉ người rất phù hợp với vai trò.",
  ],
  [
    "Local artists sell their handmade ___ at the Canbury Market every Saturday morning.",
    ["creative", "creations", "created", "creatively"],
    1,
    "Their handmade cần danh từ chỉ sản phẩm được tạo ra. Creations là những tác phẩm.",
  ],
  [
    "Participation in the Louisville Business Workshops is ___ to all business owners.",
    ["open", "opener", "opens", "openly"],
    0,
    "Sau is cần tính từ. Be open to nghĩa là mở cho, cho phép tham gia.",
  ],
  [
    "Our service department has received numerous ___ about the new TZ-2000 processor overheating.",
    ["complain", "complaining", "complainer", "complaints"],
    3,
    "Numerous đi với danh từ đếm được số nhiều. Complaints là các lời phàn nàn, còn complainer là người phàn nàn.",
  ],
  [
    "The ___ for the MacNeill project is hanging on the wall in the first-floor conference room.",
    ["schedule", "scheduled", "schedules", "scheduler"],
    0,
    "The cần danh từ. Is cho biết số ít và thứ treo trên tường là lịch dự án. Scheduler thường chỉ người hoặc công cụ lập lịch.",
  ],
  [
    "Travelers ___ the local airport in Hopkins complain that there is an urgent need for more parking.",
    ["use", "using", "used", "will use"],
    1,
    "Đã có động từ chính complain. Using rút gọn từ who use. Đề in Traveler được sửa thành Travelers để hòa hợp với complain.",
  ],
  [
    "Recent data indicate that the ___ of water in Orlova Valley has dropped over the last two years.",
    ["consume", "consumer", "consumption", "consumed"],
    2,
    "The consumption of water là lượng nước tiêu thụ. Consumer chỉ người tiêu dùng. Câu đang nói về mức tiêu thụ giảm.",
  ],
  [
    "Many of our employees have reported that they have found the new computer program quite ___.",
    ["benefit", "benefits", "benefitting", "beneficial"],
    3,
    "Find + tân ngữ + tính từ diễn tả nhận xét. Quite bổ nghĩa cho beneficial, nghĩa là khá hữu ích.",
  ],
  [
    "Critics argue that Chiho Yatsu deserves ___ as one of the most influential filmmakers of the past century.",
    ["recognized", "recognition", "recognizably", "to recognize"],
    1,
    "Deserve recognition nghĩa là xứng đáng được công nhận. Cách dùng động từ tương đương là deserves to be recognized.",
  ],
];
const article = [
  {
    title: "London · 18 May",
    meta: [],
    lines: [
      "Ubero Hotels announced today that Mr. Jeffrey Pak has been promoted to vice president of global brand marketing for the worldwide hotel chain.",
      "Mr. Pak’s promotion will become effective as of 2 June.",
      "His new (11) ___ involves overseeing worldwide marketing strategies, which include all advertising and brand promotions.",
      "(12) ___",
      "Mr. Pak was previously Ubero Hotels’ regional director of business development for Southeast Asia.",
      "He (13) ___ his career at the front desk of the Ubero Queen Sydney Hotel.",
      "Mr. Pak has stated that he believes this early experience, going back 23 years, of connecting with guests and coworkers has contributed to his hands-on (14) ___ style.",
    ],
  },
];
const part6 = [
  [
    "11. His new ___ involves overseeing worldwide marketing strategies, which include all advertising and brand promotions.",
    ["trend", "facility", "supervisor", "position"],
    3,
    "His new position là chức vụ mới của ông Pak. Involves theo position số ít. Trong mệnh đề phụ, which chỉ strategies số nhiều nên dùng include.",
  ],
  [
    "12. Which sentence best completes the description of Mr. Pak’s new duties?",
    [
      "He will also be responsible for a staff of 25.",
      "Similarly, he will be relocating to London.",
      "For example, he will be training new employees.",
      "As a result, he will keep his home in Sydney.",
    ],
    0,
    "Also thêm trách nhiệm quản lý nhân sự vào nhiệm vụ tiếp thị vừa nêu. Đào tạo nhân viên không phải ví dụ trực tiếp về chiến lược quảng cáo.",
    "He will also be responsible for a staff of 25.",
  ],
  [
    "13. He ___ his career at the front desk of the Ubero Queen Sydney Hotel.",
    ["begins", "began", "is beginning", "will begin"],
    1,
    "Đoạn sau nhắc đến kinh nghiệm từ 23 năm trước. Khởi đầu sự nghiệp là sự kiện trong quá khứ nên dùng began.",
  ],
  [
    "14. Mr. Pak has stated that he believes this early experience, going back 23 years, of connecting with guests and coworkers has contributed to his hands-on ___ style.",
    ["manage", "manages", "managed", "management"],
    3,
    "Management style là phong cách quản lý. Danh từ management bổ nghĩa cho style. Hands-on cho biết ông trực tiếp tham gia công việc.",
  ],
];
const mail = [
  {
    title: "Return Policy · June 29",
    meta: [
      "From: Martin Ferry (ferrymartin@frasier.com)",
      "To: customer@harbin.com",
    ],
    lines: [
      "To Whom It May Concern:",
      "I purchased a Smithson Wireless Mouse through your site a week ago (order #839870–28440).",
      "I just received it today, and it is not what I expected.",
      "According to the pictures of the mouse, the connection is a small USB stick that plugs into a USB outlet.",
      "However, I received a connection that is almost the size of my regular mouse.",
      "I didn’t realize that there are two types of wireless connections that connect the computer to the mouse.",
      "I purchased this mouse for my notebook, and since the connection is the same size as my current mouse, I do not want it.",
      "What do I need to do to make a return, and will I have to pay for shipping?",
      "Thank you,",
      "Martin Ferry",
    ],
  },
  {
    title: "Re: Return Policy · June 30",
    meta: [
      "From: customer@harbin.com",
      "To: Martin Ferry (ferrymartin@frasier.com)",
    ],
    lines: [
      "Dear Mr. Ferry,",
      "Thank you for your recent purchase.",
      "I’m sorry about the problem you have experienced, and I understand why you want to return the mouse.",
      "We can either refund the full amount to your card or send you the mouse with the smaller connection.",
      "In the meantime, please return the mouse.",
      "You do not have to pay for shipping.",
      "Simply follow this link and print out the shipping label and attach it to the box.",
      "www.harbin.com/returns/shipping/a8y3oi_ijhs",
      "We apologize for any inconvenience this may have caused.",
      "Please respond to me or call 1-800-793-2849 to let us know if we should refund your money or send you a new mouse.",
      "Have a nice day.",
      "Sincerely,",
      "Pamela Johnson",
      "Customer Service, Harbin Electronics",
    ],
  },
];
const part7 = [
  [
    "15. When did Mr. Ferry most likely make his purchase?",
    ["May 30", "June 1", "June 22", "June 28"],
    2,
    "Email đầu ghi ngày 29 tháng 6. A week ago nghĩa là một tuần trước, tức ngày 22 tháng 6.",
    "Mr. Ferry most likely made his purchase on June 22.",
  ],
  [
    "16. What did Mr. Ferry buy?",
    ["A mouse", "A computer", "A digital camera", "A memory card"],
    0,
    "Ông viết rõ mình đã mua một con chuột không dây Smithson ngay đầu email.",
    "He bought a Smithson wireless mouse.",
  ],
  [
    "17. What is mentioned about Mr. Ferry?",
    [
      "He is a photographer.",
      "He owns a laptop computer.",
      "He is a small business owner.",
      "He frequently purchases from Harbin.",
    ],
    1,
    "Trong ngữ cảnh thiết bị máy tính, my notebook là máy tính xách tay của ông ấy.",
    "Mr. Ferry owns a laptop computer.",
  ],
  [
    "18. What is the purpose of Ms. Johnson’s email?",
    [
      "To resolve Mr. Ferry’s problem",
      "To thank Mr. Ferry for his purchase",
      "To get Mr. Ferry’s credit card information",
      "To accept Mr. Ferry’s apology",
    ],
    0,
    "Lời cảm ơn chỉ là phần mở đầu. Mục đích chính là giải quyết yêu cầu bằng hai phương án hoàn tiền hoặc đổi chuột.",
    "Ms. Johnson offers two ways to resolve the problem.",
  ],
  [
    "19. Why would Mr. Ferry visit the given link?",
    [
      "To view his order",
      "To view a similar item",
      "To fill out information",
      "To print a shipping label",
    ],
    3,
    "Email thứ hai hướng dẫn in nhãn gửi trả hàng để dán lên hộp. Khách không phải trả phí vận chuyển.",
    "He would visit the link to print a shipping label.",
  ],
];
const extra = [
  [
    "Please ___ the project schedule by Friday.",
    ["finally", "final", "finalize", "finalization"],
    2,
    "Sau please cần động từ gốc finalize, nghĩa là chốt lịch.",
  ],
  [
    "The report gives a clear ___ of our findings.",
    ["summary", "summarize", "summarized", "summarizes"],
    0,
    "A clear cần danh từ số ít. Summary là bản tóm tắt.",
  ],
  [
    "Make sure the card is inserted ___.",
    ["proper", "property", "propriety", "properly"],
    3,
    "Properly là trạng từ bổ nghĩa cho inserted, diễn tả cách lắp thẻ.",
  ],
  [
    "Access to these reports is ___ to department heads.",
    ["restriction", "restricted", "restricts", "restrict"],
    1,
    "Be restricted to diễn tả phạm vi được giới hạn.",
  ],
  [
    "Our team relies ___ on feedback from testers.",
    ["heavy", "heaviness", "heavily", "heavier"],
    2,
    "Heavily bổ nghĩa cho relies, chỉ mức độ phụ thuộc lớn.",
  ],
  [
    "The client objected to ___ the delivery date.",
    ["changing", "change", "changed", "to change"],
    0,
    "To trong object to là giới từ. Theo sau là V-ing. Changing the delivery date là việc đổi ngày giao.",
  ],
  [
    "The project has surpassed our initial ___.",
    ["expected", "expect", "expecting", "expectations"],
    3,
    "Our initial cần danh từ. Surpass expectations là vượt kỳ vọng.",
  ],
  [
    "Please ___ the attached file to the sales team.",
    ["forwarding", "forward", "forwards", "forwarded"],
    1,
    "Câu yêu cầu dùng động từ gốc. Forward something to someone là chuyển tiếp.",
  ],
  [
    "All staff members must comply ___ the new policy.",
    ["to", "at", "with", "for"],
    2,
    "Comply with a policy tương đương observe a policy.",
  ],
  [
    "We are looking forward to ___ your revised proposal.",
    ["receiving", "received", "receive", "receives"],
    0,
    "Trong look forward to, to là giới từ. Sau nó dùng danh từ hoặc V-ing.",
  ],
];
const groups = [
  ["Part 5 · Từ loại và trật tự từ · tr. 81–82", [], part5],
  ["Part 6 · Tin bổ nhiệm · tr. 83", article, part6],
  ["Part 7 · Hai email đổi trả hàng · tr. 84–85", mail, part7],
  [
    "TIP · Comply hay observe? · tr. 76",
    [],
    [
      [
        "All staff must ___ safety regulations when using work equipment.",
        ["comply", "observe"],
        1,
        "Observe nhận tân ngữ trực tiếp. Với comply phải thêm with trước safety regulations.",
      ],
    ],
  ],
  ["Part 5 · Bài tập công việc bổ sung", [], extra],
];

const grammar = [
  [
    "1. Vị trí của động từ",
    "Please + V · can / will / must + V",
    "Sau please trong câu yêu cầu hoặc sau động từ khuyết thiếu, dùng dạng gốc. Không chọn danh từ hay V-ing chỉ vì chúng cùng họ từ.",
    [
      "Please consult the manual before you start.",
      "Vui lòng xem hướng dẫn trước khi bắt đầu.",
    ],
    [
      "We must finalize the budget today.",
      "Chúng ta phải chốt ngân sách hôm nay.",
    ],
  ],
  [
    "2. Nhận ra vị trí danh từ",
    "a / an + tính từ + N số ít · numerous + N số nhiều",
    "Tìm từ hạn định như a, the, their. Nếu sau chỗ trống đã là giới từ hoặc to V thì có thể cụm danh từ đã kết thúc. Cần kiểm tra số ít, số nhiều và nghĩa. Phân biệt choose là động từ và choice là danh từ.",
    [
      "She was a natural choice for the role.",
      "Cô ấy là lựa chọn rất phù hợp cho vai trò này.",
    ],
    [
      "We received numerous complaints about delivery.",
      "Chúng tôi nhận được nhiều lời phàn nàn về khâu giao hàng.",
    ],
  ],
  [
    "3. Tính từ đứng ở đâu?",
    "tính từ + N · be / seem / become + tính từ",
    "Tính từ mô tả danh từ. Sau động từ nối, nó mô tả chủ ngữ. Open mô tả trạng thái, còn openly diễn tả cách một người hành động.",
    [
      "Registration is open to all employees.",
      "Tất cả nhân viên đều được đăng ký.",
    ],
    [
      "She spoke openly about the delay.",
      "Cô ấy trao đổi thẳng thắn về sự chậm trễ.",
    ],
  ],
  [
    "4. Trạng từ bổ nghĩa cho hành động và đặc điểm",
    "V + trạng từ · trạng từ + tính từ",
    "Hỏi hành động được làm như thế nào hoặc đặc điểm đúng về mặt nào. Trong financially sound, sound là tính từ nghĩa là vững chắc. Không đặt trạng từ chỉ cách thức giữa động từ và tân ngữ ngắn.",
    ["Please insert the card carefully.", "Hãy cẩn thận khi đưa thẻ vào."],
    ["The proposal is financially sound.", "Đề xuất khả thi về tài chính."],
  ],
  [
    "5. Nhận xét về một đối tượng",
    "find + tân ngữ + (quite / very) + tính từ",
    "Tính từ phía sau mô tả tân ngữ. Khác với find a file là tìm thấy tệp, find a tool useful là thấy công cụ hữu ích. Không dùng beneficially để mô tả tool.",
    [
      "We found the new tool quite beneficial.",
      "Chúng tôi thấy công cụ mới khá hữu ích.",
    ],
    [
      "The changes made the form easier to read.",
      "Những thay đổi giúp biểu mẫu dễ đọc hơn.",
    ],
  ],
  [
    "6. Danh từ bổ nghĩa cho danh từ",
    "hands-on + management + style",
    "Đọc từ phải sang trái. Style là danh từ chính, management cho biết loại phong cách, hands-on cho biết đặc điểm. Danh từ bổ nghĩa thường ở số ít. Không tùy ý đổi thành động từ manage.",
    [
      "Her hands-on management style suits this team.",
      "Phong cách quản lý sát sao của cô ấy phù hợp với nhóm này.",
    ],
    [
      "The customer service team handles returns.",
      "Nhóm chăm sóc khách hàng xử lý hàng trả lại.",
    ],
  ],
  [
    "7. V-ing hay V3 sau danh từ?",
    "N + V-ing (chủ động) · N + V3 (bị động)",
    "Ôn Unit 07. Xác định danh từ tự làm hay nhận hành động. Trong câu đã có complain, không thêm will use làm động từ chính thứ hai.",
    [
      "Travelers using the airport need more parking.",
      "Hành khách sử dụng sân bay cần thêm chỗ đỗ xe.",
    ],
    [
      "The conditions listed in the contract are clear.",
      "Các điều kiện nêu trong hợp đồng rất rõ ràng.",
    ],
  ],
  [
    "8. To là giới từ hay dấu hiệu nguyên mẫu?",
    "object to / look forward to + N hoặc V-ing · plan to + V",
    "Thử thay phần sau to bằng một danh từ như the change. Object to the change hợp nghĩa nên có thể dùng object to changing. Trong plan to change, to mở đầu động từ nguyên mẫu.",
    ["We object to paying twice.", "Chúng tôi phản đối việc trả tiền hai lần."],
    [
      "We look forward to working with you.",
      "Chúng tôi mong được làm việc với bạn.",
    ],
    ["We plan to revise the contract.", "Chúng tôi dự định sửa hợp đồng."],
  ],
];
const translations = [
  [
    "Vui lòng xem hướng dẫn trước khi lắp bộ lọc.",
    "Please consult the manual before inserting the filter.",
    "Please + động từ gốc. Sau giới từ before có thể dùng V-ing.",
  ],
  [
    "Cô ấy sẽ đảm nhận vai trò quản lý khu vực.",
    "She will assume the role of regional manager.",
    "Assume the role of là đảm nhận vai trò. Regional mô tả manager.",
  ],
  [
    "Nhóm đã nhận được nhiều lời phàn nàn về ứng dụng.",
    "The team has received numerous complaints about the app.",
    "Numerous đi với danh từ đếm được số nhiều.",
  ],
  [
    "Chúng tôi thấy báo cáo này rất hữu ích.",
    "We found this report very useful.",
    "Find + tân ngữ + tính từ.",
  ],
  [
    "Hãy kiểm tra xem thẻ đã được lắp đúng chưa.",
    "Please check that the card is inserted properly.",
    "Properly bổ nghĩa cho inserted.",
  ],
  [
    "Chỉ nhân viên mới được vào khu vực này.",
    "Access to this area is restricted to staff.",
    "Be restricted to chỉ giới hạn đối tượng.",
  ],
  [
    "Chúng tôi phụ thuộc nhiều vào dữ liệu chính xác.",
    "We rely heavily on accurate data.",
    "Heavily mô tả mức độ phụ thuộc, accurate mô tả data.",
  ],
  [
    "Khách hàng phản đối việc đổi lịch giao hàng.",
    "The customer objected to changing the delivery schedule.",
    "Object to đi với V-ing.",
  ],
  [
    "Hãy chuyển tiếp bản tóm tắt cho quản lý.",
    "Please forward the summary to the manager.",
    "Forward là động từ, summary là danh từ.",
  ],
  [
    "Kết quả kinh doanh đã vượt kỳ vọng ban đầu của chúng tôi.",
    "Our business results surpassed our initial expectations.",
    "Initial đứng trước danh từ expectations.",
  ],
  [
    "Có tin đồn đoán rằng công ty sẽ miễn phí đăng ký.",
    "There is speculation that the company will waive the registration fee.",
    "Speculation là danh từ. Waive a fee là miễn phí.",
  ],
  [
    "Chúng tôi mong sớm nhận được phản hồi của bạn.",
    "We look forward to hearing from you soon.",
    "To là giới từ trong look forward to.",
  ],
];
const speech = [
  [
    "Last month, I assumed responsibility for our online returns service.",
    "Tháng trước, tôi nhận trách nhiệm phụ trách dịch vụ trả hàng trực tuyến.",
  ],
  [
    "Our team had received numerous complaints about the return form.",
    "Nhóm chúng tôi đã nhận được nhiều lời phàn nàn về biểu mẫu trả hàng.",
  ],
  [
    "We observed customers trying to print their shipping labels.",
    "Chúng tôi quan sát khách hàng thử in nhãn gửi hàng.",
  ],
  [
    "Several customers found the instructions quite confusing.",
    "Một số khách hàng thấy hướng dẫn khá khó hiểu.",
  ],
  [
    "A clear pattern emerged when we summarized the results.",
    "Khi tổng hợp kết quả, chúng tôi nhận thấy một điểm chung rõ ràng.",
  ],
  [
    "Most people missed the small link at the bottom of the page.",
    "Hầu hết mọi người đều bỏ sót liên kết nhỏ cuối trang.",
  ],
  [
    "We moved the link, inserted a short example and finalized the new design.",
    "Chúng tôi chuyển vị trí liên kết, chèn một ví dụ ngắn rồi chốt thiết kế mới.",
  ],
  [
    "The number of successful returns surpassed our initial expectations.",
    "Số lượt trả hàng thành công vượt kỳ vọng ban đầu của chúng tôi.",
  ],
];
const discussion = [
  "What responsibility did the speaker assume?",
  "Why did the team observe customers using the form?",
  "What did customers find confusing?",
  "How would you make a shipping label easier to find?",
  "When should a company waive a fee?",
  "Which tools do you rely on most at work?",
  "How would you summarize a complaint for your manager?",
  "What process would you like to overhaul, and why?",
];

const notes = [
  [
    "Vai trò và chuyển giao",
    [
      [
        "assume responsibility / take on",
        "Đảm nhận trách nhiệm, nhận thêm việc.",
        [
          "I [assumed responsibility] for training.",
          "Tôi đảm nhận việc đào tạo.",
        ],
        ["Can you [take on] another task?", "Bạn có thể nhận thêm việc không?"],
      ],
      [
        "undertake",
        "Đảm nhận, bắt tay thực hiện một nhiệm vụ.",
        [
          "We [undertook] a review of the process.",
          "Chúng tôi tiến hành rà soát quy trình.",
        ],
      ],
      [
        "assume that",
        "Cho rằng điều gì đúng khi chưa kiểm chứng.",
        [
          "I [assumed that] the store was open.",
          "Tôi cứ tưởng cửa hàng đã mở.",
        ],
      ],
      [
        "vacate",
        "Rời khỏi và để trống nơi ở hoặc vị trí.",
        [
          "Guests must [vacate] their rooms by noon.",
          "Khách phải trả phòng chậm nhất vào buổi trưa.",
        ],
        [
          "She filled the position [vacated] by Mr. Lee.",
          "Cô ấy đảm nhận vị trí ông Lee để lại.",
        ],
      ],
      [
        "regional",
        "Thuộc một khu vực. Là tính từ đứng trước chức danh.",
        [
          "Our [regional] director works in Singapore.",
          "Giám đốc khu vực của chúng tôi làm việc ở Singapore.",
        ],
      ],
      [
        "hands-on",
        "Trực tiếp tham gia hoặc thiên về thực hành.",
        [
          "We offer [hands-on] training.",
          "Chúng tôi tổ chức đào tạo thực hành.",
        ],
      ],
      [
        "as of",
        "Kể từ một mốc thời gian.",
        [
          "The new schedule takes effect [as of] June 2.",
          "Lịch mới có hiệu lực từ ngày 2 tháng 6.",
        ],
      ],
      [
        "force",
        "Lực hoặc lực lượng. Dạng động từ có nghĩa ép buộc.",
        [
          "Use less [force] when you close the lid.",
          "Hãy dùng ít lực hơn khi đóng nắp.",
        ],
        [
          "The company has a large sales [force].",
          "Công ty có lực lượng bán hàng đông đảo.",
        ],
        ["The storm [forced] us to close.", "Cơn bão buộc chúng tôi đóng cửa."],
      ],
    ],
  ],
  [
    "Quan sát và suy đoán",
    [
      [
        "emerge / emergence",
        "Xuất hiện và sự xuất hiện.",
        [
          "New problems [emerged] during testing.",
          "Các vấn đề mới xuất hiện khi kiểm thử.",
        ],
        [
          "The [emergence] of online shopping changed retail.",
          "Sự xuất hiện của mua sắm trực tuyến đã thay đổi ngành bán lẻ.",
        ],
      ],
      [
        "emergency",
        "Tình huống khẩn cấp. Phân biệt với emergence.",
        [
          "Keep this number for an [emergency].",
          "Hãy lưu số này phòng trường hợp khẩn cấp.",
        ],
      ],
      [
        "observe / comply with",
        "Đều có thể diễn tả tuân thủ. Observe đi thẳng với quy định. Comply cần with.",
        ["We [observe] the rules.", "Chúng tôi tuân thủ nội quy."],
        ["We [comply with] the policy.", "Chúng tôi tuân thủ chính sách."],
      ],
      [
        "observation / observance",
        "Sự quan sát và sự tuân thủ.",
        ["We learned by [observation].", "Chúng tôi học bằng cách quan sát."],
        [
          "Strict [observance] of the rules is required.",
          "Mọi người phải nghiêm chỉnh chấp hành quy định.",
        ],
      ],
      [
        "moisture",
        "Hơi ẩm hoặc lượng nước nhỏ có trong vật liệu.",
        ["The cover keeps [moisture] out.", "Vỏ bọc ngăn hơi ẩm lọt vào."],
      ],
      [
        "speculate / speculation",
        "Suy đoán và sự suy đoán khi thông tin chưa được xác nhận.",
        [
          "Analysts [speculated] about the merger.",
          "Các nhà phân tích suy đoán về vụ sáp nhập.",
        ],
        [
          "[There is speculation that] prices will rise.",
          "Có đồn đoán rằng giá sẽ tăng.",
        ],
      ],
      [
        "financially sound",
        "Vững vàng hoặc khả thi về tài chính.",
        [
          "Is this project [financially sound]?",
          "Dự án này có khả thi về tài chính không?",
        ],
      ],
      [
        "deserve recognition",
        "Xứng đáng được ghi nhận.",
        [
          "The volunteers [deserve recognition] for their work.",
          "Các tình nguyện viên xứng đáng được ghi nhận công sức.",
        ],
      ],
    ],
  ],
  [
    "Giới từ và từ dễ nhầm",
    [
      [
        "go forward with / move forward with",
        "Tiếp tục triển khai một việc.",
        [
          "We can [go forward with] the interview.",
          "Chúng ta có thể tiến hành phỏng vấn.",
        ],
        [
          "They [moved forward with] the project.",
          "Họ tiếp tục triển khai dự án.",
        ],
      ],
      [
        "forward",
        "Trạng từ chỉ hướng tiến về phía trước. Going forward cũng chỉ thời gian từ nay về sau.",
        ["Please move [forward] two steps.", "Vui lòng tiến lên hai bước."],
        [
          "[Going forward], we will meet monthly.",
          "Từ nay, chúng ta sẽ họp hằng tháng.",
        ],
      ],
      [
        "look forward to",
        "Mong chờ. Dùng danh từ hoặc V-ing sau to.",
        ["I [look forward to] the trip.", "Tôi mong chờ chuyến đi."],
        ["I [look forward to meeting] you.", "Tôi mong được gặp bạn."],
      ],
      [
        "adapt to",
        "Thích nghi với điều kiện mới.",
        [
          "We [adapted to working] remotely.",
          "Chúng tôi đã thích nghi với việc làm từ xa.",
        ],
      ],
      [
        "adopt",
        "Áp dụng ý tưởng, phương pháp hoặc nhận nuôi. Phân biệt với adapt.",
        ["We [adopted] a new policy.", "Chúng tôi áp dụng chính sách mới."],
        ["They [adopted] a child.", "Họ nhận nuôi một em bé."],
      ],
      [
        "subscribe to",
        "Đăng ký nhận nội dung định kỳ.",
        [
          "I [subscribe to] the weekly newsletter.",
          "Tôi đăng ký nhận bản tin hằng tuần.",
        ],
      ],
      [
        "reply to / respond to",
        "Trả lời tin nhắn, phản hồi yêu cầu.",
        ["Please [reply to] my email.", "Vui lòng trả lời email của tôi."],
        [
          "We [respond to] requests within a day.",
          "Chúng tôi phản hồi yêu cầu trong vòng một ngày.",
        ],
      ],
      [
        "rely on / depend on",
        "Dựa vào, phụ thuộc vào. Rely không có âm /p/ như reply.",
        [
          "We [rely on] accurate reports.",
          "Chúng tôi dựa vào báo cáo chính xác.",
        ],
        [
          "The date [depends on] the weather.",
          "Ngày tổ chức phụ thuộc vào thời tiết.",
        ],
      ],
      [
        "contribute to",
        "Góp phần tạo nên một kết quả.",
        [
          "The new form [contributed to reducing] errors.",
          "Biểu mẫu mới góp phần giảm lỗi.",
        ],
      ],
      [
        "consent to",
        "Đồng ý, chấp thuận. Có thể dùng consent to + danh từ hoặc consent to do something.",
        [
          "The user [consented to] the change.",
          "Người dùng đã đồng ý với thay đổi.",
        ],
        [
          "She [consented to share] her story.",
          "Cô ấy đồng ý chia sẻ câu chuyện của mình.",
        ],
      ],
      [
        "refer to / refer to as",
        "Tham khảo, nhắc đến hoặc gọi ai hay điều gì bằng một tên cụ thể.",
        ["Please [refer to] page five.", "Vui lòng xem trang năm."],
        [
          "The memo [refers to] our last meeting.",
          "Thông báo nhắc đến cuộc họp gần nhất.",
        ],
        [
          "We [refer to] this device [as] the hub.",
          "Chúng tôi gọi thiết bị này là bộ trung tâm.",
        ],
      ],
      [
        "object to",
        "Phản đối một việc. To là giới từ nên có thể theo sau bằng V-ing.",
        [
          "They [objected to moving] the office.",
          "Họ phản đối việc chuyển văn phòng.",
        ],
      ],
      [
        "object / objective",
        "Object có thể là vật thể hoặc mục đích. Objective là mục tiêu hoặc tính từ khách quan.",
        ["A small [object] blocked the door.", "Một vật nhỏ chắn cửa."],
        [
          "The [object] of the exercise is to practice listening.",
          "Mục đích bài tập là luyện nghe.",
        ],
        [
          "Our [objective] is to reduce costs.",
          "Mục tiêu của chúng tôi là giảm chi phí.",
        ],
        [
          "We need an [objective] review.",
          "Chúng tôi cần đánh giá khách quan.",
        ],
      ],
    ],
  ],
  [
    "Bỏ qua hay từ bỏ?",
    [
      [
        "disregard / omit",
        "Disregard là không chú ý đến thông tin đã có. Omit là bỏ sót hoặc không đưa vào.",
        ["Please [disregard] the old notice.", "Vui lòng bỏ qua thông báo cũ."],
        ["I accidentally [omitted] your name.", "Tôi vô tình bỏ sót tên bạn."],
      ],
      [
        "waive / relinquish",
        "Waive dùng khi miễn phí hoặc tự từ bỏ quyền. Relinquish là từ bỏ quyền hoặc quyền kiểm soát.",
        ["They [waived] the delivery fee.", "Họ miễn phí giao hàng."],
        [
          "I did not [waive] my right to a refund.",
          "Tôi không từ bỏ quyền được hoàn tiền.",
        ],
        [
          "She [relinquished] control of the project.",
          "Cô ấy từ bỏ quyền điều hành dự án.",
        ],
      ],
      [
        "quit",
        "Ngừng một hoạt động hoặc nghỉ việc.",
        ["He [quit working] at night.", "Anh ấy không làm việc ban đêm nữa."],
        ["She [quit] her job last month.", "Cô ấy đã nghỉ việc tháng trước."],
      ],
      [
        "overhaul",
        "Đại tu máy móc hoặc cải tổ toàn bộ hệ thống.",
        ["They [overhauled] the engine.", "Họ đại tu động cơ."],
        [
          "We [overhauled] the returns policy.",
          "Chúng tôi cải tổ toàn diện chính sách đổi trả.",
        ],
      ],
    ],
  ],
  [
    "Đọc email và hướng dẫn",
    [
      [
        "oven",
        "Lò nướng. Stove là bếp nấu.",
        ["The [oven] has a timer.", "Lò nướng có bộ hẹn giờ."],
        ["The pot is on the [stove].", "Nồi đang ở trên bếp."],
      ],
      [
        "owner’s manual",
        "Sách hướng dẫn sử dụng đi kèm sản phẩm.",
        [
          "I checked the [owner’s manual] first.",
          "Tôi xem sách hướng dẫn trước.",
        ],
      ],
      [
        "notebook",
        "Máy tính xách tay trong email mua chuột. Trong ngữ cảnh khác có thể là sổ tay.",
        [
          "The mouse works with my [notebook].",
          "Chuột dùng được với máy tính xách tay của tôi.",
        ],
        ["I wrote the date in my [notebook].", "Tôi ghi ngày vào sổ tay."],
      ],
      [
        "shipping label",
        "Nhãn gửi hàng có thông tin giao nhận.",
        [
          "Attach the [shipping label] to the box.",
          "Hãy dán nhãn gửi hàng lên hộp.",
        ],
      ],
      [
        "refund / return",
        "Refund là hoàn tiền, return là trả lại hàng cho người bán.",
        [
          "We will [refund] the full amount.",
          "Chúng tôi sẽ hoàn lại toàn bộ số tiền.",
        ],
        [
          "You can [return] the mouse by mail.",
          "Bạn có thể gửi trả chuột qua đường bưu điện.",
        ],
      ],
    ],
  ],
];

const warmup = {
  previous: "Unit 07 · Relative Clauses",
  heading: "Cụm nào mô tả danh từ?",
  example: [
    "Staff handling complaints need training.",
    "Nhân viên xử lý khiếu nại cần được đào tạo.",
  ],
  focus: "handling complaints",
  explanation:
    "Ở Unit 07, bạn có thể mở rộng cụm in đậm thành who handle complaints. Cả cụm bổ nghĩa cho staff. Sang bài này, hãy tìm từ chính rồi quyết định cần danh từ, tính từ, trạng từ hay phân từ.",
  task: "Chọn từ theo vị trí trong câu",
  items: [
    [
      "Động từ",
      "Please ___ the reports.",
      ["careful", "check", "carefully"],
      1,
      "Vui lòng kiểm tra các báo cáo.",
      "Sau please cần động từ gốc check.",
    ],
    [
      "Danh từ",
      "The team completed a final ___.",
      ["check", "carefully", "checked"],
      0,
      "Nhóm đã hoàn tất lần kiểm tra cuối.",
      "A final cần một danh từ số ít. Check ở đây là một lần kiểm tra.",
    ],
    [
      "Tính từ",
      "We need a ___ review.",
      ["carefully", "care", "careful"],
      2,
      "Chúng ta cần một lần rà soát kỹ lưỡng.",
      "Careful đứng trước danh từ review để mô tả tính chất.",
    ],
    [
      "Trạng từ",
      "Please check the reports ___.",
      ["care", "carefully", "careful"],
      1,
      "Vui lòng kiểm tra kỹ các báo cáo.",
      "Carefully mô tả cách thực hiện hành động check.",
    ],
  ],
};
export default {
  id: "08",
  title: "Unit 08 · Modification and Word Order",
  topic: "Making returns easier",
  intro:
    "Từ loại và trật tự từ · Ví dụ bổ sung dựa trên trang 75–85. Đọc cả hai phía chỗ trống và xác định từ nào cần được bổ nghĩa.",
  review: "Nhận biết từ loại và vị trí bổ nghĩa",
  translationInstructions:
    "Bổ sung · Tìm danh từ và động từ chính trước, sau đó đặt từ bổ nghĩa vào vị trí phù hợp.",
  warmup,
  words,
  artCaptions,
  grammar,
  groups,
  translations,
  speech,
  discussion,
  notes,
};
