const words = [
  [
    "interrupt",
    "/ˌɪntəˈrʌpt/",
    "v.",
    "làm gián đoạn, ngắt lời",
    [
      "interruption (n.) sự gián đoạn",
      "uninterrupted (adj.) liên tục",
      "disrupt, cut in",
    ],
    ["interrupt someone", "interrupt a service", "without interruption"],
    [
      [
        "Computer service will be interrupted temporarily.",
        "Dịch vụ máy tính sẽ tạm thời bị gián đoạn.",
      ],
    ],
    [
      "Will the update interrupt our video call?",
      "Bản cập nhật có làm gián đoạn cuộc gọi video của chúng ta không?",
    ],
  ],
  [
    "divide",
    "/dɪˈvaɪd/",
    "v.",
    "chia, phân chia",
    [
      "division (n.) sự phân chia, phòng ban",
      "divided (adj.) bị chia tách",
      "split, separate",
    ],
    [
      "divide A into B · chia A thành B",
      "be divided into groups",
      "divide the work among teams",
    ],
    [
      [
        "Dividing the work among the four teams is a very efficient approach.",
        "Chia việc cho bốn nhóm là một cách làm rất hiệu quả.",
      ],
    ],
    [
      "We divided the release into three stages.",
      "Chúng tôi chia đợt phát hành thành ba giai đoạn.",
    ],
  ],
  [
    "generate",
    "/ˈdʒenəˌreɪt/",
    "v.",
    "tạo ra, phát ra",
    [
      "generation (n.) sự tạo ra, thế hệ",
      "generator (n.) máy phát",
      "produce, create",
    ],
    [
      "generate electricity · tạo ra điện",
      "generate profits / jobs · tạo lợi nhuận / việc làm",
      "generate interest · thu hút sự quan tâm",
    ],
    [
      [
        "This project would generate local jobs over the next five years.",
        "Dự án này sẽ tạo việc làm tại địa phương trong năm năm tới nếu được triển khai.",
      ],
    ],
    [
      "The dashboard generates a sales report every Friday.",
      "Hệ thống tự tạo báo cáo doanh số trên bảng điều khiển vào mỗi thứ Sáu.",
    ],
  ],
  [
    "withdraw",
    "/wɪðˈdrɔ/",
    "v.",
    "rút lại, rút khỏi, rút tiền",
    [
      "withdrew · withdrawn",
      "withdrawal (n.) sự rút lui, việc rút tiền",
      "retract, pull out",
    ],
    [
      "withdraw a proposal",
      "withdraw from a project",
      "withdraw cash",
      "may be withdrawn · bị động cần quá khứ phân từ",
    ],
    [
      [
        "This proposal may be withdrawn by Unadilla Supply if not accepted within 30 days.",
        "Unadilla Supply có thể rút lại đề xuất này nếu đề xuất không được chấp nhận trong vòng 30 ngày.",
      ],
    ],
    [
      "The vendor withdrew its offer after we changed the scope.",
      "Nhà cung cấp rút lại đề nghị sau khi chúng tôi thay đổi phạm vi công việc.",
    ],
  ],
  [
    "entitle",
    "/ɪnˈtaɪtəl/",
    "v.",
    "cho ai quyền làm gì hoặc hưởng điều gì",
    [
      "entitlement (n.) quyền được hưởng",
      "entitled (adj.) có quyền",
      "give someone the right",
    ],
    [
      "entitle someone to something",
      "be entitled to a refund",
      "be entitled to do something",
    ],
    [
      [
        "Every security officer is entitled to free coffee while on duty.",
        "Mỗi nhân viên an ninh đều được uống cà phê miễn phí trong ca trực.",
      ],
    ],
    [
      "Your subscription entitles you to priority support.",
      "Gói đăng ký này cho bạn quyền được ưu tiên hỗ trợ.",
    ],
  ],
  [
    "relieve",
    "/rɪˈliːv/",
    "v.",
    "làm dịu, giảm bớt",
    [
      "relief (n.) sự nhẹ nhõm",
      "relieved (adj.) thấy nhẹ nhõm",
      "ease, alleviate",
    ],
    [
      "relieve stress / pain",
      "relieve pressure on a team",
      "relieve someone of a duty",
    ],
    [
      [
        "After a very busy day, he uses meditation to relieve his stress.",
        "Sau một ngày rất bận rộn, anh ấy thiền để giảm căng thẳng.",
      ],
    ],
    [
      "An extra tester would relieve some of the pressure on our team.",
      "Có thêm một người kiểm thử sẽ giúp nhóm chúng tôi bớt áp lực.",
    ],
  ],
  [
    "compromise",
    "/ˈkɑːmprəˌmaɪz/",
    "v., n.",
    "thỏa hiệp, làm tổn hại, sự thỏa hiệp",
    [
      "compromised (adj.) bị tổn hại",
      "meet halfway · nhượng bộ lẫn nhau",
      "jeopardize · gây nguy hại",
    ],
    [
      "compromise on a deadline",
      "reach a compromise",
      "compromise safety / quality",
    ],
    [
      [
        "The safety of employees is something that will never be compromised.",
        "Chúng tôi sẽ không bao giờ đánh đổi sự an toàn của nhân viên.",
      ],
    ],
    [
      "We can compromise on the launch date without compromising quality.",
      "Ta có thể thỏa hiệp về ngày ra mắt mà vẫn giữ được chất lượng.",
    ],
  ],
  [
    "decide",
    "/dɪˈsaɪd/",
    "v.",
    "quyết định, phân xử",
    [
      "decision (n.) quyết định",
      "decisive (adj.) quyết đoán",
      "choose, make up one’s mind",
    ],
    [
      "decide to do something",
      "decide whether to stay or leave",
      "decide whether A or B is better",
    ],
    [
      [
        "The laboratory technicians decided to perform the statistical analysis themselves.",
        "Các kỹ thuật viên phòng thí nghiệm quyết định tự thực hiện việc phân tích thống kê.",
      ],
    ],
    [
      "We must decide whether to fix the bug now or wait until Monday.",
      "Ta phải quyết định sửa lỗi ngay hay chờ đến thứ Hai.",
    ],
  ],
  [
    "resume",
    "/rɪˈzuːm/",
    "v.",
    "tiếp tục sau khi tạm dừng",
    [
      "resumption (n.) sự tiếp tục trở lại",
      "restart, continue",
      "résumé /ˈrezəˌmeɪ/ (n.) hồ sơ xin việc",
    ],
    ["resume work", "resume doing something", "service resumes"],
    [
      [
        "Construction will resume as soon as additional funding has been arranged.",
        "Việc xây dựng sẽ tiếp tục ngay khi thu xếp được nguồn vốn bổ sung.",
      ],
    ],
    [
      "We resumed testing after the server came back online.",
      "Chúng tôi tiếp tục kiểm thử sau khi máy chủ hoạt động trở lại.",
    ],
  ],
  [
    "outline",
    "/ˈaʊtˌlaɪn/",
    "v., n.",
    "phác thảo, trình bày nét chính, dàn ý",
    [
      "outline (n.) đề cương",
      "outlined (adj.) được nêu sơ lược",
      "summarize, sketch",
    ],
    [
      "outline a plan",
      "outline the procedures for doing something",
      "a brief outline of the proposal",
    ],
    [
      [
        "Mr. Hong will outline the procedures for handling confidential information.",
        "Ông Hong sẽ trình bày các bước chính trong quy trình xử lý thông tin mật.",
      ],
    ],
    [
      "Could you outline the main risks before we sign the contract?",
      "Bạn có thể nêu những rủi ro chính trước khi chúng ta ký hợp đồng không?",
    ],
  ],
  [
    "focus",
    "/ˈfoʊkəs/",
    "v., n.",
    "tập trung, trọng tâm",
    ["focused (adj.) tập trung", "focus (n.) trọng tâm", "concentrate on"],
    [
      "focus on a problem",
      "focus on doing something",
      "shift the focus to something",
    ],
    [
      [
        "This report will focus on the complaints we have received from customers.",
        "Báo cáo này sẽ tập trung vào những khiếu nại chúng tôi nhận được từ khách hàng.",
      ],
    ],
    [
      "Let’s focus on reducing the time it takes to sign in.",
      "Hãy tập trung vào việc rút ngắn thời gian đăng nhập.",
    ],
  ],
  [
    "reduce",
    "/rɪˈduːs/",
    "v.",
    "giảm số lượng, chi phí hoặc mức độ",
    ["reduction (n.) sự cắt giảm", "reduced (adj.) đã giảm", "cut, lower"],
    [
      "reduce expenses",
      "at reduced prices / rates · với giá / mức phí ưu đãi",
      "reduce something by 20% / to $80",
    ],
    [
      [
        "Motorists are reminded to reduce their driving speed around construction areas.",
        "Người lái xe được nhắc giảm tốc độ khi đi qua khu vực đang thi công.",
      ],
    ],
    [
      "We reduced the monthly bill from $100 to $80.",
      "Chúng tôi đã giảm hóa đơn hằng tháng từ 100 xuống còn 80 đô la.",
    ],
  ],
  [
    "terminate",
    "/ˈtɝːməˌneɪt/",
    "v.",
    "chấm dứt, kết thúc",
    [
      "termination (n.) sự chấm dứt",
      "terminated (adj.) đã kết thúc",
      "end, discontinue",
    ],
    [
      "terminate a contract",
      "terminate a project",
      "early termination · chấm dứt trước hạn",
    ],
    [
      [
        "Salissea’s management plans to terminate several unproductive projects.",
        "Ban quản lý của Salissea dự định chấm dứt một số dự án kém hiệu quả.",
      ],
    ],
    [
      "Either party may terminate the agreement with 30 days’ notice.",
      "Mỗi bên đều có thể chấm dứt thỏa thuận nếu báo trước 30 ngày.",
    ],
  ],
  [
    "present",
    "/prɪˈzent/",
    "v.",
    "xuất trình, trao, trình bày",
    [
      "presentation (n.) bài thuyết trình",
      "presenter (n.) người trình bày",
      "show, give",
      "present /ˈprezənt/ (n.) món quà",
    ],
    [
      "present a coupon",
      "present an award · trao giải",
      "present a lecture · trình bày bài giảng",
      "present findings to someone",
    ],
    [
      [
        "Present this coupon and receive 10 percent off your total bill.",
        "Xuất trình phiếu này để được giảm 10% tổng hóa đơn.",
      ],
    ],
    [
      "Mai will present our findings to the client tomorrow.",
      "Ngày mai Mai sẽ trình bày kết quả của nhóm với khách hàng.",
    ],
  ],
  [
    "convey",
    "/kənˈveɪ/",
    "v.",
    "truyền đạt thông điệp, truyền âm thanh, vận chuyển",
    [
      "conveyance (n.) sự vận chuyển",
      "communicate, express",
      "transport · vận chuyển",
    ],
    [
      "convey a message to someone",
      "convey instructions",
      "convey goods by van",
    ],
    [
      [
        "The film about protecting nature conveyed a message of hope.",
        "Bộ phim về bảo vệ thiên nhiên truyền tải một thông điệp đầy hy vọng.",
      ],
      [
        "For short-distance deliveries, we convey our products by van.",
        "Với những đơn giao hàng cự ly ngắn, chúng tôi vận chuyển sản phẩm bằng xe tải nhỏ.",
      ],
    ],
    [
      "Does this icon convey the right message to new users?",
      "Biểu tượng này có truyền đạt đúng thông điệp đến người dùng mới không?",
    ],
  ],
  [
    "duplicate",
    "/ˈduːplɪˌkeɪt/",
    "v.",
    "sao chép, làm lại việc đã làm",
    [
      "duplication (n.) sự sao chép, trùng lặp",
      "duplicate /ˈduːplɪkət/ (n.) bản sao",
      "copy, reproduce",
    ],
    [
      "duplicate a document",
      "duplicate work · làm việc trùng lặp",
      "in duplicate · thành hai bản",
    ],
    [
      [
        "Mr. Ono duplicates all of the documents that were passed out during the presentation.",
        "Ông Ono sao chép tất cả tài liệu đã được phát trong buổi thuyết trình.",
      ],
    ],
    [
      "Please check the list so we don’t duplicate anyone’s work.",
      "Hãy kiểm tra danh sách để tránh làm lại phần việc của người khác.",
    ],
  ],
  [
    "interact",
    "/ˌɪntərˈækt/",
    "v.",
    "tương tác, tác động qua lại",
    [
      "interaction (n.) sự tương tác",
      "interactive (adj.) có tính tương tác",
      "communicate, engage",
    ],
    ["interact with customers", "interact with each other", "user interaction"],
    [
      [
        "Do your best to interact with customers in a courteous manner.",
        "Hãy cố gắng hết sức để giao tiếp lịch sự với khách hàng.",
      ],
    ],
    [
      "We watched how customers interacted with the new menu.",
      "Chúng tôi quan sát cách khách hàng sử dụng trình đơn mới.",
    ],
  ],
  [
    "disclose",
    "/dɪsˈkloʊz/",
    "v.",
    "tiết lộ, công bố",
    [
      "disclosure (n.) việc tiết lộ",
      "undisclosed (adj.) chưa được công bố",
      "reveal, make public",
    ],
    [
      "disclose information to someone",
      "disclose that…",
      "a disclosure statement",
    ],
    [
      [
        "Hewton Electronics will disclose more information on its website.",
        "Hewton Electronics sẽ công bố thêm thông tin trên trang web của mình.",
      ],
    ],
    [
      "We cannot disclose client names without permission.",
      "Chúng tôi không thể tiết lộ tên khách hàng khi chưa được phép.",
    ],
  ],
  [
    "diversity",
    "/daɪˈvɝːsəti/",
    "n.",
    "sự đa dạng, tính phong phú",
    [
      "diverse (adj.) đa dạng",
      "diversify (v.) đa dạng hóa",
      "diversified (adj.) đã được đa dạng hóa",
      "diversification (n.) sự đa dạng hóa",
      "variety",
    ],
    [
      "a diversity of views",
      "cultural diversity",
      "diversify the range of products",
      "Diversifying là dạng V-ing của diversify.",
    ],
    [
      [
        "Diversifying the range of articles has helped attract new readers.",
        "Đa dạng hóa chủ đề bài viết đã giúp thu hút độc giả mới.",
      ],
    ],
    [
      "The diversity of our test users helped us spot more problems.",
      "Sự đa dạng của nhóm người dùng thử giúp chúng tôi phát hiện thêm nhiều vấn đề.",
    ],
  ],
  [
    "compile",
    "/kəmˈpaɪl/",
    "v.",
    "thu thập và tổng hợp, biên soạn, biên dịch mã",
    [
      "compilation (n.) bản tổng hợp",
      "compiler (n.) trình biên dịch",
      "collect, put together",
    ],
    [
      "compile information",
      "compile a master list · lập danh sách tổng hợp",
      "compile source code",
    ],
    [
      [
        "We will review the video and compile our analysis for the client.",
        "Chúng tôi sẽ xem lại video và tổng hợp kết quả phân tích cho khách hàng.",
      ],
    ],
    [
      "I compiled a list of the most common errors before the meeting.",
      "Tôi đã tổng hợp danh sách những lỗi phổ biến nhất trước cuộc họp.",
    ],
  ],
];

