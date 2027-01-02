const words = [
  [
    "reserve",
    "/rɪˈzɝːv/",
    "v.",
    "đặt trước, dành riêng, bảo lưu quyền",
    [
      "reservation (n.) việc đặt chỗ",
      "reserved (adj.) đã được đặt, kín đáo",
      "book, set aside",
    ],
    [
      "reserve a seat in advance",
      "reserve the right to do something",
      "a reserved seat · ghế đã có người đặt",
    ],
    [
      [
        "Guests can reserve their seats by signing up in advance.",
        "Khách có thể giữ chỗ bằng cách đăng ký trước.",
      ],
      [
        "We reserve the right to include other visitors in your tour.",
        "Chúng tôi bảo lưu quyền ghép thêm khách khác vào chuyến tham quan của bạn.",
      ],
    ],
    [
      "I reserved a room that has a projector.",
      "Tôi đã đặt một phòng có máy chiếu.",
    ],
  ],
  [
    "partner",
    "/ˈpɑrtnɚ/",
    "v., n.",
    "hợp tác, đối tác, cộng sự",
    [
      "partnership (n.) quan hệ hợp tác",
      "business partner (n.) đối tác kinh doanh",
      "collaborate, team up",
    ],
    [
      "partner with someone to do something",
      "in partnership with",
      "a line of clothing · dòng sản phẩm thời trang",
    ],
    [
      [
        "Ms. Sahu partnered with designer Sangita Doshi to develop a line of clothing.",
        "Bà Sahu hợp tác với nhà thiết kế Sangita Doshi để phát triển một dòng sản phẩm thời trang.",
      ],
    ],
    [
      "We partnered with a studio that designs mobile apps.",
      "Chúng tôi hợp tác với một công ty chuyên thiết kế ứng dụng di động.",
    ],
  ],
  [
    "determine",
    "/dɪˈtɝːmɪn/",
    "v.",
    "xác định, quyết định",
    [
      "determination (n.) sự xác định, quyết tâm",
      "determined (adj.) quyết tâm",
      "establish, decide",
    ],
    [
      "determine whether to proceed",
      "determine to do something · quyết định làm gì (trang trọng)",
      "be determined to do something · quyết tâm",
      "on the basis of · dựa trên",
    ],
    [
      [
        "Ms. Sahu’s salary is determined on the basis of work experience.",
        "Lương của bà Sahu được xác định dựa trên kinh nghiệm làm việc.",
      ],
    ],
    [
      "The tests will determine whether to release the update.",
      "Kết quả kiểm thử sẽ quyết định có phát hành bản cập nhật hay không.",
    ],
  ],
  [
    "examine",
    "/ɪɡˈzæmɪn/",
    "v.",
    "xem xét kỹ, kiểm tra, khảo sát",
    [
      "examination (n.) sự kiểm tra, kỳ thi",
      "examiner (n.) người kiểm tra",
      "inspect, review",
    ],
    ["examine something thoroughly", "examine a plan", "examine the evidence"],
    [
      [
        "Ms. Cohen examined the detailed business plan.",
        "Bà Cohen đã xem xét bản kế hoạch kinh doanh chi tiết.",
      ],
    ],
    [
      "We examined the logs that the client sent us.",
      "Chúng tôi đã kiểm tra nhật ký hệ thống mà khách hàng gửi.",
    ],
  ],
  [
    "handle",
    "/ˈhændəl/",
    "v.",
    "xử lý, giải quyết, ứng xử với",
    [
      "handling (n.) việc xử lý",
      "handler (n.) người xử lý",
      "deal with, address, take care of",
    ],
    [
      "handle a complaint",
      "handle a difficult situation",
      "handle something directly · trực tiếp xử lý",
    ],
    [
      [
        "Yanow Gallery handles all artwork sales directly.",
        "Phòng tranh Yanow trực tiếp xử lý mọi giao dịch bán tác phẩm nghệ thuật.",
      ],
    ],
    [
      "Who handles requests that arrive after hours?",
      "Ai xử lý những yêu cầu đến ngoài giờ làm việc?",
    ],
  ],
  [
    "coordinate",
    "/koʊˈɔrdəˌneɪt/",
    "v.",
    "phối hợp, điều phối, sắp xếp",
    [
      "coordination (n.) sự phối hợp",
      "coordinator (n.) điều phối viên",
      "organize, arrange",
    ],
    [
      "coordinate with a team",
      "coordinate construction",
      "work closely with someone",
    ],
    [
      [
        "Linfield Utilities is planning to work closely with city officials to coordinate the construction.",
        "Công ty dịch vụ tiện ích Linfield dự định phối hợp chặt chẽ với giới chức thành phố để điều phối việc xây dựng.",
      ],
    ],
    [
      "Lan, who leads the design team, will coordinate the launch.",
      "Lan, trưởng nhóm thiết kế, sẽ điều phối đợt ra mắt.",
    ],
  ],
  [
    "maintain",
    "/meɪnˈteɪn/",
    "v.",
    "duy trì, giữ gìn, bảo trì",
    [
      "maintenance (n.) việc bảo trì, duy trì",
      "maintainable (adj.) dễ bảo trì",
      "keep, preserve, service",
    ],
    [
      "maintain good health",
      "maintain a key position in the market",
      "routine maintenance · bảo trì định kỳ",
    ],
    [
      [
        "We have trained personnel available to help you maintain your car.",
        "Chúng tôi có sẵn nhân viên được đào tạo để giúp bạn bảo dưỡng xe.",
      ],
    ],
    [
      "The engineers who maintain this service work in shifts.",
      "Các kỹ sư bảo trì dịch vụ này làm việc theo ca.",
    ],
  ],
  [
    "ensure",
    "/ɪnˈʃʊr/",
    "v.",
    "đảm bảo một kết quả hoặc điều kiện",
    [
      "sure (adj.) chắc chắn",
      "make sure, make certain",
      "assure (v.) cam đoan với ai",
    ],
    ["ensure that + mệnh đề", "ensure safety", "assure someone that + mệnh đề"],
    [
      [
        "Please ensure that vehicles are not permitted to park in the area.",
        "Hãy đảm bảo các phương tiện không được phép đỗ trong khu vực này.",
      ],
      [
        "We would like to assure you that business will continue as usual.",
        "Chúng tôi xin cam đoan với quý vị rằng hoạt động kinh doanh sẽ tiếp tục như thường lệ.",
      ],
    ],
    [
      "These checks ensure that every invoice has a reference number.",
      "Các bước kiểm tra này đảm bảo mỗi hóa đơn đều có mã tham chiếu.",
    ],
  ],
  [
    "avoid",
    "/əˈvɔɪd/",
    "v.",
    "tránh, ngăn ngừa",
    [
      "avoidance (n.) sự né tránh",
      "avoidable (adj.) có thể tránh",
      "unavoidable (adj.) không thể tránh",
      "prevent, stay away from",
    ],
    [
      "avoid damage",
      "avoid doing something · không dùng avoid to do",
      "avoid delays",
    ],
    [
      [
        "To avoid any delays, please place your next order by March 14.",
        "Để tránh chậm trễ, vui lòng đặt đơn hàng tiếp theo chậm nhất vào ngày 14 tháng 3.",
      ],
      [
        "Please avoid placing your bags on the bus’s empty seats.",
        "Vui lòng tránh đặt túi lên ghế trống trên xe buýt.",
      ],
    ],
    [
      "We avoid scheduling calls during the lunch break.",
      "Chúng tôi tránh xếp lịch gọi vào giờ nghỉ trưa.",
    ],
  ],
  [
    "consist",
    "/kənˈsɪst/",
    "v.",
    "gồm có, bao gồm",
    ["constituent (n.) thành phần", "be composed of, be made up of"],
    [
      "consist of + các thành phần",
      "be made of + vật liệu",
      "Không dùng is consisted of.",
    ],
    [
      [
        "The Davis Suite consists of a private bedroom, a separate living room and a balcony.",
        "Phòng suite Davis gồm một phòng ngủ riêng, một phòng khách tách biệt và một ban công.",
      ],
    ],
    [
      "The team consists of two developers and a designer.",
      "Nhóm gồm hai lập trình viên và một nhà thiết kế.",
    ],
  ],
  [
    "follow",
    "/ˈfɑːloʊ/",
    "v.",
    "làm theo, theo sau, tiếp nối",
    [
      "following (prep.) sau",
      "following (adj.) tiếp theo, sau đây",
      "follower (n.) người theo dõi",
      "obey, come after",
    ],
    [
      "follow the instructions",
      "be followed by · tiếp theo là",
      "the following day · ngày hôm sau",
    ],
    [
      [
        "In case of a paper jam, follow the instructions on the side of the copier.",
        "Nếu bị kẹt giấy, hãy làm theo hướng dẫn ở bên hông máy photocopy.",
      ],
      [
        "Mr. Shah’s keynote speech will be followed by a banquet in the dining hall.",
        "Sau bài phát biểu chính của ông Shah sẽ là tiệc chiêu đãi tại phòng ăn.",
      ],
    ],
    [
      "Please follow the steps that appear on your screen.",
      "Vui lòng làm theo các bước hiện trên màn hình.",
    ],
  ],
  [
    "enforce",
    "/ɪnˈfɔrs/",
    "v.",
    "thực thi, buộc tuân thủ quy định",
    [
      "enforcement (n.) việc thực thi",
      "enforceable (adj.) có thể thi hành",
      "apply, uphold",
    ],
    [
      "enforce regulations",
      "enforce a policy",
      "law enforcement · việc thực thi pháp luật",
    ],
    [
      [
        "The city of Cordova is enforcing new traffic regulations.",
        "Thành phố Cordova đang thực thi các quy định giao thông mới.",
      ],
    ],
    [
      "The app enforces the rules that managers set.",
      "Ứng dụng thực thi các quy tắc do người quản lý đặt ra.",
    ],
  ],
  [
    "establish",
    "/ɪˈstæblɪʃ/",
    "v.",
    "thành lập, thiết lập, xác lập",
    [
      "establishment (n.) sự thành lập, cơ sở",
      "established (adj.) đã được xác lập, có uy tín",
      "set up, build",
    ],
    [
      "establish a sense of trust",
      "establish a company",
      "establish a procedure",
    ],
    [
      [
        "The best salespeople establish a sense of trust with their buyers.",
        "Những nhân viên bán hàng giỏi nhất tạo dựng được lòng tin với người mua.",
      ],
    ],
    [
      "We established a process that everyone can follow.",
      "Chúng tôi đã xây dựng một quy trình mà ai cũng có thể làm theo.",
    ],
  ],
  [
    "refrain",
    "/rɪˈfreɪn/",
    "v.",
    "kiềm chế, tự tránh làm một việc",
    ["restraint (n.) sự kiềm chế", "abstain from, avoid"],
    [
      "refrain from doing something",
      "prohibit someone from doing something · cấm ai làm gì",
    ],
    [
      [
        "Please refrain from using mobile phones during the play.",
        "Vui lòng không sử dụng điện thoại di động trong lúc diễn kịch.",
      ],
      [
        "Please refrain from utilizing or publishing any of the material.",
        "Vui lòng không sử dụng hoặc công bố bất kỳ phần nào của tài liệu.",
      ],
    ],
    [
      "Please refrain from sharing files that contain client details.",
      "Vui lòng không chia sẻ các tệp chứa thông tin khách hàng.",
    ],
  ],
  [
    "cause",
    "/kɔz/",
    "v., n.",
    "gây ra, khiến, nguyên nhân",
    [
      "causal (adj.) thuộc quan hệ nhân quả",
      "cause (n.) nguyên nhân",
      "induce, bring about",
    ],
    [
      "cause a delay",
      "cause someone to do something",
      "the cause of a problem",
    ],
    [
      [
        "Some foods cause allergic reactions in certain people.",
        "Một số thực phẩm gây phản ứng dị ứng ở một số người.",
      ],
    ],
    [
      "We found the setting that caused the app to freeze.",
      "Chúng tôi đã tìm ra thiết lập khiến ứng dụng bị treo.",
    ],
  ],
  [
    "enroll",
    "/ɪnˈroʊl/",
    "v.",
    "đăng ký học, ghi danh, nhận vào học",
    [
      "enrollment (n.) việc ghi danh, số người đăng ký",
      "enrolled (adj.) đã ghi danh",
      "sign up, register",
    ],
    [
      "enroll in a course",
      "enroll someone in a program",
      "sign up for / register for a course",
    ],
    [
      [
        "To enroll in the online training course, send an email to the manager.",
        "Để ghi danh khóa đào tạo trực tuyến, hãy gửi email cho quản lý.",
      ],
    ],
    [
      "Everyone who enrolls in the workshop gets a workbook.",
      "Mỗi người đăng ký hội thảo đều nhận được một cuốn bài tập.",
    ],
  ],
  [
    "investigate",
    "/ɪnˈvestəˌɡeɪt/",
    "v.",
    "điều tra, tìm hiểu để làm rõ sự việc",
    [
      "investigation (n.) cuộc điều tra",
      "investigator (n.) điều tra viên",
      "look into, examine",
    ],
    [
      "investigate a complaint",
      "investigate the matter further",
      "investigate why something happened",
    ],
    [
      [
        "We are currently investigating this matter further.",
        "Chúng tôi đang tiếp tục điều tra vấn đề này.",
      ],
    ],
    [
      "The team is investigating an error that occurs at checkout.",
      "Nhóm đang điều tra một lỗi xảy ra khi thanh toán.",
    ],
  ],
  [
    "resign",
    "/rɪˈzaɪn/",
    "v.",
    "từ chức, xin thôi việc",
    [
      "resignation (n.) sự từ chức, đơn xin nghỉ",
      "resigning (V-ing)",
      "step down, quit",
    ],
    [
      "resign as + chức danh",
      "resign from + tổ chức / vị trí",
      "submit a letter of resignation",
    ],
    [
      [
        "Mr. Gregory has resigned as vice president to pursue other activities.",
        "Ông Gregory đã từ chức phó chủ tịch để theo đuổi các hoạt động khác.",
      ],
    ],
    [
      "The manager who hired me resigned last week.",
      "Người quản lý đã tuyển tôi xin nghỉ việc tuần trước.",
    ],
  ],
  [
    "occur",
    "/əˈkɝː/",
    "v.",
    "xảy ra, xuất hiện",
    [
      "occurrence (n.) sự việc, lần xảy ra",
      "occurred, occurring",
      "happen, take place",
    ],
    [
      "occur randomly",
      "occur during a test",
      "Động từ nội động, không dùng was occurred.",
    ],
    [
      [
        "The failure of access seems to be occurring randomly.",
        "Tình trạng không truy cập được dường như xảy ra ngẫu nhiên.",
      ],
      [
        "An error occurred during the trial test.",
        "Một lỗi đã xảy ra trong lần chạy thử.",
      ],
    ],
    [
      "The error occurs only when two users edit the same file.",
      "Lỗi chỉ xảy ra khi hai người cùng chỉnh sửa một tệp.",
    ],
  ],
  [
    "succeed",
    "/səkˈsiːd/",
    "v.",
    "kế nhiệm, nối tiếp, thành công",
    [
      "success (n.) thành công",
      "succession (n.) sự kế vị, chuỗi nối tiếp",
      "successive (adj.) liên tiếp",
      "successful (adj.) thành công",
      "take over from, manage to",
    ],
    [
      "succeed someone as + chức vụ",
      "succeed in doing something",
      "after considerable effort · sau nhiều nỗ lực",
    ],
    [
      [
        "Mr. Wilkinson will succeed Keira Powells, who retired on January 3.",
        "Ông Wilkinson sẽ kế nhiệm bà Keira Powells, người đã nghỉ hưu vào ngày 3 tháng 1.",
      ],
      [
        "After considerable effort, we have succeeded in redesigning the keyboard.",
        "Sau nhiều nỗ lực, chúng tôi đã thiết kế lại bàn phím thành công.",
      ],
    ],
    [
      "The team succeeded in reducing the number of failed payments.",
      "Nhóm đã giảm được số lần thanh toán thất bại.",
    ],
  ],
];

