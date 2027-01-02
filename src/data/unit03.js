const words = [
  [
    "alleviate",
    "/əˈliːvieɪt/",
    "v.",
    "giảm bớt",
    ["alleviation (n)", "ease, relieve"],
    ["alleviate concerns about", "alleviate pain"],
    [
      [
        "The decline in automobile imports alleviated concerns about the country's trade deficit.",
        "Việc giảm nhập khẩu ô tô đã xoa dịu lo ngại về thâm hụt thương mại của đất nước.",
        new URL("../audio/alleviate.mp3", import.meta.url).href,
      ],
    ],
    [
      "Extra servers helped alleviate the pressure on our network.",
      "Các máy chủ bổ sung giúp giảm tải cho mạng.",
    ],
  ],
  [
    "undertake",
    "/ˌʌndɚˈteɪk/",
    "v.",
    "đảm nhận, thực hiện",
    ["undertook, undertaken", "undertaking (n)", "conduct a study"],
    ["undertake a study", "undertake to do something"],
    [
      [
        "The city council is undertaking a study to decide whether to open public beaches.",
        "Hội đồng thành phố đang nghiên cứu xem có nên mở các bãi biển công cộng hay không.",
      ],
    ],
    [
      "We agreed to undertake a security review.",
      "Chúng tôi đồng ý đảm nhận việc rà soát bảo mật.",
    ],
  ],
  [
    "omit",
    "/oʊˈmɪt/",
    "v.",
    "bỏ qua, bỏ sót",
    ["omission (n)", "omitted, omitting", "leave out"],
    ["omit details", "omit something from a report"],
    [
      [
        "When compiling meeting reports, please remember to omit unimportant details.",
        "Khi tổng hợp báo cáo cuộc họp, hãy nhớ bỏ qua các chi tiết không quan trọng.",
      ],
    ],
    [
      "Please omit client names from the demo.",
      "Hãy bỏ tên khách hàng khỏi bản trình diễn.",
    ],
  ],
  [
    "incur",
    "/ɪnˈkɝː/",
    "v.",
    "phải chịu, phát sinh",
    ["incurred, incurring", "incurrence (n)", "sustain a loss"],
    ["incur an extra fee", "incur a heavy loss"],
    [
      [
        "A late payment incurs a $50 fee.",
        "Thanh toán trễ sẽ bị tính phí 50 đô la.",
      ],
    ],
    [
      "Will we incur additional storage costs?",
      "Chúng ta có phải chịu thêm chi phí lưu trữ không?",
    ],
  ],
  [
    "maneuver",
    "/məˈnuːvɚ/",
    "v.",
    "điều khiển, xoay xở",
    ["maneuverable (adj)", "maneuverability (n)", "steer"],
    ["highly maneuverable", "maneuver through traffic"],
    [
      [
        "This compact car is easy to maneuver in heavy city traffic.",
        "Chiếc xe nhỏ gọn này dễ điều khiển giữa phố đông.",
      ],
    ],
    [
      "The robot can maneuver around desks.",
      "Robot có thể di chuyển vòng qua các bàn làm việc.",
    ],
  ],
  [
    "expedite",
    "/ˈekspədaɪt/",
    "v.",
    "đẩy nhanh",
    ["expedited (adj)", "speed up"],
    ["expedite delivery", "expedited service", "expedited shipping"],
    [
      [
        "We will expedite delivery of your order and send it via National Express.",
        "Chúng tôi sẽ đẩy nhanh việc giao đơn hàng của bạn qua National Express.",
      ],
    ],
    [
      "Could you expedite the approval process?",
      "Bạn có thể đẩy nhanh quy trình phê duyệt không?",
    ],
  ],
  [
    "entail",
    "/ɪnˈteɪl/",
    "v.",
    "đòi hỏi, kéo theo",
    ["entailment (n)", "involve, require"],
    ["entail doing something", "entail frequent travel"],
    [
      [
        "The position entails frequent travel to our regional office in Kuala Lumpur.",
        "Vị trí này đòi hỏi thường xuyên đi công tác đến văn phòng khu vực của chúng tôi ở Kuala Lumpur.",
      ],
    ],
    [
      "This upgrade entails restarting the server.",
      "Lần nâng cấp này đòi hỏi khởi động lại máy chủ.",
    ],
  ],
  [
    "officiate",
    "/əˈfɪʃieɪt/",
    "v.",
    "chủ trì nghi lễ, làm trọng tài",
    ["officiant (n)", "official (n/adj)", "preside"],
    ["officiate at a ceremony"],
    [
      [
        "Edward Raston will officiate at the opening ceremony for the new bridge.",
        "Edward Raston sẽ chủ trì lễ khánh thành cây cầu mới.",
      ],
    ],
    [
      "Our director will officiate at the awards ceremony.",
      "Giám đốc của chúng tôi sẽ chủ trì lễ trao giải.",
    ],
  ],
  [
    "remit",
    "/rɪˈmɪt/",
    "v.",
    "gửi tiền, thanh toán",
    ["remittance (n)", "remitted", "wire money"],
    ["remit payment to", "upon receipt of = ngay khi nhận"],
    [
      [
        "Please remit payment upon receipt of this notice.",
        "Vui lòng thanh toán ngay khi nhận thông báo này.",
      ],
    ],
    [
      "We remit the license fee each May.",
      "Chúng tôi chuyển phí giấy phép vào tháng 5 hằng năm.",
    ],
  ],
  [
    "fluctuate",
    "/ˈflʌktʃueɪt/",
    "v.",
    "dao động",
    ["fluctuation (n)", "fluctuating (adj)", "vary"],
    ["fluctuate widely", "fluctuate between A and B"],
    [
      [
        "The temperature fluctuates widely from summer to winter in this region.",
        "Nhiệt độ ở vùng này biến động lớn giữa mùa hè và mùa đông.",
      ],
    ],
    [
      "Server usage fluctuates throughout the day.",
      "Mức sử dụng máy chủ dao động suốt ngày.",
    ],
  ],
];
const artCaptions = [
  "Áp lực giảm trên đồng hồ đo",
  "Nhận nhiệm vụ mới trong danh sách",
  "Một dòng bị gạch khỏi báo cáo",
  "Hóa đơn phát sinh thêm 50 đô la",
  "Xe lách qua chướng ngại vật",
  "Kiện hàng được chuyển nhanh",
  "Công việc đòi hỏi đi lại bằng máy bay",
  "Người chủ trì đứng trên bục lễ",
  "Chuyển tiền từ tài khoản này sang tài khoản khác",
  "Biểu đồ tăng giảm liên tục",
];
const grammar = [
  [
    "03 · Mục đích và dự định",
    "hope, intend, wish, plan + to V · in order to V",
    "Dùng to V để hướng tới hành động chưa thực hiện. Sau goal, aim, purpose, target + be thường dùng to V. In order to đi với động từ, so that đi với mệnh đề. Tránh hope doing. Even if là ngay cả khi, không chỉ mục đích.",
    "We hope to launch in May.",
    "Chúng tôi hy vọng ra mắt vào tháng 5.",
    "We hired a tester so that we could release sooner.",
    "Chúng tôi thuê người kiểm thử để có thể phát hành sớm hơn.",
  ],
  [
    "03 · Hoạt động như một danh từ",
    "V-ing + V số ít · consider, suggest, entail, involve + V-ing",
    "Khi nói về chính hoạt động, dùng danh động từ làm chủ ngữ hoặc tân ngữ. Tránh suggest to review. Có thể dùng suggest that we review. Sau encourage cần người trước to V.",
    "Testing early saves time.",
    "Kiểm thử sớm giúp tiết kiệm thời gian.",
    "I suggest reviewing the proposal.",
    "Tôi đề xuất xem lại phương án.",
  ],
  [
    "03 · Nhận diện giới từ",
    "by, instead of, before, look forward to + V-ing",
    "Thử thay bằng danh từ. Look forward to the meeting đúng nên dùng meeting hoặc seeing, tránh look forward to see. By chỉ cách thức, instead of chỉ sự thay thế. Phân biệt với wish to pay.",
    "I look forward to meeting the client.",
    "Tôi mong được gặp khách hàng.",
    "We reduced costs by sharing servers.",
    "Chúng tôi giảm chi phí bằng cách dùng chung máy chủ.",
  ],
  [
    "03 · Đổi dạng, đổi nghĩa",
    "remember to V ↔ remember V-ing · stop to V ↔ stop V-ing",
    "To V hướng đến việc cần nhớ hoặc mục đích dừng lại. V-ing chỉ việc đã làm hoặc đang ngừng làm. Đừng dùng stop to send khi muốn ngừng gửi.",
    "Remember to send the report.",
    "Hãy nhớ gửi báo cáo.",
    "I remember sending the report.",
    "Tôi nhớ mình đã gửi báo cáo.",
    "We stopped sending alerts.",
    "Chúng tôi ngừng gửi cảnh báo.",
    "We stopped to check the logs.",
    "Chúng tôi dừng lại để kiểm tra nhật ký.",
  ],
];
const groups = [
  [
    "Bổ sung · TOEIC Part 5",
    [],
    [
      [
        "We intend to ___ the new policy in May.",
        ["implemented", "implementing", "implement", "implementation"],
        2,
        "Sau intend to dùng động từ nguyên mẫu.",
      ],
      [
        "The board suggested ___ the launch.",
        ["delaying", "delay", "delayed", "delays"],
        0,
        "Suggest đi trực tiếp với V-ing.",
      ],
      [
        "Please refrain from ___ client names.",
        ["reveal", "revealing", "reveals", "revealed"],
        1,
        "From là giới từ nên theo sau là danh động từ.",
      ],
      [
        "The new role entails ___ to different offices.",
        ["traveled", "travels", "traveler", "traveling"],
        3,
        "Entail đi với danh từ hoặc V-ing.",
      ],
      [
        "We hired two analysts ___ the risks.",
        ["to evaluate", "evaluated", "evaluates", "evaluation"],
        0,
        "To evaluate chỉ mục đích tuyển người.",
      ],
      [
        "There is ___ time left for a second test.",
        ["not", "no", "never", "none"],
        1,
        "No đứng trước danh từ time.",
      ],
      [
        "The patch is fast, stable, and ___.",
        ["reliably", "reliability", "reliable", "rely"],
        2,
        "Ba tính từ song song cùng mô tả bản vá.",
      ],
      [
        "You must comply ___ the new rules.",
        ["on", "to", "for", "with"],
        3,
        "Comply luôn đi với with trước quy định.",
      ],
      [
        "Please inform the team ___ the change.",
        ["of", "at", "by", "into"],
        0,
        "Inform someone of something là thông báo cho ai về việc gì.",
      ],
      [
        "The extra cost did not ___ our budget.",
        ["exceeds", "exceed", "exceeded", "exceeding"],
        1,
        "Did mang thì quá khứ, động từ chính giữ nguyên mẫu.",
      ],
      [
        "We chose ___ the release date yet.",
        ["not announce", "not announces", "not to announce", "not announced"],
        2,
        "Chose đi với to V. Phủ định thông thường là not to V.",
      ],
      [
        "Our manager encouraged us ___ in the workshop.",
        ["participating", "participated", "participate", "to participate"],
        3,
        "Encourage + người + to V.",
      ],
    ],
  ],
  [
    "03 · Check-up A–C",
    [],
    [
      [
        "conduct",
        [
          "làm tăng thêm",
          "thực hiện",
          "phân công",
          "ảnh hưởng",
          "làm thay đổi",
        ],
        1,
        "Conduct a study = undertake a study.",
      ],
      [
        "assign",
        [
          "làm tăng thêm",
          "thực hiện",
          "phân công",
          "ảnh hưởng",
          "làm thay đổi",
        ],
        2,
        "Assign a task to someone.",
      ],
      [
        "vary",
        [
          "làm tăng thêm",
          "thực hiện",
          "phân công",
          "ảnh hưởng",
          "làm thay đổi",
        ],
        4,
        "Vary là thay đổi hoặc làm thay đổi.",
      ],
      [
        "enhance",
        ["nâng cao", "thực hiện", "phân công", "ảnh hưởng", "làm thay đổi"],
        0,
        "Enhance quality là nâng cao chất lượng.",
      ],
      [
        "affect",
        [
          "làm tăng thêm",
          "thực hiện",
          "phân công",
          "ảnh hưởng",
          "làm thay đổi",
        ],
        3,
        "Affect là động từ tác động đến.",
      ],
      [
        "___ positively to the news",
        ["alleviate", "fulfill", "react", "soar", "boost"],
        2,
        "Phản ứng tích cực với tin tức.",
      ],
      [
        "programs to ___ traffic problems",
        ["alleviate", "fulfill", "react", "soar", "boost"],
        0,
        "Giảm bớt vấn đề giao thông.",
      ],
      [
        "___ the job's requirements",
        ["alleviate", "fulfill", "react", "soar", "boost"],
        1,
        "Đáp ứng yêu cầu công việc.",
      ],
      [
        "___ the local economy",
        ["alleviate", "fulfill", "react", "soar", "boost"],
        4,
        "Thúc đẩy kinh tế địa phương. Soar là tăng vọt, không nhận tân ngữ này.",
      ],
      [
        "The firm will ___ a new marketing plan.",
        ["guarantee", "maneuver", "accompany", "implement", "fluctuate"],
        3,
        "Implement là triển khai.",
      ],
      [
        "Hotel room rates may ___ according to the season.",
        ["guarantee", "maneuver", "accompany", "implement", "fluctuate"],
        4,
        "Giá phòng có thể dao động theo mùa.",
      ],
      [
        "We ___ the lowest prices on songbooks.",
        ["guarantee", "maneuver", "accompany", "implement", "fluctuate"],
        0,
        "Guarantee là bảo đảm.",
      ],
    ],
  ],
  [
    "03 · ETS Test",
    [],
    [
      [
        "Before reversing your vehicle, be sure that nothing ___ your view.",
        ["concedes", "obstructs", "notices", "intensifies"],
        1,
        "Obstruct your view là che khuất tầm nhìn.",
      ],
      [
        "Landgrove Real Estate's revenue typically ___ during the winter months and then recovers in the spring.",
        ["declines", "delays", "impacts", "impedes"],
        0,
        "Doanh thu giảm rồi hồi phục.",
      ],
      [
        "Studies ___ that students learn most effectively when information is presented in an interactive format.",
        ["indulge", "interpret", "induce", "indicate"],
        3,
        "Indicate that = chỉ ra rằng.",
      ],
      [
        "City officials have ___ Harmon Avenue businesses that street repairs will be completed within 48 hours.",
        ["assured", "arranged", "disclosed", "committed"],
        0,
        "Assure someone that = cam đoan với ai.",
      ],
      [
        "Swabian Motors will ___ its current name even after it merges with a rival company.",
        ["receive", "inquire", "grant", "retain"],
        3,
        "Retain là giữ lại tên cũ.",
      ],
      [
        "Please ___ receipt of this document by signing and returning the enclosed form.",
        ["correspond", "cooperate", "acknowledge", "assent"],
        2,
        "Acknowledge receipt là xác nhận đã nhận.",
      ],
      [
        "A number of unexpected obstacles are ___ the merger with the Boston Telecom Corporation from taking place.",
        ["withholding", "preventing", "interfering", "decreasing"],
        1,
        "Prevent something from happening. Interfere cần with.",
      ],
    ],
  ],
  [
    "03 · Part 5",
    [],
    [
      [
        "The entire sales team must meet the annual target ___ qualify for performance bonuses.",
        ["in order to", "instead of", "even if", "so that"],
        0,
        "Chỉ mục đích trước động từ nguyên mẫu. So that cần mệnh đề.",
      ],
      [
        "Senior management has considered ___ a complete ban on the personal use of work computers.",
        ["institute", "instituted", "institution", "instituting"],
        3,
        "Consider + V-ing, cân nhắc ban hành lệnh cấm.",
      ],
      [
        "The publisher's goal is ___ the daily circulation figure of 80,000 by next year.",
        ["to surpass", "surpassed", "surpass", "surpassing"],
        0,
        "To V diễn đạt mục tiêu tương lai ở đây.",
      ],
      [
        "All employees of Future Styles Co. are looking forward to ___ their new designers.",
        ["meet", "met", "meeting", "have met"],
        2,
        "To trong look forward to là giới từ.",
      ],
      [
        "___ additional audiobooks is part of the head librarian's plan to modernize the library's collections.",
        ["Purchases", "Purchasing", "Has purchased", "Will be purchasing"],
        1,
        "Cụm V-ing làm chủ ngữ số ít.",
      ],
      [
        "Mercox Cosmetics hopes ___ its number one ranking in consumer growth by expanding its market in South Asia.",
        ["to defend", "defense", "defending", "defended"],
        0,
        "Hope + to V.",
      ],
      [
        "If you wish to pay for this computer workshop by ___ your credit card, please contact Linda Wagner at 555-4236.",
        ["used", "using", "usage", "usable"],
        1,
        "By + V-ing diễn tả cách thức.",
      ],
      [
        "National Bank officials announced that they have taken the necessary steps ___ another computer system failure.",
        ["prevented", "to prevent", "prevent", "were prevented"],
        1,
        "Take steps to do = thực hiện biện pháp nhằm…",
      ],
      [
        "The business consultant suggests ___ the merger plan carefully before negotiations begin.",
        ["review", "reviews", "reviewing", "reviewed"],
        2,
        "Suggest reviewing là đề xuất xem xét.",
      ],
      [
        "It is important for companies ___ professional development opportunities in order to retain qualified staff.",
        ["offering", "offer", "to offer", "offered"],
        2,
        "It is important for someone to do something.",
      ],
    ],
  ],
  [
    "03 · Part 6",
    [
      "July 7 · Dear Mr. Whitney,",
      "This letter serves to confirm that Naoko Sugimori (11) with Takana Motors. Ms. Sugimori has held the title of Systems Analyst for four years and earns a salary in the upper range for that post. (12)",
      "I will also testify to (13) high level of performance. (14) working with Takana Motors, Ms. Sugimori has demonstrated a strong work ethic and excellent business insight.",
      "If you have any further questions, please do not hesitate to contact me at 03-3092-8374.",
      "Sincerely, Jessica Krause, Engineering Program Director, Takana Motors",
    ],
    [
      [
        "11 · Naoko Sugimori ___ with Takana Motors.",
        [
          "had been employed",
          "will be employed",
          "is employed",
          "has employed",
        ],
        2,
        "Công việc hiện tại ở thể bị động.",
      ],
      [
        "12 · ___",
        [
          "Our new entry-level vehicle is also very popular.",
          "In addition, she earns an annual bonus that is higher than average.",
          "Likewise, she works well under pressure.",
          "I will be happy to offer her a position with our company.",
        ],
        1,
        "Mạch văn đang nói về thu nhập nên tiếp tục bằng tiền thưởng.",
      ],
      [
        "13 · I will also testify to ___ high level of performance.",
        ["our", "its", "your", "her"],
        3,
        "Thành tích của cô Sugimori.",
      ],
      [
        "14 · ___ working with Takana Motors, Ms. Sugimori has demonstrated a strong work ethic and excellent business insight.",
        ["While", "Whether", "Prior to", "As long as"],
        0,
        "While + V-ing rút gọn mệnh đề chỉ thời gian cùng chủ ngữ.",
      ],
    ],
  ],
  [
    "03 · Part 7",
    [
      "Moving Sale! Cam & Cornelius is moving! We can't bring everything to our new location, so we are having a big inventory sale!",
      "April 22–27 · Open Mon.–Sat. 10 A.M.–8 P.M. · 25% off tables and chairs · 35% off sofas · 40% off bedding · 50% off kitchenware.",
      "Remember to visit us starting May 1 at our new place! Old Address: 1304 Darwin Street → New Address: 1425 Pitt Road",
      "April 17 · Product Inquiry · Dear Mr. Kwon,",
      "I saw your advertisement and was interested in purchasing some items for my new bakery. First, I would like approximately 75 white porcelain plates of all different sizes and shapes. Also, I will be needing 4 wooden tables and 16 wooden chairs. There should be four seats per table. The table measurements should be 76 centimeters in height, 152 centimeters in length, and 96 centimeters in width.",
      "If you have any of the requested products in stock, I can visit Cam & Cornelius on the first day of the sale to see the items in person. Thank you. Sincerely, Emily Mancini",
      "April 18 · RE: Product Inquiry · Dear Ms. Mancini,",
      "Thank you for choosing Cam & Cornelius. I have checked our inventory and listed all the dishware that meets your requirements.",
      "Rayna · 12 centimeters, square · 15 items",
      "Chelsea · 18 centimeters, round · 19 items",
      "Stephano · 46 centimeters long, 38 centimeters wide, rectangular · 23 items",
      "As for the tables and chairs, I do not have any that fit your requirements. I will set aside all the merchandise mentioned above. I look forward to seeing you at the store. Regards, Cornelius Kwon",
    ],
    [
      [
        "15. What will happen on Darwin Street?",
        [
          "A man will build new chairs.",
          "A store will have a sale.",
          "A new furniture shop will open.",
          "A delivery will be made to a bakery.",
        ],
        1,
        "Đợt giảm giá diễn ra trước khi cửa hàng chuyển đi.",
      ],
      [
        "16. What is NOT mentioned as one of Ms. Mancini's requirements for tables?",
        [
          "Each one should be made of wood.",
          "Each one should seat four people.",
          "Each one should be 76 centimeters high.",
          "Each one should have a circular shape.",
        ],
        3,
        "Không có yêu cầu về bàn tròn.",
      ],
      [
        "17. When will Ms. Mancini most likely go to Cam & Cornelius?",
        ["April 17", "April 18", "April 22", "April 27"],
        2,
        "Ngày đầu của đợt giảm giá là 22 tháng 4.",
      ],
      [
        "18. In the second e-mail, “meets” is closest in meaning to ___.",
        ["greets", "fulfills", "purchases", "competes"],
        1,
        "Meet requirements là đáp ứng yêu cầu.",
      ],
      [
        "19. What is true about the Rayna products in inventory?",
        [
          "They are white.",
          "There are many sizes.",
          "They are plastic.",
          "There are 23 available.",
        ],
        0,
        "Danh sách đáp ứng yêu cầu đĩa sứ trắng. Rayna chỉ có 15 chiếc.",
      ],
    ],
  ],
];
const speech = [
  [
    "Our support team agreed to undertake a review of the checkout system.",
    "Nhóm hỗ trợ của chúng tôi đồng ý đảm nhận việc rà soát hệ thống thanh toán.",
  ],
  [
    "We noticed that response times fluctuated during the day.",
    "Chúng tôi nhận thấy thời gian phản hồi dao động trong ngày.",
  ],
  [
    "Several customers had to wait a full minute to pay.",
    "Một số khách hàng phải đợi trọn một phút để thanh toán.",
  ],
  [
    "To alleviate the pressure on the server, I suggested saving product details in a local cache.",
    "Để giảm tải cho máy chủ, tôi đề xuất lưu thông tin sản phẩm vào bộ nhớ đệm cục bộ.",
  ],
  [
    "This change entailed updating our mobile app as well.",
    "Thay đổi này đòi hỏi cập nhật cả ứng dụng di động.",
  ],
  [
    "We decided not to omit any tests just to expedite delivery.",
    "Chúng tôi quyết định không bỏ qua bất kỳ bài kiểm thử nào chỉ để giao hàng nhanh hơn.",
  ],
  [
    "By testing early, we avoided incurring extra costs.",
    "Nhờ kiểm thử sớm, chúng tôi tránh được chi phí phát sinh.",
  ],
  [
    "Now we look forward to sharing the results with our client.",
    "Giờ chúng tôi mong được chia sẻ kết quả với khách hàng.",
  ],
];
const discussion = [
  "What tasks does your job entail?",
  "Why might response times fluctuate?",
  "How can your team alleviate pressure on a busy server?",
  "What would you suggest doing before a release?",
  "Which details can you omit from a weekly report?",
  "How can you expedite delivery without skipping tests?",
  "What costs might you incur if the launch is late?",
  "What do you look forward to doing next month?",
];
const translations = words.map((w) => [w[7][1], w[7][0]]);
const notes = [
  [
    "Nghiên cứu và công việc",
    [
      [
        "conduct a study / undertake a study",
        "thực hiện một nghiên cứu",
        [
          "We plan to [conduct a study] on why users leave the checkout page.",
          "Chúng tôi dự định nghiên cứu lý do người dùng rời trang thanh toán.",
        ],
        [
          "The university agreed to [undertake a study] of local traffic.",
          "Trường đại học đồng ý thực hiện một nghiên cứu về giao thông địa phương.",
        ],
      ],
      [
        "compile",
        "tổng hợp",
        [
          "Could you [compile] the survey results into a short report?",
          "Bạn có thể tổng hợp kết quả khảo sát thành một báo cáo ngắn không?",
        ],
      ],
      [
        "via",
        "thông qua",
        [
          "Please send the signed contract [via] email.",
          "Vui lòng gửi hợp đồng đã ký qua email.",
        ],
      ],
      [
        "upon receipt of",
        "ngay khi nhận",
        [
          "We will ship your order [upon receipt of] payment.",
          "Chúng tôi sẽ gửi hàng ngay khi nhận được tiền thanh toán.",
        ],
      ],
      [
        "alleviate / ease / relieve",
        "làm dịu, giảm bớt",
        [
          "Clear instructions can [alleviate] customers’ concerns about the new system.",
          "Hướng dẫn rõ ràng có thể làm dịu lo ngại của khách hàng về hệ thống mới.",
        ],
        [
          "We hired two assistants to [ease] the workload.",
          "Chúng tôi thuê hai trợ lý để giảm bớt khối lượng công việc.",
        ],
        [
          "Short breaks help [relieve] stress during busy days.",
          "Những giờ nghỉ ngắn giúp giảm căng thẳng vào những ngày bận rộn.",
        ],
      ],
      [
        "decline",
        "suy giảm hoặc từ chối",
        [
          "Sales usually [decline] after the holidays.",
          "Doanh số thường giảm sau kỳ nghỉ lễ.",
        ],
        [
          "I had to [decline] the invitation because I was traveling.",
          "Tôi phải từ chối lời mời vì đang đi công tác.",
        ],
      ],
      [
        "incur a fee",
        "chịu phí",
        [
          "You may [incur a fee] if you cancel after noon.",
          "Bạn có thể phải chịu phí nếu hủy sau buổi trưa.",
        ],
      ],
      [
        "charge a fee",
        "thu phí",
        [
          "Does the bank [charge a fee] for international transfers?",
          "Ngân hàng có thu phí chuyển tiền quốc tế không?",
        ],
      ],
      [
        "review 50 words",
        "ôn 50 từ (lời nhắc của người học)",
        [
          "I plan to [review 50 words] before Friday’s test.",
          "Tôi dự định ôn 50 từ trước bài kiểm tra thứ Sáu.",
        ],
      ],
    ],
  ],
  [
    "Động từ trong bài ETS",
    [
      [
        "concede",
        "thừa nhận, nhượng bộ",
        [
          "I have to [concede] that your solution is faster.",
          "Tôi phải thừa nhận rằng giải pháp của bạn nhanh hơn.",
        ],
      ],
      [
        "acknowledge",
        "xác nhận",
        [
          "Please [acknowledge] receipt of the updated invoice.",
          "Vui lòng xác nhận đã nhận hóa đơn cập nhật.",
        ],
      ],
      [
        "intensify",
        "tăng cường",
        [
          "Competition may [intensify] when the new store opens.",
          "Cạnh tranh có thể gay gắt hơn khi cửa hàng mới khai trương.",
        ],
      ],
      [
        "impede / obstruct",
        "cản trở",
        [
          "Slow approvals can [impede] progress on the project.",
          "Việc phê duyệt chậm có thể cản trở tiến độ dự án.",
        ],
        [
          "Please move the boxes so they don’t [obstruct] the exit.",
          "Vui lòng chuyển các thùng đi để chúng không chắn lối ra.",
        ],
      ],
      [
        "indulge in",
        "tự thưởng, tận hưởng",
        [
          "After a busy week, I like to [indulge in] a long lunch.",
          "Sau một tuần bận rộn, tôi thích tự thưởng cho mình một bữa trưa thong thả.",
        ],
      ],
      [
        "interpret",
        "diễn giải, phiên dịch",
        [
          "How should we [interpret] these survey results?",
          "Chúng ta nên diễn giải kết quả khảo sát này như thế nào?",
        ],
        [
          "Can you [interpret] for our guests during the meeting?",
          "Bạn có thể phiên dịch cho khách trong cuộc họp không?",
        ],
      ],
      [
        "induce",
        "gây ra",
        [
          "A large discount may [induce] customers to buy more than they need.",
          "Mức giảm giá lớn có thể khiến khách mua nhiều hơn nhu cầu.",
        ],
      ],
      [
        "indicate",
        "chỉ ra",
        [
          "The red lights [indicate] that the server is offline.",
          "Đèn đỏ cho biết máy chủ đang ngoại tuyến.",
        ],
      ],
      [
        "assent to",
        "đồng ý",
        [
          "Both parties must [assent to] the revised terms.",
          "Cả hai bên phải đồng ý với các điều khoản đã sửa đổi.",
        ],
      ],
      [
        "withhold",
        "giữ lại, khấu trừ",
        [
          "We may [withhold] payment until the repairs are complete.",
          "Chúng tôi có thể tạm giữ khoản thanh toán đến khi sửa chữa xong.",
        ],
      ],
      [
        "interfere with",
        "can thiệp, cản trở",
        [
          "Background noise can [interfere with] voice recognition.",
          "Tiếng ồn xung quanh có thể ảnh hưởng đến khả năng nhận dạng giọng nói.",
        ],
      ],
    ],
  ],
  [
    "Kinh doanh và thanh toán",
    [
      [
        "rival",
        "đối thủ, cạnh tranh với",
        [
          "Our main [rival] has just opened a branch nearby.",
          "Đối thủ chính của chúng tôi vừa mở một chi nhánh gần đây.",
        ],
        [
          "Our online sales now [rival] our in-store sales.",
          "Doanh số trực tuyến của chúng tôi giờ đã ngang ngửa doanh số tại cửa hàng.",
        ],
      ],
      [
        "unexpected obstacle",
        "trở ngại bất ngờ",
        [
          "A power outage was an [unexpected obstacle] during the product launch.",
          "Mất điện là một trở ngại bất ngờ trong buổi ra mắt sản phẩm.",
        ],
      ],
      [
        "official",
        "quan chức, chính thức",
        [
          "A city [official] inspected the building yesterday.",
          "Một quan chức thành phố đã kiểm tra tòa nhà hôm qua.",
        ],
        [
          "We are waiting for the [official] announcement.",
          "Chúng tôi đang chờ thông báo chính thức.",
        ],
      ],
      [
        "entire",
        "toàn bộ",
        [
          "The [entire] team attended the training session.",
          "Cả nhóm đã tham dự buổi đào tạo.",
        ],
      ],
      [
        "institute a ban",
        "ban hành lệnh cấm",
        [
          "The company plans to [institute a ban] on smoking indoors.",
          "Công ty dự định ban hành lệnh cấm hút thuốc trong nhà.",
        ],
      ],
      [
        "surpass / exceed",
        "vượt",
        [
          "We expect sales to [surpass] last year’s total.",
          "Chúng tôi kỳ vọng doanh số sẽ vượt tổng doanh số năm ngoái.",
        ],
        [
          "Please make sure the costs do not [exceed] our budget.",
          "Vui lòng đảm bảo chi phí không vượt ngân sách.",
        ],
      ],
      [
        "purchase",
        "mua",
        [
          "We need to [purchase] three laptops for the new hires.",
          "Chúng tôi cần mua ba máy tính xách tay cho nhân viên mới.",
        ],
      ],
      [
        "consumer growth",
        "tăng trưởng số người tiêu dùng",
        [
          "The report shows strong [consumer growth] in the mobile payments market.",
          "Báo cáo cho thấy số người dùng dịch vụ thanh toán di động tăng mạnh.",
        ],
      ],
      [
        "pay for",
        "trả tiền cho",
        [
          "Can I [pay for] the workshop by credit card?",
          "Tôi có thể trả phí hội thảo bằng thẻ tín dụng không?",
        ],
      ],
      [
        "pay off",
        "trả hết nợ, đem lại kết quả",
        [
          "We hope to [pay off] the loan by December.",
          "Chúng tôi hy vọng trả hết khoản vay trước tháng 12.",
        ],
        [
          "All those hours of practice will [pay off] during the presentation.",
          "Những giờ luyện tập đó sẽ mang lại kết quả khi thuyết trình.",
        ],
      ],
      [
        "failure",
        "sự cố, thất bại",
        [
          "A network [failure] delayed the online meeting.",
          "Sự cố mạng khiến cuộc họp trực tuyến bị hoãn.",
        ],
      ],
      [
        "negotiation",
        "thương lượng",
        [
          "The final price is still open to [negotiation].",
          "Giá cuối cùng vẫn có thể thương lượng.",
        ],
      ],
    ],
  ],
  [
    "Thư xác nhận công việc",
    [
      [
        "testify to",
        "xác nhận, làm chứng",
        [
          "I can [testify to] her ability to manage a large team.",
          "Tôi có thể xác nhận năng lực quản lý một nhóm lớn của cô ấy.",
        ],
      ],
      [
        "demonstrate",
        "chứng minh",
        [
          "Could you [demonstrate] how the new scanner works?",
          "Bạn có thể trình bày cách máy quét mới hoạt động không?",
        ],
      ],
      [
        "work ethic",
        "đạo đức làm việc",
        [
          "His strong [work ethic] sets an example for new employees.",
          "Tinh thần làm việc nghiêm túc của anh ấy là tấm gương cho nhân viên mới.",
        ],
      ],
      [
        "insight",
        "sự am hiểu",
        [
          "The interviews gave us [insight] into how customers use the app.",
          "Các cuộc phỏng vấn giúp chúng tôi hiểu sâu hơn cách khách hàng dùng ứng dụng.",
        ],
      ],
      [
        "pressure",
        "áp lực",
        [
          "She stays calm under [pressure].",
          "Cô ấy vẫn bình tĩnh khi chịu áp lực.",
        ],
      ],
      [
        "likewise",
        "tương tự",
        [
          "The sales team cut costs, and our department did [likewise].",
          "Nhóm bán hàng đã cắt giảm chi phí và phòng chúng tôi cũng làm như vậy.",
        ],
      ],
      [
        "serve to",
        "có tác dụng",
        [
          "These weekly meetings [serve to] keep everyone informed.",
          "Các cuộc họp hằng tuần này giúp mọi người nắm được thông tin.",
        ],
      ],
      [
        "earn a salary",
        "nhận lương",
        [
          "Our trainees [earn a salary] while they learn on the job.",
          "Các học viên của chúng tôi được trả lương trong thời gian học việc.",
        ],
      ],
      [
        "hold the title of",
        "giữ chức danh",
        [
          "I [hold the title of] senior analyst at a software company.",
          "Tôi giữ chức danh chuyên viên phân tích cấp cao tại một công ty phần mềm.",
        ],
      ],
      [
        "further",
        "thêm",
        [
          "Please contact our support team for [further] details.",
          "Vui lòng liên hệ nhóm hỗ trợ để biết thêm chi tiết.",
        ],
      ],
      [
        "hesitate",
        "do dự",
        [
          "Please don’t [hesitate] to ask for help.",
          "Bạn cứ mạnh dạn nhờ hỗ trợ.",
        ],
      ],
      [
        "as long as",
        "miễn là",
        [
          "You can work remotely [as long as] you attend the daily meeting.",
          "Bạn có thể làm việc từ xa miễn là tham dự cuộc họp hằng ngày.",
        ],
      ],
      [
        "whether … or",
        "liệu … hay",
        [
          "We need to decide [whether] to repair the printer [or] replace it.",
          "Chúng ta cần quyết định nên sửa máy in hay thay máy mới.",
        ],
      ],
      [
        "prior to",
        "trước",
        [
          "Please back up your files [prior to] the upgrade.",
          "Vui lòng sao lưu các tệp trước khi nâng cấp.",
        ],
      ],
      [
        "any further questions",
        "bất kỳ câu hỏi nào khác",
        [
          "Do you have [any further questions] about the contract?",
          "Bạn còn câu hỏi nào về hợp đồng không?",
        ],
      ],
    ],
  ],
  [
    "Mua hàng và kho hàng",
    [
      [
        "bedding",
        "đồ dùng giường ngủ",
        [
          "The hotel orders fresh [bedding] for every room.",
          "Khách sạn đặt bộ chăn ga mới cho từng phòng.",
        ],
      ],
      [
        "approximately",
        "xấp xỉ",
        [
          "Delivery takes [approximately] three business days.",
          "Thời gian giao hàng khoảng ba ngày làm việc.",
        ],
      ],
      [
        "porcelain plate",
        "đĩa sứ",
        [
          "One [porcelain plate] broke during shipping.",
          "Một chiếc đĩa sứ bị vỡ trong quá trình vận chuyển.",
        ],
      ],
      [
        "measurement",
        "số đo",
        [
          "Please check each [measurement] before ordering the shelves.",
          "Vui lòng kiểm tra từng số đo trước khi đặt kệ.",
        ],
      ],
      [
        "dishware",
        "bát đĩa",
        [
          "The restaurant needs new [dishware] for the outdoor dining area.",
          "Nhà hàng cần bát đĩa mới cho khu ăn uống ngoài trời.",
        ],
      ],
      [
        "inventory",
        "hàng tồn kho",
        [
          "We check our [inventory] every Friday.",
          "Chúng tôi kiểm tra hàng tồn kho vào mỗi thứ Sáu.",
        ],
      ],
      [
        "in stock",
        "còn hàng",
        [
          "Do you have this model [in stock]?",
          "Mẫu này bên bạn còn hàng không?",
        ],
      ],
      [
        "set aside",
        "để riêng",
        [
          "Could you [set aside] four chairs for our guests?",
          "Bạn có thể dành riêng bốn ghế cho khách của chúng tôi không?",
        ],
      ],
    ],
  ],
];

const grammarPairs = grammar.map(([title, pattern, rule, ...pairs]) => [
  title,
  pattern,
  rule,
  ...pairs.flatMap((text, i) => (i % 2 ? [] : [[text, pairs[i + 1]]])),
]);

export default {
  id: "03",
  title: "Unit 03 · Infinitives and Gerunds",
  topic: "Checkout performance",
  intro: "Phần giải thích bổ sung dựa trên ví dụ và bài tập trong ảnh.",
  words,
  artCaptions,
  notes,
  groups,
  translations,
  speech,
  discussion,
  grammar: grammarPairs,
};