const part5 = [
  [
    "In your search for an architect, you could not hope to find a ___ designer than Ms. Lopez.",
    ["more accurately", "most accurately", "more accurate", "most accurate"],
    2,
    "Designer là danh từ nên cần tính từ accurate. Than cho biết đang so sánh hai bên, vì vậy chọn more accurate.",
  ],
  [
    "Traveling by train to Tokyo takes approximately one hour less ___ traveling by car.",
    ["for", "with", "as", "than"],
    3,
    "Less than chỉ mức ít hơn. One hour cho biết đi tàu tiết kiệm khoảng một giờ so với đi ô tô.",
  ],
  [
    "Architects’ models of the proposed bridge are ___ easier to understand than their drawings alone.",
    ["very", "much", "so", "too"],
    1,
    "Easier đã là dạng so sánh hơn. Much nhấn mạnh mức chênh lệch lớn. Không dùng very easier.",
  ],
  [
    "Professional experience is ___ important as educational credentials for the editorial position.",
    ["as", "so", "much", "more"],
    0,
    "Hai tiêu chí quan trọng ngang nhau. Cấu trúc khẳng định là as important as.",
  ],
  [
    "The newly released Nivido mobile phone is almost ___ as expensive as the company’s other models.",
    ["double", "two", "second", "twice"],
    3,
    "Almost twice as expensive as nghĩa là đắt gần gấp đôi. Với double có thể nói almost double the price.",
  ],
  [
    "Of all the entries for the advertising campaign, Mr. Andrew’s design is the ___.",
    ["most creative", "most creatively", "creatively", "creative"],
    0,
    "Of all khoanh vùng toàn bộ bài dự thi. Sau is cần tính từ mô tả thiết kế nổi bật nhất.",
  ],
  [
    "Sales of domestically built cars dropped by 10.2 percent in December, reflecting a somewhat ___ demand than expected.",
    ["weaker", "weakly", "weakened", "more weakly"],
    0,
    "Demand cần tính từ. Than expected đòi hỏi dạng so sánh hơn weaker. Somewhat có nghĩa là hơi, phần nào.",
  ],
  [
    "Edwards & Sons Plumbing earned the ___ ratings for customer satisfaction in this year’s Best Businesses of Eaton survey.",
    ["higher", "highest", "more highly", "most highly"],
    1,
    "Xét toàn bộ doanh nghiệp trong khảo sát, công ty đạt điểm cao nhất. Ratings là danh từ nên dùng highest.",
  ],
  [
    "Reimbursements for medical expenses will be paid as ___ as possible after all required forms have been received.",
    ["quick", "quickly", "quicker", "quickest"],
    1,
    "Từ cần điền mô tả cách khoản tiền được chi trả. Dùng trạng từ quickly ở dạng gốc giữa hai từ as.",
  ],
  [
    "Seats will be assigned on a first-come, first-served basis, so it would be best to arrive no ___ than 11:00 A.M.",
    ["later", "latest", "lateness", "late"],
    0,
    "No later than 11:00 nghĩa là muộn nhất lúc 11 giờ. Cụm first-come, first-served nghĩa là ai đến trước được phục vụ trước.",
  ],
];