const artCaptions = [
  "Ghế đã được đặt trước cho khách.",
  "Hai đối tác cùng xây dựng một dòng quần áo.",
  "Kinh nghiệm là căn cứ để xác định lương.",
  "Xem kỹ các số liệu trong bản kế hoạch.",
  "Nhân viên xử lý yêu cầu của khách hàng.",
  "Điều phối lịch làm việc của hai nhóm.",
  "Thợ bảo dưỡng xe bằng cờ lê.",
  "Danh sách kiểm tra giúp đảm bảo đủ các bước.",
  "Đổi đường đi để tránh chướng ngại vật.",
  "Ba phần ghép thành một tổng thể.",
  "Làm theo hướng dẫn khi máy in kẹt giấy.",
  "Thực thi quy định cấm đỗ xe.",
  "Dựng nền móng cho một cơ sở mới.",
  "Để điện thoại ở chế độ im lặng trong rạp.",
  "Quân đầu tiên làm cả dãy domino nghiêng theo.",
  "Ghi danh vào một lớp học trực tuyến.",
  "Lần theo dấu vết để tìm nguyên nhân.",
  "Gửi đơn xin thôi việc.",
  "Một lỗi bất ngờ xuất hiện khi chạy thử.",
  "Người kế nhiệm tiếp nhận vai trò từ người tiền nhiệm.",
];