const email = [
  "From: Yumiko Fujihara · To: Claudia Espino · Date: June 2",
  "Re: Tokyo Showcase Request",
  "Dear Ms. Espino,",
  "Mr. Miyashita, the owner of The Miyashita Gallery of Kyoto, was pleased to display your work as part of the May Modern Artists Celebration.",
  "He was (11) ___ impressed with your stunning collection of oil paintings of everyday life in Madrid.",
  "He now hopes to present these pieces at his other gallery in Tokyo in September.",
  "Are they available for (12) ___ and sale?",
  "(13) ___",
  "Please inform us if you are interested and, (14) ___, we can arrange a meeting to discuss compensation and further details.",
  "Respectfully yours,",
  "Yumiko Fujihara · Administrative Assistant · The Miyashita Gallery",
];
const part6 = [
  [
    "11. He was ___ impressed with your stunning collection of oil paintings of everyday life in Madrid.",
    ["particular", "particularity", "particularize", "particularly"],
    3,
    "Giữa was và impressed cần trạng từ chỉ mức độ. Particularly impressed nghĩa là đặc biệt ấn tượng.",
  ],
  [
    "12. Are they available for ___ and sale?",
    ["repair", "analysis", "exhibition", "treatment"],
    2,
    "Chủ phòng tranh muốn giới thiệu các tác phẩm tại Tokyo. Exhibition and sale là trưng bày và bán tranh.",
  ],
  [
    "13. Which sentence best fits the blank in the email?",
    [
      "Any work that does not sell would be returned to you in October.",
      "We can restore the art to its original condition.",
      "The gallery specializes in sculptures of all kinds.",
      "You will receive a discount on any piece you buy.",
    ],
    0,
    "Người nhận là họa sĩ được mời bán tranh. Việc trả lại tranh chưa bán được vào tháng 10 tiếp nối hợp lý lời mời trưng bày tháng 9.",
    "Any work that does not sell would be returned to you in October.",
  ],
  [
    "14. Please inform us if you are interested and, ___, we can arrange a meeting to discuss compensation and further details.",
    ["even if", "if so", "so long as", "in case"],
    1,
    "If so thay cho if you are interested, nghĩa là nếu đúng vậy. Các lựa chọn còn lại cần một mệnh đề theo sau.",
  ],
];

const reading = [
  "Calling all artists!",
  "Are you an amateur or professional graphic artist?",
  "Would you like to help the Relling Transit system with your original work?",
  "RT Center is holding its first ever logo contest.",
  "Logos that are related to bus or train travel will be accepted from August 2 to 22 at the RT Central Office, located at Relling Terminal.",
  "Thirty finalists will be selected for display in the alcove at Union Street Station.",
  "From September 1 to 30, the public will be able to cast a ballot and vote on their favorite logo.",
  "Four prizes will be awarded.",
  "First place: Yellow pass.",
  "Good for unlimited rides on the RT local train or bus for five days.",
  "Second place: Blue pass.",
  "Good for unlimited rides on the RT local train for three days.",
  "Third place: Green pass.",
  "Good for one round-trip ticket to any destination on the RT express train.",
  "Fourth place: Red pass.",
  "Good for one round-trip ticket to any destination on an RT express bus.",
  "Maximum two logos per entrant.",
  "On the back of each submission, write your name and contact details.",
  "See www.rellingtransit.gov for complete guidelines.",
  "October 8",
  "Nadia Ivankova · 85 Millbrook Road · Relling Township, DE 19800",
  "Dear Ms. Ivankova,",
  "Congratulations on winning Relling Transit Center’s Logo Contest.",
  "Enclosed is your prize.",
  "Please note that the pass does not have a definite start date.",
  "It is valid for any five-day period, beginning whenever you wish.",
  "In addition to displaying your logo at Union Street Station, we would like to include the four top entrants in an exhibition at Relling Transit Central Office for the month of December.",
  "Please let me know if you have any objection.",
  "On behalf of Relling Transit Center, I would like to thank you for your contribution.",
  "Sincerely,",
  "Rite Rajwal · Community Relations Manager, Relling Transit Center",
];

const part7 = [
  [
    "15. Why is the contest being held?",
    [
      "To obtain text for an advertisement",
      "To choose a symbol for an organization",
      "To raise money to upgrade train services",
      "To promote a new train line",
    ],
    1,
    "Logo contest là cuộc thi chọn biểu tượng đại diện cho Relling Transit.",
    "The contest is being held to choose a symbol for an organization.",
  ],
  [
    "16. According to the announcement, what will happen in September?",
    [
      "Entries will be collected.",
      "One winner will be announced.",
      "Entries will be returned.",
      "Winners will be selected by the public.",
    ],
    3,
    "Từ ngày 1 đến 30 tháng 9, công chúng bỏ phiếu chọn logo yêu thích. Thời gian nhận bài là tháng 8.",
    "Winners will be selected by the public in September.",
  ],
  [
    "17. What is indicated about the image submissions?",
    [
      "They must have a travel theme.",
      "They must meet the size requirements.",
      "They must be submitted online.",
      "They must use more than one color.",
    ],
    0,
    "Related to bus or train travel yêu cầu logo có chủ đề đi lại bằng xe buýt hoặc tàu.",
    "The images must have a travel theme.",
  ],
  [
    "18. What did Ms. Ivankova receive?",
    ["A yellow pass", "A blue pass", "A green pass", "A red pass"],
    0,
    "Thư nói vé dùng được năm ngày. Đối chiếu thông báo, chỉ vé vàng của giải nhất có thời hạn này.",
    "Ms. Ivankova received a yellow pass.",
  ],
  [
    "19. Where will the winning entries be displayed temporarily?",
    [
      "Inside the train cars",
      "On the express bus",
      "At Relling Terminal",
      "At Union Street Station",
    ],
    2,
    "Từ khóa là winning entries, tức bốn bài đoạt giải. Thư đề nghị trưng bày các bài này trong tháng 12 tại RT Central Office, nằm ở Relling Terminal theo thông báo. Union Street Station là nơi trưng bày 30 bài vào chung kết để bình chọn.",
    "The winning entries will be displayed at Relling Terminal in December.",
  ],
];

const extra = [
  [
    "To avoid losing any data, please ___ the file before you edit it.",
    ["relieve", "duplicate", "interact", "disclose"],
    1,
    "Duplicate tạo bản sao dự phòng trước khi chỉnh sửa.",
  ],
  [
    "The report focuses ___ the most common reasons for delays.",
    ["at", "about", "to", "on"],
    3,
    "Focus on đi với danh từ hoặc V-ing. The most common chỉ các nguyên nhân phổ biến nhất.",
  ],
  [
    "The new tool generates reports ___ than the previous version did.",
    ["more quickly", "most quickly", "quick", "as quickly"],
    0,
    "Đang so sánh tốc độ tạo báo cáo. Quickly bổ nghĩa cho generates và đi với more trước than.",
  ],
  [
    "The proposal may be ___ if no one replies within 30 days.",
    ["withdraw", "withdrawing", "withdrawn", "withdrew"],
    2,
    "Cấu trúc bị động sau may là may be + quá khứ phân từ. Withdraw chuyển thành withdrawn.",
  ],
  [
    "Of the three plans, this one has the ___ monthly fee.",
    ["low", "lower", "less", "lowest"],
    3,
    "So sánh phí của ba gói để tìm mức thấp nhất, dùng the lowest.",
  ],
  [
    "The testers decided ___ the review after lunch.",
    ["resuming", "to resume", "resumed", "resume"],
    1,
    "Decide đi với to + động từ nguyên mẫu. Resume là tiếp tục một việc đã tạm dừng.",
  ],
  [
    "Each subscriber is ___ to two free training sessions.",
    ["entitled", "compiled", "interrupted", "divided"],
    0,
    "Be entitled to + danh từ diễn tả quyền lợi mà mỗi người đăng ký được hưởng.",
  ],
  [
    "The new process creates ___ errors than the old one.",
    ["few", "less", "fewer", "fewest"],
    2,
    "Errors là danh từ đếm được số nhiều. Khi so sánh số lỗi, dùng fewer than.",
  ],
  [
    "The team cut the response time from ten minutes to six, reducing it ___ four minutes.",
    ["to", "by", "for", "at"],
    1,
    "By chỉ độ chênh lệch, bằng 10 trừ 6. To six minutes mới là mức cuối.",
  ],
  [
    "The app uses 40 MB of memory, while the website uses 20 MB. The app uses ___ as much memory as the website.",
    ["second", "two", "double", "twice"],
    3,
    "40 bằng hai lần 20. Memory là danh từ không đếm được nên dùng twice as much memory as.",
  ],
];

const groups = [
  ["Part 5 · Chọn từ (1–10)", [], part5],
  ["Part 6 · Email mời triển lãm (11–14)", email, part6],
  ["Part 7 · Cuộc thi logo (15–19)", reading, part7],
  ["Part 5 · Bổ sung về công việc", [], extra],
];