const part5 = [
  [
    "Factory personnel ___ job is to operate industrial machinery must attend a safety course once a year.",
    ["whose", "they", "that", "these"],
    0,
    "Job là công việc của các nhân viên. Dùng whose + danh từ để chỉ sở hữu. Is đi với job.",
  ],
  [
    "Ms. Reston and Mr. Parnthong were two of the senior partners ___ visited the clients last week.",
    ["who", "when", "what", "whose"],
    0,
    "Partners chỉ người. Phía sau thiếu chủ ngữ của visited nên dùng who.",
  ],
  [
    "There is now increased competition among motor vehicle manufacturers ___ has resulted in better cars at lower prices.",
    ["those", "what", "that", "where"],
    2,
    "That thay cho competition, chủ ngữ số ít của has resulted. Manufacturers thuộc cụm among và không quyết định dạng động từ.",
  ],
  [
    "Of all the business plans ___ by the marketing manager, Mr. Martin’s idea is the most impressive.",
    ["review", "reviewed", "are reviewed", "which reviewed"],
    1,
    "Các kế hoạch được xem xét. Rút gọn which were reviewed thành reviewed. By cho biết người thực hiện.",
  ],
  [
    "Juanita is the most reliable employee ___ we have, so we can depend on her to handle this contract.",
    ["which", "what", "that", "whose"],
    2,
    "We là chủ ngữ của have. That thay cho employee ở vị trí tân ngữ và thường dùng sau so sánh nhất. Cũng có thể lược bỏ that.",
  ],
  [
    "Skytown Airlines apologized to the passengers for the delays ___ experienced.",
    ["they", "their", "them", "this"],
    0,
    "Cấu trúc đầy đủ là the delays that they experienced. That đã được lược bỏ nên vẫn cần chủ ngữ they, chỉ hành khách.",
  ],
  [
    "Saturday’s clearance sale will reduce old stock and make room for next season’s products, ___ will arrive very soon.",
    ["when", "what", "where", "which"],
    3,
    "Sau dấu phẩy là thông tin bổ sung về products. Which làm chủ ngữ của will arrive.",
  ],
  [
    "Cancellations must be made in accordance with the policy that ___ on the Skovronski Hotel’s website.",
    ["outline", "outlining", "are outlined", "is outlined"],
    3,
    "That thay cho policy số ít. Chính sách được trình bày trên website nên dùng bị động is outlined.",
  ],
  [
    "The applicant ___ the professor recommended will come for an interview soon.",
    ["when", "which", "what", "that"],
    3,
    "The professor là người giới thiệu. That chỉ ứng viên được giới thiệu, làm tân ngữ của recommended.",
  ],
  [
    "Because Amsterdam is a city ___ has a significant port and trade sector, it is the logical choice for the new operations center.",
    ["what", "there", "that", "why"],
    2,
    "Has cần chủ ngữ thay cho city. That đảm nhiệm vai trò này. Where chỉ nơi chốn và không làm chủ ngữ.",
  ],
];
const letter = [
  {
    title: "Letter to the council",
    meta: [
      "Council Member Deborah Hsu",
      "451 Forest Place, Ground Floor",
      "Huxton, RI 02310",
    ],
    lines: [
      "Dear Council Member Hsu,",
      "I am writing on behalf of my fellow community members to request more bicycle lanes in our town.",
      "The development of new business facilities near residential areas (11) ___ the distance we need to commute.",
      "The opening of a bicycle shop on Honeyhill Avenue attests to the increase in bicycle usage.",
      "In fact, the Huxton Daily made note of (12) ___ in an article earlier in the year.",
      "I understand that the council approved plans on September 6 for bicycle lane development on Teasdale Street and Port Avenue.",
      "I fully support these (13) ___.",
      "(14) ___",
      "Please improve the safety and efficiency of our roads by adding bicycle lanes.",
      "Thank you.",
      "Sincerely,",
      "Gariel Richards",
    ],
  },
];
const part6 = [
  [
    "11. The development of new business facilities near residential areas ___ the distance we need to commute.",
    ["shorten", "has shortened", "shortening", "to shorten"],
    1,
    "The development là chủ ngữ số ít. Has shortened diễn tả quãng đường đi làm đã ngắn lại. Ôn lại Unit 06.",
  ],
  [
    "12. In fact, the Huxton Daily made note of ___ in an article earlier in the year.",
    ["this", "which", "few", "them"],
    0,
    "This chỉ sự việc vừa nêu về việc sử dụng xe đạp gia tăng. Them cần một đối tượng số nhiều phù hợp.",
  ],
  [
    "13. I fully support these ___.",
    ["companies", "groups", "measures", "factories"],
    2,
    "These measures là những biện pháp mở làn xe đạp mà hội đồng đã thông qua.",
  ],
  [
    "14. Which sentence best follows the writer’s statement of support?",
    [
      "In fact, more bicycle safety courses should be provided.",
      "In addition, new bicycle shops have been opened.",
      "In other words, riding a bicycle is good exercise.",
      "Indeed, I feel that more bicycle lanes should follow.",
    ],
    3,
    "Người viết ủng hộ kế hoạch hiện tại và muốn có thêm làn xe đạp. Câu D nối ý này với lời đề nghị cuối thư.",
    "Indeed, I feel that more bicycle lanes should follow.",
  ],
];
const calendar = [
  {
    title: "Appointment calendar",
    meta: ["Name: Johnathan Biedler"],
    lines: [
      [
        ["Date", "Time and appointment"],
        [
          "Monday, September 26",
          "8:30 A.M. Teleconference (Arnold White – A&F Consulting)\n10:00–11:30 A.M. Brand Launch Team meeting (Room 2A)\n1:00–2:00 P.M. Interview administrative assistant (Helen Maeda), Room 102",
        ],
        [
          "Tuesday, September 27",
          "8:00–10:30 A.M. Brand Launch Team meeting (Room 2A)\n4:00–5:30 P.M. Meeting Roland Patterson (Finance Department), Room 220",
        ],
        [
          "Wednesday, September 28",
          "9:00 A.M. Teleconference (Asia Pacific Marketing Group)\n11:00 A.M. Teleconference (Martin Ricciardo – Wexford Consulting)\n1:00–2:30 P.M. Interview administrative assistant (Walter Krauter), Room 102",
        ],
        [
          "Thursday, September 29",
          "10:30 A.M. Teleconference (Arnold White – A&F Consulting)\n12:00–1:00 P.M. Working lunch with Brand Launch Team (Room 235)",
        ],
        [
          "Friday, September 30",
          "1:00–2:30 P.M. Interview administrative assistant (Flora Suarez), Room 102\n4:00–5:00 P.M. Administrative assistant hiring meeting with Brenda Cho (Human Resources), Room 415",
        ],
      ],
    ],
  },
];
const messages = [
  {
    title: "Paula Malone · January 23, 8:53 A.M.",
    meta: [],
    lines: [
      "Can you do me a favor?",
      "I’m scheduled to teach my exercise class at the gym at 9:00, and I’m going to be late.",
      "The train I’m on had a mechanical problem and left the station about 15 minutes behind schedule.",
    ],
  },
  {
    title: "Martin Bilecki · 8:54 A.M.",
    meta: [],
    lines: ["That’s too bad.", "How can I help you?"],
  },
  {
    title: "Paula Malone · 8:55 A.M.",
    meta: [],
    lines: [
      "Would you either cancel the class or let the students know that I’ll be there about 9:15?",
    ],
  },
  {
    title: "Martin Bilecki · 8:57 A.M.",
    meta: [],
    lines: [
      "Most of your students are already here, so I hate to cancel.",
      "Suki is also working today and is here early.",
      "I’ll ask her to switch classes with you, and you can teach the 10:00 class.",
    ],
  },
  {
    title: "Paula Malone · 8:58 A.M.",
    meta: [],
    lines: ["That works out perfectly.", "Thanks."],
  },
];
const appointments = [
  [
    "15. What is suggested about Mr. Biedler?",
    [
      "He does not work over lunch breaks.",
      "He reports to Brenda Cho.",
      "He is planning to hire an administrative assistant.",
      "He has an appointment scheduled on Friday morning.",
    ],
    2,
    "Có ba cuộc phỏng vấn vào thứ Hai, Tư và Sáu. Cuối ngày thứ Sáu ông còn họp với phòng nhân sự về việc tuyển trợ lý.",
    "Mr. Biedler is planning to hire an administrative assistant.",
  ],
  [
    "16. When does Mr. Biedler NOT have a teleconference?",
    ["On Monday", "On Tuesday", "On Wednesday", "On Thursday"],
    1,
    "Trong bốn ngày được hỏi, chỉ thứ Ba không có teleconference. Cả hai cuộc họp hôm đó đều có số phòng.",
    "He does not have a teleconference on Tuesday.",
  ],
];
const chat = [
  [
    "17. What does Mr. Bilecki indicate he will do?",
    [
      "Arrive late to the gym",
      "Teach a class",
      "Cancel a class",
      "Change the instructors’ schedules",
    ],
    3,
    "Lúc 8:57, Martin nói sẽ nhờ Suki đổi lớp với Paula để Paula dạy lớp 10 giờ. Anh không nói mình sẽ dạy thay.",
    "Mr. Bilecki will ask the instructors to switch classes.",
  ],
  [
    "18. At 8:58 A.M., what does Ms. Malone most likely mean when she writes, “That works out perfectly”?",
    [
      "She likes Mr. Bilecki’s idea.",
      "She likes exercising in the morning.",
      "She is excited about her new job.",
      "She is happy that she has the day off.",
    ],
    0,
    "That chỉ phương án đổi lớp vừa được đề xuất. Paula thấy phương án đó rất phù hợp và cảm ơn Martin.",
    "Ms. Malone likes Mr. Bilecki’s idea.",
  ],
];
const tips = [
  [
    "We would like to ___ you that business will continue as usual.",
    ["assure", "ensure"],
    0,
    "Assure nhận tân ngữ chỉ người là you. Nếu dùng ensure thì theo sau trực tiếp là that + mệnh đề.",
  ],
  [
    "Please avoid ___ your bags on the bus’s empty seats.",
    ["to place", "placing"],
    1,
    "Avoid đi với V-ing. Placing là hành động cần tránh.",
  ],
  [
    "Please ___ from utilizing or publishing any of the material.",
    ["refrain", "prohibit"],
    0,
    "Người đọc tự kiềm chế nên dùng refrain from. Prohibit cần tân ngữ trong cấu trúc prohibit someone from doing something.",
  ],
  [
    "An error ___ during the trial test.",
    ["was occurred", "occurred"],
    1,
    "Occur có nghĩa tự xảy ra và không dùng ở thể bị động.",
  ],
];
const extra = [
  [
    "The technician ___ maintains our servers works remotely.",
    ["which", "who", "whose", "where"],
    1,
    "Technician là người thực hiện hành động maintains. Who làm chủ ngữ.",
  ],
  [
    "The designer ___ proposal won the vote will lead the project.",
    ["who", "whom", "which", "whose"],
    3,
    "Proposal thuộc về nhà thiết kế nên cần whose.",
  ],
  [
    "Our booking system, ___ was updated yesterday, now supports group reservations.",
    ["which", "that", "what", "where"],
    0,
    "Mệnh đề giữa hai dấu phẩy bổ sung thông tin về một hệ thống. Không dùng that.",
  ],
  [
    "This is the room ___ our coordinators meet every Monday.",
    ["which", "whose", "where", "who"],
    2,
    "Our coordinators meet đã có chủ ngữ và động từ. Chỗ trống nêu địa điểm diễn ra cuộc họp.",
  ],
  [
    "The forms ___ by the client are on my desk.",
    ["submit", "submitted", "submitting", "were submitted"],
    1,
    "Forms được nộp, rút gọn that were submitted thành submitted. Are đã là động từ chính.",
  ],
  [
    "Employees ___ in the online course must reserve a seat.",
    ["enrolled", "enroll", "enrolls", "are enrolling"],
    0,
    "Employees who are enrolled rút gọn thành employees enrolled. Must reserve là cụm động từ chính.",
  ],
  [
    "The partner with ___ we signed the agreement is based in Seoul.",
    ["what", "that", "whose", "whom"],
    3,
    "Sau giới từ with, đại từ quan hệ trang trọng chỉ người làm tân ngữ là whom.",
  ],
  [
    "Please avoid ___ any changes during the demonstration.",
    ["make", "to make", "making", "made"],
    2,
    "Sau avoid dùng V-ing.",
  ],
  [
    "The engineers succeeded ___ fixing the issue that caused the delay.",
    ["at", "in", "on", "for"],
    1,
    "Succeed in doing something là làm việc gì thành công.",
  ],
  [
    "The two errors that ___ yesterday have been fixed.",
    ["occurred", "was occurred", "occurs", "occurring"],
    0,
    "Yesterday yêu cầu quá khứ đơn. Occur không dùng bị động.",
  ],
];
const groups = [
  ["Part 5 · Mệnh đề quan hệ · tr. 70–71", [], part5],
  ["Part 6 · Thư đề xuất làn xe đạp · tr. 72", letter, part6],
  ["Part 7 · Lịch hẹn · tr. 73", calendar, appointments],
  ["Part 7 · Tin nhắn đổi ca · tr. 74", messages, chat],
  ["TIP · Chọn cách dùng đúng · tr. 66–69", [], tips],
  ["Part 5 · Bài tập công việc bổ sung", [], extra],
];