const grammar = [
  [
    "1. Hai bên ngang nhau",
    "as + tính từ / trạng từ + as",
    "Dùng tính từ sau be để nói về đặc điểm, dùng trạng từ để nói về cách làm. Giữa hai từ as, giữ dạng gốc. Thêm not trước as để diễn tả mức độ thấp hơn. Tránh as faster as.",
    [
      "The new app is as reliable as the old one.",
      "Ứng dụng mới đáng tin cậy ngang ứng dụng cũ.",
    ],
    [
      "Our team replies as quickly as yours does.",
      "Nhóm chúng tôi trả lời nhanh như nhóm bạn.",
    ],
    [
      "The old tool is not as accurate as the new one.",
      "Công cụ cũ không chính xác bằng công cụ mới.",
    ],
  ],
  [
    "2. Hai bên có chênh lệch",
    "-er / more / less + … + than",
    "Từ ngắn thường thêm -er. Với easy, đổi y thành i rồi thêm -er. Từ dài thường dùng more hoặc less. Không kết hợp more với easier.",
    [
      "The new form is easier to complete than the old one.",
      "Biểu mẫu mới dễ điền hơn biểu mẫu cũ.",
    ],
    [
      "A chart conveys this idea more clearly than a list does.",
      "Biểu đồ truyền đạt ý này rõ hơn danh sách.",
    ],
    [
      "This plan is less expensive than ours.",
      "Gói này rẻ hơn gói của chúng ta.",
    ],
  ],
  [
    "3. Một đối tượng nổi bật trong nhóm",
    "the + -est / most / least",
    "Of all hoặc in the team giúp xác định nhóm. Fast → faster → fastest. Good và well → better → best. Bad và badly → worse → worst. Tránh the most fastest.",
    [
      "Of all the entries, this design is the most original.",
      "Trong tất cả các bài dự thi, thiết kế này độc đáo nhất.",
    ],
    [
      "This is the best way to reduce waiting times.",
      "Đây là cách tốt nhất để giảm thời gian chờ.",
    ],
    [
      "The third option is the least reliable.",
      "Phương án thứ ba kém tin cậy nhất.",
    ],
  ],
  [
    "4. Chênh lệch nhiều hay ít?",
    "much / far / even / slightly + dạng so sánh hơn",
    "Much và far nhấn mạnh khoảng cách lớn. Even nghĩa là còn… hơn, slightly hoặc somewhat chỉ chênh lệch nhỏ. Đặt chúng trước dạng so sánh, không đặt sát than. Very dùng với dạng gốc.",
    [
      "The second build is much faster than the first.",
      "Bản dựng thứ hai nhanh hơn bản đầu rất nhiều.",
    ],
    [
      "The final design is even clearer than the draft.",
      "Thiết kế cuối còn rõ ràng hơn cả bản nháp.",
    ],
    [
      "Demand was slightly weaker than expected.",
      "Nhu cầu thấp hơn dự kiến một chút.",
    ],
  ],
  [
    "5. Gấp bao nhiêu lần?",
    "twice / three times + as … as",
    "Twice nghĩa là gấp đôi. Từ ba lần trở lên dùng số + times. Với số lượng, chọn many cho danh từ đếm được và much cho danh từ không đếm được. Tránh two as hoặc three time.",
    [
      "The new server is twice as fast as the old one.",
      "Máy chủ mới nhanh gấp đôi máy chủ cũ.",
    ],
    [
      "We received three times as many entries as last year.",
      "Chúng tôi nhận được số bài dự thi gấp ba năm ngoái.",
    ],
  ],
  [
    "6. Số lượng và thời gian",
    "fewer + danh từ đếm được / less + danh từ không đếm được",
    "Đếm từng lần gián đoạn thì dùng fewer interruptions. Đo tổng thời gian thì dùng less time. Đặt mức chênh lệch trước less hoặc more.",
    [
      "We had fewer interruptions than last week.",
      "Chúng tôi gặp ít lần gián đoạn hơn tuần trước.",
    ],
    [
      "The meeting took one hour less than we expected.",
      "Cuộc họp ngắn hơn dự kiến một giờ.",
    ],
  ],
  [
    "7. Tốc độ và hạn chót",
    "as … as possible / no later than + mốc giờ",
    "As soon as possible nhấn mạnh thời điểm sớm nhất có thể. As quickly as possible nhấn mạnh tốc độ. No later than đặt giới hạn và bao gồm đúng mốc đó. Tránh no latest than.",
    [
      "Please resume testing as soon as possible.",
      "Vui lòng tiếp tục kiểm thử sớm nhất có thể.",
    ],
    [
      "Please compile the figures as quickly as possible.",
      "Hãy tổng hợp số liệu nhanh nhất có thể.",
    ],
    [
      "Please send the outline no later than noon.",
      "Vui lòng gửi đề cương chậm nhất vào buổi trưa.",
    ],
  ],
  [
    "8. Mức thay đổi và mức cuối",
    "increase / reduce + by … / to …",
    "By chỉ phần chênh lệch, to chỉ kết quả. Tăng từ 20 lên 50 đô la tức tăng 30 đô la, bằng 150% mức ban đầu. Mức cuối bằng 250% mức đầu. Đừng nhầm tăng 150% với tăng lên 150%.",
    [
      "The monthly fee increased by $30, from $20 to $50.",
      "Phí hằng tháng tăng thêm 30 đô la, từ 20 lên 50 đô la.",
    ],
    [
      "We reduced the fee by $10 to $40.",
      "Chúng tôi giảm phí 10 đô la, xuống còn 40 đô la.",
    ],
  ],
];
const translations = [
  [
    "Phiên bản mới ổn định như phiên bản cũ.",
    "The new version is as stable as the old one.",
    "Dùng as + tính từ gốc + as để so sánh ngang bằng.",
  ],
  [
    "Mai phản hồi nhanh hơn tôi nhiều.",
    "Mai responds much faster than I do.",
    "Much nhấn mạnh faster. Do thay cho respond.",
  ],
  [
    "Đây là cách hiệu quả nhất để phân chia công việc.",
    "This is the most efficient way to divide the work.",
    "The most efficient chỉ cách hiệu quả nhất trong các cách được xét.",
  ],
  [
    "Hệ thống mới tạo được số báo cáo gấp đôi hệ thống cũ.",
    "The new system generates twice as many reports as the old one.",
    "Reports đếm được nên dùng twice as many.",
  ],
  [
    "Chúng tôi đã giảm chi phí 20%, xuống còn 800 đô la.",
    "We reduced costs by 20 percent to $800.",
    "By chỉ mức giảm, to chỉ chi phí sau khi giảm.",
  ],
  [
    "Hãy gửi đề cương chậm nhất vào thứ Sáu.",
    "Please send the outline no later than Friday.",
    "No later than bao gồm cả thứ Sáu.",
  ],
  [
    "Chúng tôi quyết định tiếp tục kiểm thử sớm nhất có thể.",
    "We decided to resume testing as soon as possible.",
    "Decide to + động từ gốc, sau resume có thể dùng V-ing.",
  ],
  [
    "Tuần này dịch vụ ít bị gián đoạn hơn tuần trước.",
    "There have been fewer service interruptions this week than last week.",
    "Interruptions là danh từ đếm được số nhiều.",
  ],
  [
    "So với trước đây, nhóm mất ít thời gian hơn để tổng hợp dữ liệu.",
    "The team spends less time compiling data than before.",
    "Time chỉ thời lượng nên dùng less. Sau spend time dùng V-ing.",
  ],
  [
    "Biểu đồ nào truyền đạt kết quả rõ ràng nhất?",
    "Which chart conveys the results most clearly?",
    "Most clearly bổ nghĩa cho conveys, diễn tả cách truyền đạt.",
  ],
  [
    "Khách hàng có quyền rút lại yêu cầu trong vòng 30 ngày.",
    "Customers are entitled to withdraw their requests within 30 days.",
    "Be entitled to + động từ chỉ quyền được làm gì. Within giới hạn thời gian.",
  ],
  [
    "Chúng ta có thể ra mắt sớm hơn mà không làm giảm chất lượng không?",
    "Can we launch earlier without compromising quality?",
    "Earlier là dạng so sánh hơn của early. Sau without dùng V-ing.",
  ],
];
const speech = [
  [
    "Last month, our support team tested two ways to handle customer requests.",
    "Tháng trước, nhóm hỗ trợ của chúng tôi thử hai cách xử lý yêu cầu của khách hàng.",
  ],
  [
    "We divided the team into two groups.",
    "Chúng tôi chia đội thành hai nhóm.",
  ],
  [
    "The first group used email, while the second used a shared dashboard.",
    "Nhóm thứ nhất dùng email, còn nhóm thứ hai dùng chung một bảng theo dõi.",
  ],
  [
    "The dashboard helped us spot duplicate requests and focus on urgent cases.",
    "Bảng theo dõi giúp chúng tôi phát hiện yêu cầu trùng lặp và tập trung vào các trường hợp khẩn cấp.",
  ],
  [
    "On average, the second group replied in ten minutes, five minutes faster than the first group.",
    "Trung bình, nhóm thứ hai trả lời trong mười phút, nhanh hơn nhóm thứ nhất năm phút.",
  ],
  [
    "However, an alert interrupted our work every time a new request came in.",
    "Tuy nhiên, cứ có yêu cầu mới là một thông báo lại làm gián đoạn công việc.",
  ],
  [
    "We decided to keep alerts only for the most urgent cases.",
    "Chúng tôi quyết định chỉ giữ thông báo cho các trường hợp khẩn cấp nhất.",
  ],
  [
    "When we resumed the trial, both groups were just as accurate as before.",
    "Khi tiếp tục thử nghiệm, cả hai nhóm vẫn làm việc chính xác như trước.",
  ],
  [
    "On Friday, I’ll present the results and outline how we can reduce waiting times without compromising quality.",
    "Thứ Sáu tới, tôi sẽ trình bày kết quả và nêu cách giảm thời gian chờ mà vẫn giữ được chất lượng.",
  ],
];
const discussion = [
  "Which group replied faster, and by how many minutes?",
  "Why did the team change the alert settings?",
  "Which tasks interrupt your work most often?",
  "How do you decide which customer requests are the most urgent?",
  "Is a shared dashboard as useful as email for your team? Why?",
  "How could your team reduce waiting times without compromising quality?",
  "What information would you include in a report comparing two tools?",
  "How would you present the results to a client in two sentences?",
];

const notes = [
  [
    "Phân công và quyền lợi",
    [
      [
        "division",
        "Phòng ban trong công ty hoặc sự phân chia.",
        [
          "Our sales [division] is hiring.",
          "Phòng kinh doanh của chúng tôi đang tuyển người.",
        ],
        [
          "A clear [division] of work saves time.",
          "Phân chia công việc rõ ràng giúp tiết kiệm thời gian.",
        ],
      ],
      [
        "divide into / be divided into",
        "Chia thành các phần. Dùng among khi nói đến những người nhận việc.",
        [
          "We [divided] the guide [into] three parts.",
          "Chúng tôi chia tài liệu hướng dẫn thành ba phần.",
        ],
        [
          "The work [is divided into] small tasks.",
          "Công việc được chia thành các nhiệm vụ nhỏ.",
        ],
        [
          "Mai [divided] the work [among] four interns.",
          "Mai chia việc cho bốn thực tập sinh.",
        ],
      ],
      [
        "generate interest",
        "Khơi gợi sự quan tâm.",
        [
          "The demo [generated interest] in our app.",
          "Buổi trình diễn khiến mọi người quan tâm đến ứng dụng của chúng tôi.",
        ],
      ],
      [
        "withdraw",
        "Rút lại điều đã đưa ra. Dạng quá khứ là withdrew, phân từ là withdrawn.",
        [
          "The supplier [withdrew] its proposal yesterday.",
          "Nhà cung cấp rút lại đề xuất hôm qua.",
        ],
      ],
      [
        "within",
        "Trong vòng một khoảng thời gian, chậm nhất khi hết khoảng đó.",
        [
          "Please reply [within] two working days.",
          "Vui lòng trả lời trong vòng hai ngày làm việc.",
        ],
      ],
      [
        "be entitled to",
        "Có quyền hưởng một thứ hoặc làm một việc.",
        [
          "Staff members [are entitled to] paid leave.",
          "Nhân viên được hưởng ngày nghỉ có lương.",
        ],
        [
          "You [are entitled to] cancel the order.",
          "Bạn có quyền hủy đơn hàng.",
        ],
      ],
      [
        "security officer",
        "Nhân viên an ninh.",
        [
          "A [security officer] checked our badges.",
          "Một nhân viên an ninh kiểm tra thẻ của chúng tôi.",
        ],
      ],
      [
        "while on duty",
        "Trong khi làm nhiệm vụ, trong ca trực.",
        [
          "Keep your phone on [while on duty].",
          "Hãy bật điện thoại trong ca trực.",
        ],
      ],
      [
        "meditation",
        "Thiền. Phân biệt với medication là thuốc điều trị.",
        [
          "I practice [meditation] before work.",
          "Tôi tập thiền trước khi làm việc.",
        ],
        ["She keeps her [medication] in her bag.", "Cô ấy để thuốc trong túi."],
      ],
      [
        "compromise",
        "Thỏa hiệp về một vấn đề hoặc gây tổn hại đến điều quan trọng.",
        [
          "Both teams [compromised] on the schedule.",
          "Hai nhóm đã nhượng bộ nhau về lịch làm việc.",
        ],
        [
          "Rushing the tests could [compromise] quality.",
          "Kiểm thử vội vàng có thể làm giảm chất lượng.",
        ],
      ],
      [
        "decide to / decide whether to",
        "Quyết định làm gì hoặc cân nhắc giữa các lựa chọn.",
        ["We [decided to] wait.", "Chúng tôi quyết định chờ."],
        [
          "We must [decide whether to] hire or train staff.",
          "Chúng ta phải quyết định tuyển người hay đào tạo nhân viên.",
        ],
      ],
      [
        "focus on",
        "Tập trung vào một việc. On là giới từ, theo sau là danh từ hoặc V-ing.",
        [
          "Please [focus on] the main issue.",
          "Hãy tập trung vào vấn đề chính.",
        ],
        [
          "We [focus on] helping new users.",
          "Chúng tôi tập trung hỗ trợ người dùng mới.",
        ],
      ],
    ],
  ],
  [
    "Giao tiếp với khách hàng",
    [
      [
        "hand out",
        "Phát cho nhiều người, gần nghĩa với pass out khi nói về tài liệu.",
        ["Please [hand out] the forms.", "Hãy phát các biểu mẫu."],
        [
          "Mai [passed out] copies of the agenda.",
          "Mai phát các bản chương trình họp.",
        ],
      ],
      [
        "hand out flyers",
        "Phát tờ rơi.",
        [
          "We [handed out flyers] at the station.",
          "Chúng tôi phát tờ rơi ở nhà ga.",
        ],
      ],
      [
        "convey / transport",
        "Cả hai có thể diễn tả việc vận chuyển. Để truyền đạt ý tưởng, dùng convey.",
        [
          "Pipes [convey] water to the factory.",
          "Đường ống dẫn nước đến nhà máy.",
        ],
        [
          "We [transport] the boxes by truck.",
          "Chúng tôi vận chuyển các thùng hàng bằng xe tải.",
        ],
        [
          "Her words [conveyed] a sense of hope.",
          "Lời cô ấy truyền tải niềm hy vọng.",
        ],
      ],
      [
        "do your best to",
        "Cố gắng hết sức để làm gì.",
        [
          "Please [do your best to] arrive on time.",
          "Bạn hãy cố gắng hết sức để đến đúng giờ.",
        ],
      ],
      [
        "courteous",
        "Lịch sự, nhã nhặn khi giao tiếp.",
        [
          "The agent was [courteous] to every caller.",
          "Nhân viên trực tổng đài lịch sự với mọi người gọi đến.",
        ],
      ],
      [
        "manner",
        "Cách thức, thái độ hoặc phong thái. In a courteous manner nghĩa là một cách lịch sự.",
        [
          "She handled the complaint [in a courteous manner].",
          "Cô ấy xử lý khiếu nại một cách lịch sự.",
        ],
      ],
      [
        "confidential information",
        "Thông tin cần được giữ kín.",
        [
          "Please do not share [confidential information] in this chat.",
          "Vui lòng không chia sẻ thông tin mật trong cuộc trò chuyện này.",
        ],
      ],
      [
        "in duplicate",
        "Làm thành hai bản giống nhau.",
        [
          "Please submit the form [in duplicate].",
          "Vui lòng nộp hai bản giống nhau của biểu mẫu.",
        ],
      ],
    ],
  ],
  [
    "So sánh và số liệu",
    [
      [
        "accurate / accurately",
        "Chính xác. Tính từ mô tả danh từ, trạng từ mô tả hành động.",
        ["We need [accurate] figures.", "Chúng tôi cần số liệu chính xác."],
        [
          "This tool measures speed [accurately].",
          "Công cụ này đo tốc độ chính xác.",
        ],
      ],
      [
        "proposed",
        "Được đề xuất. Phân từ quá khứ có thể bổ nghĩa cho cả vật và người, tùy nghĩa.",
        [
          "The [proposed] bridge will shorten the trip.",
          "Cây cầu được đề xuất sẽ rút ngắn chuyến đi.",
        ],
        [
          "The [invited] guests arrived early.",
          "Các vị khách được mời đã đến sớm.",
        ],
      ],
      [
        "much / far / even",
        "Đứng trước dạng so sánh hơn để nhấn mạnh, không đặt giữa tính từ so sánh và than.",
        [
          "This route is [much shorter] than ours.",
          "Tuyến đường này ngắn hơn tuyến của chúng ta nhiều.",
        ],
        [
          "The figures are [far more accurate] now.",
          "Số liệu giờ chính xác hơn rất nhiều.",
        ],
        [
          "The next train is [even faster].",
          "Chuyến tàu sau còn nhanh hơn nữa.",
        ],
      ],
      [
        "twice / three times",
        "Gấp đôi, gấp ba. Times có s khi đi với three.",
        [
          "The blue pass costs [twice] as much as the red one.",
          "Vé xanh dương đắt gấp đôi vé đỏ.",
        ],
        [
          "We sold [three times] as many tickets as yesterday.",
          "Chúng tôi bán được số vé gấp ba hôm qua.",
        ],
      ],
      [
        "of all",
        "Trong số tất cả, thường đi với so sánh nhất.",
        [
          "[Of all] the proposals, this one costs the least.",
          "Trong tất cả các đề xuất, đề xuất này tốn ít chi phí nhất.",
        ],
      ],
      [
        "domestic / domestically",
        "Trong nước, nội địa. Dùng trạng từ domestically để bổ nghĩa cho built.",
        [
          "Sales in the [domestic] market grew.",
          "Doanh số ở thị trường trong nước đã tăng.",
        ],
        [
          "These buses were built [domestically].",
          "Những xe buýt này được sản xuất trong nước.",
        ],
      ],
      [
        "reflect",
        "Phản ánh, cho thấy.",
        [
          "The survey results [reflect] a change in demand.",
          "Kết quả khảo sát phản ánh sự thay đổi về nhu cầu.",
        ],
      ],
      [
        "somewhat",
        "Hơi, phần nào, gần nghĩa với a little.",
        [
          "The final cost was [somewhat] higher than expected.",
          "Chi phí cuối cùng hơi cao hơn dự kiến.",
        ],
        [
          "The trip took [a little] longer than usual.",
          "Chuyến đi lâu hơn thường lệ một chút.",
        ],
      ],
      [
        "increase by / increase to",
        "By chỉ mức tăng. To chỉ giá trị cuối cùng.",
        ["The price [increased by] $30.", "Giá tăng thêm 30 đô la."],
        ["The price [increased to] $50.", "Giá tăng lên 50 đô la."],
      ],
      [
        "as quickly as possible",
        "Nhanh nhất có thể. Quickly bổ nghĩa cho động từ.",
        [
          "We will process your request [as quickly as possible].",
          "Chúng tôi sẽ xử lý yêu cầu của bạn nhanh nhất có thể.",
        ],
      ],
    ],
  ],
  [
    "Thư mời triển lãm",
    [
      [
        "gallery",
        "Phòng trưng bày tranh hoặc thư viện ảnh. Collection mới là bộ sưu tập tác phẩm.",
        ["The [gallery] opens at ten.", "Phòng tranh mở cửa lúc mười giờ."],
        [
          "Tap the image to open the photo [gallery].",
          "Chạm vào ảnh để mở thư viện ảnh.",
        ],
        [
          "Her [collection] includes six oil paintings.",
          "Bộ sưu tập của cô ấy có sáu bức tranh sơn dầu.",
        ],
      ],
      [
        "be pleased to",
        "Vui lòng, hân hạnh làm gì trong thư trang trọng.",
        [
          "We [are pleased to] invite you to our opening.",
          "Chúng tôi hân hạnh mời bạn đến dự buổi khai mạc.",
        ],
      ],
      [
        "as part of",
        "Là một phần của hoạt động hoặc chương trình.",
        [
          "We held a workshop [as part of] the exhibition.",
          "Chúng tôi tổ chức một buổi thực hành trong khuôn khổ triển lãm.",
        ],
      ],
      [
        "particularly impressed",
        "Đặc biệt ấn tượng. Trạng từ có thể đứng giữa be và phân từ dùng như tính từ.",
        [
          "I was [particularly impressed] with the colors.",
          "Tôi đặc biệt ấn tượng với màu sắc.",
        ],
      ],
      [
        "stun / stunning",
        "Stun làm ai sững sờ. Stunning mô tả thứ gây ấn tượng mạnh, thường vì rất đẹp.",
        [
          "The news [stunned] the entire team.",
          "Tin đó khiến cả nhóm sững sờ.",
        ],
        [
          "The artist showed us a [stunning] portrait.",
          "Họa sĩ cho chúng tôi xem một bức chân dung tuyệt đẹp.",
        ],
      ],
      [
        "exhibition",
        "Buổi triển lãm, sự trưng bày.",
        [
          "These paintings are available for [exhibition] and sale.",
          "Những bức tranh này có thể được trưng bày và bán.",
        ],
      ],
      [
        "treatment",
        "Cách đối xử hoặc việc điều trị, tùy ngữ cảnh.",
        [
          "All entrants deserve fair [treatment].",
          "Mọi thí sinh xứng đáng được đối xử công bằng.",
        ],
        [
          "He returned to work after [treatment].",
          "Anh ấy đi làm lại sau khi điều trị.",
        ],
      ],
      [
        "compensation",
        "Thù lao cho công việc hoặc khoản bồi thường thiệt hại.",
        [
          "We discussed [compensation] for the design work.",
          "Chúng tôi trao đổi về thù lao thiết kế.",
        ],
        [
          "The airline offered [compensation] for the delay.",
          "Hãng hàng không đề nghị bồi thường vì chuyến bay bị trễ.",
        ],
      ],
      [
        "further details",
        "Thông tin chi tiết bổ sung.",
        [
          "Contact the gallery for [further details].",
          "Liên hệ phòng tranh để biết thêm chi tiết.",
        ],
      ],
      [
        "if so",
        "Nếu đúng như vậy, thay cho điều vừa được nêu.",
        [
          "Are you interested? [If so], please call me.",
          "Bạn có quan tâm không? Nếu có, hãy gọi tôi.",
        ],
      ],
      [
        "so long as / as long as",
        "Miễn là, theo sau là một mệnh đề nêu điều kiện.",
        [
          "You may enter [so long as] you register first.",
          "Bạn được tham gia miễn là đăng ký trước.",
        ],
        [
          "We can wait [as long as] you confirm today.",
          "Chúng tôi có thể chờ miễn là bạn xác nhận hôm nay.",
        ],
      ],
    ],
  ],
  [
    "Cuộc thi và bình chọn",
    [
      [
        "contest",
        "Cuộc thi.",
        [
          "Our city is holding a logo [contest].",
          "Thành phố chúng tôi đang tổ chức một cuộc thi thiết kế logo.",
        ],
      ],
      [
        "entry / entrant",
        "Entry là bài dự thi, entrant là người dự thi.",
        [
          "The winning [entry] shows a train.",
          "Bài đoạt giải có hình một đoàn tàu.",
        ],
        [
          "Each [entrant] can submit two designs.",
          "Mỗi thí sinh có thể nộp hai thiết kế.",
        ],
      ],
      [
        "be related to",
        "Có liên quan đến một chủ đề. Dùng giới từ to.",
        [
          "The logo must [be related to] public transport.",
          "Logo phải liên quan đến giao thông công cộng.",
        ],
      ],
      [
        "relevant to",
        "Có liên quan trực tiếp hoặc phù hợp với vấn đề đang xét. Relevant là tính từ.",
        [
          "Is this detail [relevant to] the contest?",
          "Chi tiết này có liên quan đến cuộc thi không?",
        ],
      ],
      [
        "involve",
        "Bao gồm hoặc đòi hỏi. Theo sau là danh từ hoặc V-ing, không tự động thay cho relevant.",
        ["The project [involves] three teams.", "Dự án có ba nhóm tham gia."],
        [
          "The job [involves] reviewing entries.",
          "Công việc này bao gồm việc xem xét các bài dự thi.",
        ],
      ],
      [
        "ballot / cast a ballot",
        "Lá phiếu, bỏ phiếu.",
        [
          "Mark one choice on the [ballot].",
          "Hãy đánh dấu một lựa chọn trên lá phiếu.",
        ],
        [
          "Visitors can [cast a ballot] at the station.",
          "Khách tham quan có thể bỏ phiếu ở nhà ga.",
        ],
      ],
      [
        "finalist",
        "Người hoặc tác phẩm lọt vào vòng chung kết, chưa chắc đoạt giải.",
        [
          "The judges selected thirty [finalists].",
          "Ban giám khảo đã chọn ba mươi người vào vòng chung kết.",
        ],
      ],
      [
        "round-trip ticket",
        "Vé khứ hồi, gồm cả lượt đi và lượt về.",
        [
          "I bought a [round-trip ticket] to Kyoto.",
          "Tôi mua vé khứ hồi đi Kyoto.",
        ],
      ],
      [
        "on behalf of",
        "Thay mặt một người hoặc tổ chức.",
        [
          "[On behalf of] the team, I thank you for your help.",
          "Thay mặt nhóm, tôi cảm ơn bạn vì đã giúp đỡ.",
        ],
      ],
    ],
  ],
];