const grammar = [
  [
    "1. Người thực hiện hành động",
    "người + who / that + động từ",
    "Mệnh đề quan hệ mô tả danh từ đứng trước. Nếu thiếu người thực hiện hành động, dùng who. Trong mệnh đề xác định có thể dùng that. Chia động từ theo người được mô tả và tránh lặp thêm he hoặc they.",
    [
      "The engineer who maintains the app is on leave.",
      "Kỹ sư bảo trì ứng dụng đang nghỉ phép.",
    ],
    [
      "The engineers who maintain the app work remotely.",
      "Các kỹ sư bảo trì ứng dụng làm việc từ xa.",
    ],
  ],
  [
    "2. Vật hay nơi chốn?",
    "vật + which / that + V · nơi + where + S + V",
    "Tên nơi chốn chưa đủ để chọn where. Nếu chỗ trống làm chủ ngữ của động từ, dùng which hoặc that. Nếu đã đủ chủ ngữ và động từ và cần nói ở đâu, dùng where hoặc in which.",
    [
      "We need a room that has a screen.",
      "Chúng tôi cần một phòng có màn hình.",
    ],
    [
      "This is the room where we interview applicants.",
      "Đây là phòng chúng tôi dùng để phỏng vấn ứng viên.",
    ],
  ],
  [
    "3. Sở hữu",
    "người / vật + whose + danh từ",
    "Whose nối chủ sở hữu với thứ thuộc về họ. Chia động từ theo danh từ ngay sau whose nếu danh từ đó là chủ ngữ. Who’s là dạng viết tắt của who is hoặc who has.",
    [
      "The client whose order was delayed called us.",
      "Khách hàng có đơn bị chậm đã gọi cho chúng tôi.",
    ],
    [
      "We contacted the vendor whose invoices were missing.",
      "Chúng tôi liên hệ với nhà cung cấp bị thiếu hóa đơn.",
    ],
  ],
  [
    "4. Khi nào có thể lược bỏ?",
    "danh từ + (who / whom / which / that) + S + V",
    "Nếu đại từ là tân ngữ trong mệnh đề xác định thì có thể bỏ. Nếu nó là chủ ngữ thì giữ lại. Sau giới từ đặt trước đại từ, dùng whom cho người, which cho vật. Không lặp tân ngữ.",
    [
      "The applicant the professor recommended is here.",
      "Ứng viên mà giáo sư giới thiệu đã đến.",
    ],
    [
      "The colleague with whom I worked has resigned.",
      "Đồng nghiệp từng làm việc cùng tôi đã nghỉ việc.",
    ],
  ],
  [
    "5. Dấu phẩy thay đổi nghĩa",
    "danh từ, who / which + …, mệnh đề chính tiếp tục",
    "Không có dấu phẩy khi cần xác định người hoặc vật nào. Dùng dấu phẩy khi chỉ thêm thông tin về đối tượng đã rõ. Trong phần bổ sung không dùng that và không bỏ đại từ.",
    [
      "The designers who work in Hue will attend.",
      "Những nhà thiết kế làm ở Huế sẽ tham dự.",
    ],
    [
      "Our designers, who all work in Hue, will attend.",
      "Các nhà thiết kế của chúng tôi sẽ tham dự. Tất cả đều làm ở Huế.",
    ],
  ],
  [
    "6. Rút gọn chủ động và bị động",
    "người làm → V-ing · vật được tác động → V3",
    "Dùng V-ing cho hành động chủ động phù hợp với ngữ cảnh. Với cấu trúc bị động, bỏ đại từ quan hệ và be, giữ phân từ quá khứ. Luôn tìm động từ chính còn lại.",
    [
      "Staff handling complaints need training.",
      "Nhân viên xử lý khiếu nại cần được đào tạo.",
    ],
    [
      "Complaints handled by our team are recorded.",
      "Các khiếu nại do nhóm chúng tôi xử lý đều được ghi lại.",
    ],
  ],
  [
    "7. Thời gian, lý do và điều được nói đến",
    "time + when · reason + why · what = the thing that",
    "When và why thêm thông tin về thời điểm hoặc lý do. What tự bao gồm nghĩa điều mà, nên không thêm vào sau một danh từ đã có sẵn như the plan.",
    [
      "Friday is the day when we review requests.",
      "Thứ Sáu là ngày chúng tôi xem xét yêu cầu.",
    ],
    [
      "Do you know why the error occurred?",
      "Bạn có biết tại sao lỗi xảy ra không?",
    ],
    [
      "What we need is a clear plan.",
      "Điều chúng ta cần là một kế hoạch rõ ràng.",
    ],
  ],
  [
    "8. Động từ đi với V-ing",
    "avoid / consider / mind / quit / recommend / postpone / keep / finish / suggest / delay + V-ing",
    "Khi theo ngay sau các động từ này là một hành động, dùng V-ing. Sau giới từ from và in cũng dùng V-ing. Phân biệt với decide to do ở Unit 03.",
    ["We suggest postponing the release.", "Chúng tôi đề nghị hoãn phát hành."],
    ["The team succeeded in fixing the issue.", "Nhóm đã sửa lỗi thành công."],
  ],
];
const translations = [
  [
    "Người phụ trách đơn hàng của bạn đang họp.",
    "The person who handles your order is in a meeting.",
    "Who thay cho người thực hiện hành động handles.",
  ],
  [
    "Đây là căn phòng mà tôi đã đặt hôm qua.",
    "This is the room I reserved yesterday.",
    "Room là tân ngữ của reserved nên có thể lược bỏ that.",
  ],
  [
    "Đây là nơi chúng tôi tổ chức phỏng vấn.",
    "This is the place where we hold interviews.",
    "Where thay cho at the place.",
  ],
  [
    "Khách hàng có chuyến bay bị hủy cần hỗ trợ.",
    "The customer whose flight was canceled needs help.",
    "Whose flight là chuyến bay của khách hàng.",
  ],
  [
    "Mai, người điều phối dự án, sẽ gọi cho bạn.",
    "Mai, who coordinates the project, will call you.",
    "Phần bổ sung về Mai được ngăn bằng dấu phẩy.",
  ],
  [
    "Các kế hoạch được xem xét hôm qua đã sẵn sàng.",
    "The plans reviewed yesterday are ready.",
    "Reviewed thay cho that were reviewed.",
  ],
  [
    "Nhân viên làm việc tại nhà phải tuân thủ quy định này.",
    "Employees working from home must follow this rule.",
    "Working mang nghĩa chủ động.",
  ],
  [
    "Chúng tôi đang điều tra lỗi đã gây ra sự chậm trễ.",
    "We are investigating the error that caused the delay.",
    "That là chủ ngữ của caused nên không thể bỏ.",
  ],
  [
    "Vui lòng tránh gửi các tệp chứa thông tin cá nhân.",
    "Please avoid sending files that contain personal information.",
    "Avoid + V-ing. Contain theo files số nhiều.",
  ],
  [
    "Chúng tôi cam đoan với bạn rằng dịch vụ sẽ tiếp tục.",
    "We assure you that the service will continue.",
    "Assure đi với người nghe là you.",
  ],
  [
    "Tôi đã ghi danh vào khóa học mà bạn giới thiệu.",
    "I enrolled in the course you recommended.",
    "Enroll in, sau course có thể lược bỏ that.",
  ],
  [
    "Chúng tôi đã giảm được số lỗi xảy ra khi đăng nhập.",
    "We succeeded in reducing the number of errors that occur during login.",
    "Succeed in + V-ing. Occur chia theo errors.",
  ],
];
const speech = [
  [
    "Our team maintains a booking system that serves three training centers.",
    "Nhóm chúng tôi bảo trì hệ thống đặt chỗ phục vụ ba trung tâm đào tạo.",
  ],
  [
    "On Monday, a customer who had reserved a seat received two confirmations.",
    "Thứ Hai, một khách hàng đã đặt chỗ nhận được hai thư xác nhận.",
  ],
  [
    "Lan, who handles support requests, called her right away.",
    "Lan, người xử lý các yêu cầu hỗ trợ, đã gọi cho khách ngay.",
  ],
  [
    "We examined the records that the customer sent us.",
    "Chúng tôi kiểm tra các bản ghi mà khách hàng gửi.",
  ],
  [
    "The error occurred when the customer pressed the button twice.",
    "Lỗi xảy ra khi khách nhấn nút hai lần.",
  ],
  [
    "The engineer investigating the issue added a check to avoid duplicate bookings.",
    "Kỹ sư điều tra sự cố đã thêm bước kiểm tra để tránh đặt chỗ trùng.",
  ],
  [
    "We tested the change in the center where the problem first occurred.",
    "Chúng tôi thử thay đổi này tại trung tâm nơi sự cố xuất hiện lần đầu.",
  ],
  [
    "By Friday, we had succeeded in fixing the issue at all three centers.",
    "Đến thứ Sáu, chúng tôi đã khắc phục được lỗi ở cả ba trung tâm.",
  ],
];
const discussion = [
  "Who contacted the customer, and why?",
  "What caused the duplicate confirmations?",
  "Where did the team test the change?",
  "How would you reassure a customer whose booking is missing?",
  "What is one task that you handle every week?",
  "Who is a colleague you often ask for help?",
  "How do you avoid making the same mistake twice?",
  "What is a process that your team has succeeded in improving?",
];
const notes = [
  [
    "Đặt chỗ và hợp tác",
    [
      [
        "reserve / conserve",
        "Reserve là giữ chỗ hoặc dành riêng. Conserve là giữ gìn, tiết kiệm tài nguyên.",
        ["I [reserved] a table for two.", "Tôi đặt bàn cho hai người."],
        [
          "We turn off unused screens to [conserve] energy.",
          "Chúng tôi tắt màn hình không dùng để tiết kiệm điện.",
        ],
      ],
      [
        "reserved",
        "Đã được giữ chỗ hoặc kín đáo, ít bộc lộ cảm xúc.",
        ["This seat is [reserved].", "Ghế này đã có người đặt."],
        [
          "He is [reserved] in meetings.",
          "Anh ấy khá dè dặt trong các cuộc họp.",
        ],
      ],
      [
        "partner with",
        "Hợp tác với ai để làm gì.",
        [
          "We [partnered with] a local supplier.",
          "Chúng tôi hợp tác với một nhà cung cấp địa phương.",
        ],
      ],
      [
        "determine whether to",
        "Xác định xem có nên làm gì không.",
        [
          "We need to [determine whether to] continue.",
          "Chúng ta cần quyết định xem có nên tiếp tục không.",
        ],
      ],
      [
        "be determined to",
        "Quyết tâm làm gì, nhấn mạnh ý chí.",
        [
          "She [is determined to] finish the project.",
          "Cô ấy quyết tâm hoàn thành dự án.",
        ],
      ],
      [
        "assure / ensure",
        "Cam đoan với ai và đảm bảo một kết quả.",
        [
          "I [assured] him that his seat was safe.",
          "Tôi cam đoan với anh ấy rằng chỗ của anh vẫn được giữ.",
        ],
        [
          "A deposit [ensures] that we hold your room.",
          "Khoản đặt cọc đảm bảo chúng tôi giữ phòng cho bạn.",
        ],
      ],
    ],
  ],
  [
    "Động từ và giới từ",
    [
      [
        "avoid doing",
        "Tránh làm gì. Không thêm to.",
        [
          "Please [avoid using] the printer today.",
          "Hôm nay vui lòng tránh dùng máy in.",
        ],
      ],
      [
        "consider / mind",
        "Cân nhắc hoặc thấy phiền khi làm gì.",
        [
          "We are [considering moving] the meeting.",
          "Chúng tôi đang cân nhắc dời cuộc họp.",
        ],
        ["Would you [mind waiting] here?", "Bạn có phiền chờ ở đây không?"],
      ],
      [
        "quit / keep",
        "Ngừng hẳn hoặc tiếp tục làm một việc.",
        [
          "I [quit checking] email at night.",
          "Tôi đã bỏ thói quen kiểm tra email ban đêm.",
        ],
        [
          "Please [keep sending] updates.",
          "Hãy tiếp tục gửi thông tin cập nhật.",
        ],
      ],
      [
        "recommend / suggest",
        "Đề xuất một hành động.",
        ["I [recommend booking] early.", "Tôi khuyên bạn đặt chỗ sớm."],
        ["She [suggested taking] a break.", "Cô ấy đề nghị nghỉ giải lao."],
      ],
      [
        "delay / postpone",
        "Trì hoãn, dời việc gì đến lúc khác.",
        ["We [delayed sending] the invoice.", "Chúng tôi hoãn gửi hóa đơn."],
        ["They [postponed signing] the contract.", "Họ hoãn ký hợp đồng."],
      ],
      [
        "finish doing",
        "Hoàn tất một việc.",
        [
          "Have you [finished reviewing] the plan?",
          "Bạn đã xem xét xong kế hoạch chưa?",
        ],
      ],
      [
        "consist of / be composed of",
        "Gồm các thành phần. Be made of thường nêu vật liệu.",
        ["The course [consists of] six lessons.", "Khóa học gồm sáu bài."],
        [
          "The panel [is composed of] five experts.",
          "Hội đồng gồm năm chuyên gia.",
        ],
        ["This desk [is made of] wood.", "Bàn này làm bằng gỗ."],
      ],
      [
        "in case of",
        "Phòng khi, trong trường hợp. Sau of dùng cụm danh từ. In case có thể đi với mệnh đề.",
        [
          "[In case of] a paper jam, call us.",
          "Nếu kẹt giấy, hãy gọi cho chúng tôi.",
        ],
        [
          "Take a copy [in case] the screen fails.",
          "Hãy mang một bản sao phòng khi màn hình bị hỏng.",
        ],
      ],
      [
        "refrain from / prohibit",
        "Tự tránh làm gì và cấm ai làm gì.",
        ["Please [refrain from filming].", "Vui lòng không quay phim."],
        [
          "The rules [prohibit visitors from filming].",
          "Nội quy cấm khách quay phim.",
        ],
      ],
      [
        "enroll in / sign up for",
        "Ghi danh vào một khóa học.",
        ["I [enrolled in] a writing course.", "Tôi ghi danh một khóa viết."],
        [
          "She [signed up for] a workshop.",
          "Cô ấy đăng ký một buổi thực hành.",
        ],
      ],
      [
        "in accordance with",
        "Phù hợp với, theo đúng quy định. With đi với cụm danh từ.",
        [
          "We acted [in accordance with] the policy.",
          "Chúng tôi hành động theo đúng chính sách.",
        ],
      ],
    ],
  ],
  [
    "Quy trình và thay đổi nhân sự",
    [
      [
        "separate",
        "Riêng biệt /ˈsepərət/ hoặc tách ra /ˈsepəreɪt/.",
        ["Each team has a [separate] room.", "Mỗi nhóm có một phòng riêng."],
        ["Please [separate] the two files.", "Hãy tách hai tệp ra."],
      ],
      [
        "keynote speech",
        "Bài phát biểu chính của một sự kiện.",
        [
          "A panel discussion followed the [keynote speech].",
          "Sau bài phát biểu chính là phần thảo luận nhóm.",
        ],
      ],
      [
        "enforce / enforcement",
        "Thực thi và việc buộc tuân thủ luật lệ.",
        [
          "The city [enforces] parking rules.",
          "Thành phố thực thi quy định đỗ xe.",
        ],
        [
          "The rules need better [enforcement].",
          "Các quy định cần được thực thi tốt hơn.",
        ],
      ],
      [
        "resign / quit",
        "Rời công việc. Resign trang trọng hơn quit.",
        ["She [resigned as] director.", "Bà ấy từ chức giám đốc."],
        ["He [quit] his job in May.", "Anh ấy nghỉ việc vào tháng 5."],
      ],
      [
        "pursue",
        "Theo đuổi một mục tiêu hoặc sự nghiệp.",
        [
          "Lan wants to [pursue] a career in design.",
          "Lan muốn theo đuổi nghề thiết kế.",
        ],
      ],
      [
        "investigate / look into",
        "Điều tra, tìm hiểu. Investigate nhận tân ngữ trực tiếp.",
        ["We [investigated] the complaint.", "Chúng tôi điều tra khiếu nại."],
        ["I will [look into] the matter.", "Tôi sẽ xem xét vấn đề này."],
      ],
      [
        "occur randomly",
        "Xảy ra ngẫu nhiên. Không dùng bị động với occur.",
        ["These errors [occur randomly].", "Các lỗi này xảy ra ngẫu nhiên."],
      ],
      [
        "trial run",
        "Lần chạy thử. Đây là cách nói tự nhiên khi thử hệ thống.",
        [
          "The printer stopped during the [trial run].",
          "Máy in ngừng hoạt động trong lần chạy thử.",
        ],
      ],
      [
        "considerable effort",
        "Nỗ lực đáng kể. Considerable chỉ mức độ lớn.",
        [
          "The redesign took [considerable effort].",
          "Việc thiết kế lại đòi hỏi nhiều công sức.",
        ],
      ],
      [
        "succeed / succeed in",
        "Kế nhiệm ai hoặc thành công trong việc gì.",
        ["Mai [succeeded] An as chair.", "Mai kế nhiệm An ở vị trí chủ tịch."],
        [
          "We [succeeded in] meeting the deadline.",
          "Chúng tôi đã kịp thời hạn.",
        ],
      ],
    ],
  ],
  [
    "Bài đọc và cách dùng từ",
    [
      [
        "another / other",
        "Another + danh từ đếm được số ít. Other + danh từ số nhiều hoặc không đếm được.",
        ["Can we try [another] route?", "Ta thử một tuyến khác được không?"],
        ["We have [other] options.", "Chúng ta có các lựa chọn khác."],
        ["Do you need [other] information?", "Bạn cần thông tin khác không?"],
      ],
      [
        "the other",
        "Người hoặc vật còn lại đã xác định. Đi được với danh từ số ít và số nhiều.",
        [
          "One file is here and [the other] file is missing.",
          "Một tệp ở đây, còn tệp kia bị thiếu.",
        ],
        ["[The other] rooms are full.", "Các phòng còn lại đều kín chỗ."],
      ],
      [
        "commute",
        "Đi lại thường xuyên giữa nhà và nơi làm việc.",
        ["I [commute] by bicycle.", "Tôi đi làm bằng xe đạp."],
      ],
      [
        "attest to / demonstrate",
        "Chứng thực hoặc cho thấy. Attest to đi với danh từ, demonstrate có thể đi với mệnh đề that.",
        [
          "The figures [attest to] the need for more lanes.",
          "Số liệu cho thấy cần có thêm làn đường.",
        ],
        [
          "The results [demonstrate] that the plan works.",
          "Kết quả cho thấy kế hoạch có hiệu quả.",
        ],
      ],
      [
        "measure",
        "Danh từ là biện pháp, động từ là đo lường.",
        [
          "We support these safety [measures].",
          "Chúng tôi ủng hộ các biện pháp an toàn này.",
        ],
        ["How do you [measure] progress?", "Bạn đo lường tiến độ thế nào?"],
      ],
      [
        "do someone a favor / in favor of",
        "Giúp ai một việc và ủng hộ một đề xuất.",
        ["Could you [do me a favor]?", "Bạn giúp tôi một việc được không?"],
        [
          "I am [in favor of] more bicycle lanes.",
          "Tôi ủng hộ việc mở thêm làn xe đạp.",
        ],
      ],
      [
        "behind schedule",
        "Chậm so với dự kiến.",
        [
          "The train is ten minutes [behind schedule].",
          "Tàu chậm mười phút so với lịch.",
        ],
      ],
      [
        "work out",
        "Trong tin nhắn, nghĩa là diễn ra ổn thỏa. Trong ngữ cảnh phòng tập còn có nghĩa là tập thể dục.",
        ["The change [worked out] well.", "Thay đổi đó mang lại kết quả tốt."],
        ["I [work out] before work.", "Tôi tập thể dục trước khi đi làm."],
      ],
    ],
  ],
];