const artCaptions = [
  "Đường truyền bị ngắt giữa lúc hai máy đang kết nối.",
  "Một đầu việc được chia thành ba phần.",
  "Tấm pin mặt trời tạo ra điện.",
  "Người gửi rút lại đề xuất đã nộp.",
  "Thẻ nhân viên cho phép nhận một cốc cà phê miễn phí.",
  "Đồng hồ đo cho thấy áp lực giảm.",
  "Hai bên cùng nhượng bộ và gặp nhau ở giữa.",
  "Chọn một trong hai phương án.",
  "Nhấn phát để tiếp tục sau khi tạm dừng.",
  "Đề cương chỉ nêu các ý chính.",
  "Kính lúp tập trung vào một chi tiết.",
  "Chi phí giảm từ 100 xuống 80 đô la.",
  "Hợp đồng chấm dứt tại ngày được đánh dấu.",
  "Xuất trình phiếu giảm giá 10% tại quầy.",
  "Xe tải nhỏ vận chuyển hàng trên quãng đường ngắn.",
  "Hai bản tài liệu giống hệt nhau.",
  "Hai người trao đổi qua tin nhắn.",
  "Thông tin được mở khóa để công bố.",
  "Nhiều hình dạng khác nhau trong cùng một bộ.",
  "Ba nguồn dữ liệu được tổng hợp thành một danh sách.",
];

export const responseTimes = [
  [
    5,
    "Mai is the fastest of the three.",
    "Mai phản hồi nhanh nhất trong ba người.",
    "So với cả nhóm, Mai mất ít thời gian nhất.",
  ],
  [
    10,
    "Mai replies as quickly as Linh does.",
    "Mai trả lời nhanh bằng Linh.",
    "Hai người cùng mất 10 phút. Giữ quickly giữa hai từ as.",
  ],
  [
    15,
    "Mai replies faster than Nam does.",
    "Mai trả lời nhanh hơn Nam.",
    "Mai mất ít hơn Nam 5 phút. Dùng faster than để so sánh hai người.",
  ],
];

export default {
  id: "05-comparisons",
  title: "Unit 05 · Comparisons",
  topic: "A faster way to reply",
  intro:
    "Các quy tắc và ví dụ bổ sung dưới đây giải thích cách chọn đáp án ở trang 50–51. Trước khi chọn dạng từ, hãy xác định bạn đang so sánh đặc điểm, cách làm hay số lượng.",
  review: "Ôn so sánh bằng, hơn và nhất",
  translationInstructions:
    "Bài tập bổ sung · Hãy tự dịch trước khi mở đáp án và xem cách chọn cấu trúc.",
  words,
  artCaptions,
  notes,
  grammar,
  groups,
  translations,
  speech,
  discussion,
};