const warmup = {
  previous: "Unit 06 · Agreement",
  heading: "Biểu mẫu nào đã được kiểm tra?",
  example: [
    "The form that was submitted yesterday has been checked.",
    "Biểu mẫu được nộp hôm qua đã được kiểm tra.",
  ],
  focus: "that was submitted yesterday",
  explanation:
    "Ở Unit 06, form quyết định dùng has. Bây giờ hãy nhìn phần nằm giữa hai từ đó. Cụm in đậm giúp người nghe biết chính xác biểu mẫu nào.",
  task: "Chọn cách nối câu",
  items: [
    [
      "Người",
      "The engineer ___ fixed the bug is here.",
      ["who", "where", "whose"],
      0,
      "Kỹ sư đã sửa lỗi đang ở đây.",
      "Cần người thực hiện hành động fixed. Who là chủ ngữ nên không được lược bỏ.",
    ],
    [
      "Sở hữu",
      "The engineer ___ laptop failed called us.",
      ["who", "whose", "which"],
      1,
      "Kỹ sư bị hỏng máy tính đã gọi cho chúng tôi.",
      "Laptop thuộc về kỹ sư. Whose đứng ngay trước danh từ chỉ vật sở hữu.",
    ],
    [
      "Nơi chốn",
      "This is the office ___ we work.",
      ["who", "which", "where"],
      2,
      "Đây là văn phòng nơi chúng tôi làm việc.",
      "We work đã đủ chủ ngữ và động từ. Where thay cho in the office.",
    ],
    [
      "Rút gọn",
      "The form ___ yesterday has been checked.",
      ["submitted", "submits", "was submitted"],
      0,
      "Biểu mẫu nộp hôm qua đã được kiểm tra.",
      "Bỏ that was, giữ submitted. Has been checked vẫn là động từ chính.",
    ],
  ],
};
export default {
  id: "07",
  title: "Unit 07 · Relative Clauses",
  topic: "A booking problem",
  intro:
    "Mệnh đề quan hệ · Các quy tắc và ví dụ bổ sung dưới đây dựa trên bài đọc và bài tập trang 65–74. Xác định danh từ được mô tả rồi tìm phần còn thiếu trong mệnh đề.",
  review: "Ôn đại từ quan hệ và cách rút gọn",
  translationInstructions:
    "Bổ sung · Tìm danh từ cần mô tả rồi viết mệnh đề ngay sau danh từ ấy.",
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
