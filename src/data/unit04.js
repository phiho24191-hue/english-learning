const words = [
  [
    "benefit",
    "/ˈbenəfɪt/",
    "v., n.",
    "hưởng lợi, có lợi cho, phúc lợi",
    ["beneficial (adj)", "beneficiary (n) người thụ hưởng", "gain from"],
    ["benefit from doing", "benefit society", "membership benefits"],
    [
      [
        "Travelers benefit financially from making their own hotel reservations.",
        "Du khách tiết kiệm tiền nhờ tự đặt phòng khách sạn.",
      ],
    ],
    [
      "New hires benefit from having a mentor.",
      "Nhân viên mới được lợi khi có người hướng dẫn.",
    ],
  ],
  [
    "grant",
    "/ɡrænt/",
    "v., n.",
    "cấp, cho phép, khoản tài trợ",
    ["granted", "grantee (n)", "award, give"],
    [
      "grant permission",
      "government grant",
      "take someone for granted = xem sự giúp đỡ của ai là đương nhiên",
    ],
    [
      [
        "Time for questions will be granted following Mr. Tanaka's speech.",
        "Sau bài phát biểu của ông Tanaka sẽ có thời gian dành cho câu hỏi.",
      ],
      [
        "The committee will distribute funds from the research grant.",
        "Ủy ban sẽ phân bổ tiền từ khoản tài trợ nghiên cứu.",
      ],
      [
        "He never praises his wife. He just takes her for granted.",
        "Anh ấy không bao giờ khen vợ mà cứ xem những gì cô ấy làm là đương nhiên.",
      ],
    ],
    [
      "Can you grant me access to the repository?",
      "Bạn có thể cấp cho tôi quyền truy cập kho mã không?",
    ],
  ],
  [
    "encourage",
    "/ɪnˈkɝɪdʒ/",
    "v.",
    "khuyến khích",
    ["encouragement (n)", "encouraging (adj)", "motivate"],
    [
      "encourage someone to do",
      "be encouraged to do",
      "trái nghĩa discourage someone from doing",
    ],
    [
      [
        "Spectators are encouraged to use the shuttle bus service.",
        "Khán giả được khuyến khích sử dụng xe buýt đưa đón.",
      ],
    ],
    [
      "We encourage interns to ask questions.",
      "Chúng tôi khuyến khích thực tập sinh đặt câu hỏi.",
    ],
  ],
  [
    "express",
    "/ɪkˈspres/",
    "v., adj.",
    "bày tỏ, diễn đạt, tốc hành",
    ["expression (n)", "expressive (adj) diễn cảm", "convey"],
    [
      "express delivery",
      "express gratitude, concern, interest or opposition",
      "express confidence in",
    ],
    [
      [
        "Sien Industries' new mission statement expresses the company's goals precisely.",
        "Tuyên bố sứ mệnh mới của Sien Industries diễn đạt chính xác mục tiêu của công ty.",
      ],
      [
        "The sales team expressed confidence in opening a store in China.",
        "Đội bán hàng bày tỏ sự tự tin về việc mở cửa hàng ở Trung Quốc.",
      ],
    ],
    [
      "The client expressed concern about delays.",
      "Khách hàng bày tỏ lo ngại về sự chậm trễ.",
    ],
  ],
  [
    "respond",
    "/rɪˈspɑːnd/",
    "v.",
    "phản hồi, đáp lại",
    ["response (n)", "respondent (n)", "responsive (adj)", "reply"],
    [
      "respond to an invitation",
      "reply to an email nhưng answer an email",
      "a response to",
    ],
    [
      [
        "Please respond to this e-mail as soon as possible.",
        "Vui lòng phản hồi email này sớm nhất có thể.",
      ],
    ],
    [
      "We aim to respond to tickets within an hour.",
      "Chúng tôi đặt mục tiêu phản hồi yêu cầu trong vòng một giờ.",
    ],
  ],
  [
    "limit",
    "/ˈlɪmɪt/",
    "v., n.",
    "giới hạn, hạn chế",
    ["limitation (n)", "limited (adj)", "restrict"],
    ["limit something to", "set a limit on"],
    [
      [
        "We recommend reservations because hotel accommodations are limited.",
        "Chúng tôi khuyên bạn nên đặt trước vì số phòng khách sạn có hạn.",
      ],
    ],
    [
      "We limit uploads to ten files.",
      "Chúng tôi giới hạn mỗi lần tải lên ở mười tệp.",
    ],
  ],
  [
    "participate",
    "/pɑːrˈtɪsəpeɪt/",
    "v.",
    "tham gia",
    ["participation (n)", "participant (n)", "take part in"],
    ["participate in a workshop", "attend city festivals không có in"],
    [
      [
        "Your request to participate in the outside workshop has been approved.",
        "Yêu cầu tham gia hội thảo bên ngoài của bạn đã được duyệt.",
      ],
      [
        "Many residents participate in city festivals during the summer season.",
        "Nhiều cư dân tham gia các lễ hội thành phố vào mùa hè.",
      ],
    ],
    [
      "All teams can participate in the demo.",
      "Tất cả các nhóm đều có thể tham gia buổi trình diễn.",
    ],
  ],
  [
    "involve",
    "/ɪnˈvɑːlv/",
    "v.",
    "bao gồm, liên quan đến",
    ["involvement (n)", "involved (adj)", "entail"],
    ["involve doing", "be involved in", "an involved task = nhiệm vụ phức tạp"],
    [
      [
        "The work of a journalist involves a lot of travel.",
        "Nghề báo đòi hỏi đi lại nhiều.",
      ],
    ],
    [
      "Testing involves checking error messages.",
      "Việc kiểm thử bao gồm kiểm tra thông báo lỗi.",
    ],
  ],
  [
    "seek",
    "/siːk/",
    "v.",
    "tìm kiếm, cố gắng",
    ["sought, sought", "seeker (n)", "look for"],
    ["seek advice = search for advice", "seek to do = cố gắng làm"],
    [
      [
        "Roxy Koeing is actively seeking a new venue for her summer concert.",
        "Roxy Koeing đang tích cực tìm địa điểm mới cho buổi hòa nhạc mùa hè.",
      ],
    ],
    [
      "We are seeking feedback from users.",
      "Chúng tôi đang xin ý kiến phản hồi từ người dùng.",
    ],
  ],
  [
    "reveal",
    "/rɪˈviːl/",
    "v.",
    "tiết lộ, công bố",
    ["revelation (n)", "disclose, unveil", "trái nghĩa conceal"],
    ["reveal a product", "reveal that", "an unveiling = lễ ra mắt"],
    [
      [
        "Bebel Electronics has just revealed its new line of digital cameras.",
        "Bebel Electronics vừa giới thiệu dòng máy ảnh kỹ thuật số mới.",
      ],
    ],
    [
      "The logs revealed a hidden bug.",
      "Nhật ký hệ thống cho thấy một lỗi ẩn.",
    ],
  ],
  [
    "evaluate",
    "/ɪˈvæljueɪt/",
    "v.",
    "đánh giá",
    ["evaluation (n)", "evaluator (n)", "assess"],
    ["evaluate risks", "evaluate performance"],
    [
      [
        "Before starting a business, you should carefully evaluate the financial risks.",
        "Trước khi khởi nghiệp, bạn nên đánh giá kỹ các rủi ro tài chính.",
      ],
    ],
    ["Let's evaluate the prototype together.", "Hãy cùng đánh giá bản mẫu."],
  ],
  [
    "double",
    "/ˈdʌbəl/",
    "v., adj.",
    "tăng gấp đôi, kép",
    ["doubling (n)", "doubled", "twice as much"],
    ["double the size of", "double in value"],
    [
      [
        "Kasper-Levi is doubling its marketing budget in Asia.",
        "Kasper-Levi đang tăng gấp đôi ngân sách tiếp thị tại châu Á.",
      ],
    ],
    [
      "We plan to double our test capacity.",
      "Chúng tôi dự định tăng gấp đôi năng lực kiểm thử.",
    ],
  ],
  [
    "acquire",
    "/əˈkwaɪɚ/",
    "v.",
    "có được, tiếp thu, mua lại",
    ["acquisition (n)", "acquired (adj)", "obtain"],
    ["acquire expertise", "acquire a permit"],
    [
      [
        "Mr. Hodgkins acquired construction permits during the week of March 12.",
        "Ông Hodgkins đã có được các giấy phép xây dựng trong tuần có ngày 12 tháng 3.",
      ],
    ],
    [
      "Junior engineers acquire new skills through practice.",
      "Kỹ sư mới tích lũy kỹ năng qua thực hành.",
    ],
  ],
  [
    "propose",
    "/prəˈpoʊz/",
    "v.",
    "đề xuất, cầu hôn",
    ["proposal (n)", "proposed (adj)", "suggest"],
    ["propose doing", "propose a plan", "propose that we do"],
    [
      [
        "Several architects proposed design plans for the Hadler Building's addition.",
        "Một số kiến trúc sư đề xuất phương án thiết kế phần mở rộng của tòa nhà Hadler.",
      ],
    ],
    [
      "I propose testing the patch first.",
      "Tôi đề xuất kiểm thử bản vá trước.",
    ],
  ],
  [
    "merge",
    "/mɝːdʒ/",
    "v.",
    "hợp nhất, sáp nhập",
    ["merger (n)", "merged", "combine"],
    ["merge with", "merge A into B"],
    [
      [
        "Ever since the two companies merged, overall profits have increased considerably.",
        "Kể từ khi hai công ty sáp nhập, tổng lợi nhuận đã tăng đáng kể.",
      ],
    ],
    [
      "Please merge this branch into the main branch.",
      "Hãy hợp nhất nhánh này vào nhánh chính.",
    ],
  ],
  [
    "intend",
    "/ɪnˈtend/",
    "v.",
    "dự định",
    [
      "intended (adj)",
      "intentional (adj) cố ý",
      "intention, intent (n)",
      "plan",
    ],
    [
      "intend to do",
      "be intended for someone",
      "intended departure",
      "intended audience",
    ],
    [
      [
        "Baxter Consulting intends to combine information from various sources.",
        "Baxter Consulting dự định kết hợp thông tin từ nhiều nguồn.",
      ],
    ],
    [
      "We intend to release the update in June.",
      "Chúng tôi dự định phát hành bản cập nhật vào tháng 6.",
    ],
  ],
  [
    "inform",
    "/ɪnˈfɔːrm/",
    "v.",
    "thông báo cho",
    [
      "information (n)",
      "informative (adj) giàu thông tin",
      "informed (adj) am hiểu",
      "notify",
    ],
    [
      "inform someone of something",
      "inform someone that",
      "keep someone informed",
    ],
    [
      [
        "Judith Cooke will inform you of the exact shipment date.",
        "Judith Cooke sẽ thông báo cho bạn ngày gửi hàng chính xác.",
      ],
    ],
    [
      "Please inform the client of the delay.",
      "Vui lòng báo cho khách hàng về sự chậm trễ.",
    ],
  ],
  [
    "exceed",
    "/ɪkˈsiːd/",
    "v.",
    "vượt quá",
    ["excess (n)", "excessive (adj)", "excessively (adv)", "surpass"],
    ["exceed expectations", "go over budget", "more than expected"],
    [
      [
        "Audiotimes' financial success exceeded the expectations of economic analysts.",
        "Thành công tài chính của Audiotimes vượt kỳ vọng của các nhà phân tích kinh tế.",
      ],
    ],
    [
      "Traffic exceeded our forecast.",
      "Lưu lượng truy cập vượt dự báo của chúng tôi.",
    ],
  ],
  [
    "authorize",
    "/ˈɔːθəraɪz/",
    "v.",
    "cho phép, ủy quyền",
    [
      "authorization (n)",
      "authority (n) thẩm quyền",
      "authorized (adj)",
      "permit",
    ],
    ["authorize someone to do", "without prior authorization"],
    [
      [
        "Only the landowner may authorize improvements to the property.",
        "Chỉ chủ đất mới có quyền cho phép cải tạo bất động sản.",
      ],
    ],
    [
      "Only managers can authorize refunds.",
      "Chỉ quản lý mới có thể phê duyệt hoàn tiền.",
    ],
  ],
  [
    "comply",
    "/kəmˈplaɪ/",
    "v.",
    "tuân thủ",
    ["compliance (n)", "compliant (adj)", "adhere to"],
    ["comply with", "be compliant with", "be in compliance with"],
    [
      [
        "Food vendors must comply with all applicable policies.",
        "Nhà cung cấp thực phẩm phải tuân thủ mọi chính sách áp dụng.",
      ],
      [
        "Every food product sold here must be in compliance with local sanitation laws.",
        "Mọi thực phẩm bán ở đây phải tuân thủ quy định vệ sinh địa phương.",
      ],
    ],
    [
      "Our app complies with company policy.",
      "Ứng dụng của chúng tôi tuân thủ chính sách công ty.",
    ],
  ],
];
const artCaptions = [
  "Khoản tiền tiết kiệm tăng lên",
  "Chìa khóa được cấp để mở khóa",
  "Lời động viên giúp đồng đội tiến lên",
  "Lời cảm ơn trong bong bóng hội thoại",
  "Mũi tên trả lời thư",
  "Mức tối đa là mười tệp",
  "Ba người cùng tham gia cuộc họp",
  "Các bước liên kết trong một quy trình",
  "Kính lúp tìm địa điểm trên bản đồ",
  "Vén màn ra mắt máy ảnh",
  "Phiếu đánh giá theo sao",
  "Cột thứ hai cao gấp đôi",
  "Nhận giấy phép xây dựng",
  "Ý tưởng mới trên bản thiết kế",
  "Hai nhánh nhập thành một",
  "Đánh dấu kế hoạch tháng 6",
  "Chuông báo có tin mới",
  "Đường biểu diễn vượt ngưỡng dự báo",
  "Đóng dấu phê duyệt văn bản",
  "Đánh dấu đạt mọi yêu cầu trong danh sách",
];
const grammar = [
  [
    "04 · No và not",
    "no + danh từ · not + tính từ, trạng từ hoặc cụm động từ",
    "No là từ hạn định trong no time, no choice. Not phủ định trong not going, not busy, not likely. Tránh no busy. No + danh từ thường tương đương not … any + danh từ.",
    "We have no time left.",
    "Chúng ta không còn thời gian.",
    "The server is not busy.",
    "Máy chủ không bận.",
  ],
  [
    "04 · Trợ động từ",
    "be, have hoặc động từ khuyết thiếu + not / never · do/does/did not + V",
    "Đặt not sau trợ động từ đầu tiên. Với động từ thường ở hiện tại hoặc quá khứ đơn dùng do, không dùng does not knows. Never đã có nghĩa phủ định và có thể đứng trước động từ thường.",
    "He will not arrive today.",
    "Hôm nay anh ấy sẽ không đến.",
    "You should never eat there.",
    "Bạn tuyệt đối không nên ăn ở đó.",
    "She does not know him.",
    "Cô ấy không biết anh ấy.",
    "They do not live in Chicago.",
    "Họ không sống ở Chicago.",
    "We did not deploy the change.",
    "Chúng tôi chưa triển khai thay đổi đó.",
  ],
  [
    "04 · Phủ định cụm không chia thì",
    "not to V · not V-ing · in order not to V",
    "Đặt not trước cụm cần phủ định. Phân biệt không quyết định với quyết định không làm. Tránh dùng do not trước danh động từ. Cụm phân từ đầu câu phải cùng chủ thể với mệnh đề chính.",
    "He prefers not taking the bus to work.",
    "Anh ấy thích tránh đi xe buýt đến chỗ làm.",
    "In order not to fail again, you should work harder.",
    "Để không thất bại lần nữa, bạn nên nỗ lực hơn.",
    "Not knowing what to do, he just stood still.",
    "Không biết làm gì, anh ấy cứ đứng yên.",
    "We decided not to release today.",
    "Chúng tôi quyết định hôm nay chưa phát hành.",
  ],
  [
    "04 · Tránh phủ định thừa",
    "not … any = no · hardly, scarcely, seldom",
    "Trong tiếng Anh chuẩn, tránh does not have no money và could not hardly khi chỉ có một ý phủ định. Hardly và scarcely là hầu như không, seldom là hiếm khi. Unless thường bằng if … not. Lest nghĩa là e rằng, tránh thêm not nếu không định đảo nghĩa.",
    "She does not have any money.",
    "Cô ấy không có tiền.",
    "We could hardly understand the situation.",
    "Chúng tôi hầu như không hiểu tình hình.",
    "We cannot proceed unless the client agrees.",
    "Chúng ta không thể tiếp tục nếu khách hàng chưa đồng ý.",
  ],
  [
    "04 · Cấu trúc song song",
    "A, B and C · either X or Y",
    "Giữ cùng dạng cho các thành phần ngang hàng. Đổi handsome, honest, and has a lot of money thành ba tính từ. Với either in English or Korean, đặt in ở cả hai vế hoặc đưa in ra trước either để phạm vi rõ ràng.",
    "He is handsome, honest, and rich.",
    "Anh ấy đẹp trai, trung thực và giàu có.",
    "You may answer the question either in English or in Korean.",
    "Bạn có thể trả lời bằng tiếng Anh hoặc tiếng Hàn.",
    "We design, test, and maintain software.",
    "Chúng tôi thiết kế, kiểm thử và bảo trì phần mềm.",
  ],
  [
    "04 · Phân từ trong Part 5",
    "-ing gây cảm xúc · -ed trải nghiệm cảm xúc · N + V-ing / V3",
    "Phân biệt nguyên nhân và người cảm nhận, tránh quy tắc máy móc người luôn dùng -ed. Man wearing là người đang mặc, people arrested là những người bị bắt. Have + vật + V3 là nhờ xử lý. Make + người + V nguyên mẫu khác make oneself understood.",
    "The instructions were confusing.",
    "Hướng dẫn gây bối rối.",
    "The users were confused.",
    "Người dùng cảm thấy bối rối.",
    "We had the code reviewed.",
    "Chúng tôi nhờ người rà soát mã.",
  ],
];
const groups = [
  [
    "Bổ sung · TOEIC Part 5",
    [],
    [
      [
        "We have ___ outstanding invoices.",
        ["never", "not", "no", "none"],
        2,
        "No đứng trực tiếp trước danh từ số nhiều.",
      ],
      [
        "The team did not ___ the request.",
        ["approve", "approved", "approving", "approves"],
        0,
        "Sau did not dùng nguyên mẫu.",
      ],
      [
        "We decided ___ the servers during business hours.",
        ["not restarting", "not to restart", "not restarted", "not restart"],
        1,
        "Decide + to V, phủ định đặt not phía trước.",
      ],
      [
        "The new tool is fast, accurate, and ___.",
        ["reliability", "reliably", "rely", "reliable"],
        3,
        "Cần tính từ song song với fast và accurate.",
      ],
      [
        "Visitors must comply ___ our safety rules.",
        ["with", "at", "on", "for"],
        0,
        "Comply with là tuân thủ.",
      ],
      [
        "The report was so ___ that we needed a meeting.",
        ["confuse", "confusing", "confused", "confusion"],
        1,
        "Báo cáo gây bối rối nên dùng confusing.",
      ],
      [
        "Please inform the customer ___ the new delivery date.",
        ["at", "by", "of", "into"],
        2,
        "Inform someone of something.",
      ],
      [
        "All managers are encouraged ___ in the review.",
        ["participate", "participated", "participating", "to participate"],
        3,
        "Be encouraged to + V nguyên mẫu.",
      ],
      [
        "Only the director may ___ the payment.",
        ["authorize", "authorized", "authorization", "authorizes"],
        0,
        "May đi với động từ nguyên mẫu.",
      ],
      [
        "The budget must cover both training ___ equipment.",
        ["or", "and", "but", "nor"],
        1,
        "Both A and B nối hai danh từ ngang hàng.",
      ],
    ],
  ],
  [
    "04 · Part 5",
    [],
    [
      [
        "Professor Miller requires that all papers be ___ in ink.",
        ["formatted", "copied", "written", "made"],
        2,
        "Written in ink là viết bằng mực. Require that + chủ ngữ + be + V3.",
      ],
      [
        "The baby was about to fall asleep because it was ___.",
        ["funny", "small", "bored", "excited"],
        2,
        "Bored diễn tả cảm giác buồn chán, phù hợp ngữ cảnh buồn ngủ.",
      ],
      [
        "The boss was ___ to fire his secretary.",
        ["determine", "determining", "determined", "determination"],
        2,
        "Be determined to = quyết tâm.",
      ],
      [
        "The movie was very ___.",
        ["move", "moving", "moved", "movement"],
        1,
        "Moving mô tả bộ phim gây xúc động.",
      ],
      [
        "He has his shoes ___ every day.",
        ["put on", "shined", "made", "bought"],
        1,
        "Đáp án tự nhiên nhất trong ngữ cảnh chăm sóc giày là nhờ đánh giày. Các lựa chọn khác có thể đúng ngữ pháp trong tình huống khác.",
      ],
      [
        "This noise is very ___.",
        ["annoys", "annoying", "annoyed", "annoy"],
        1,
        "Tiếng ồn gây khó chịu.",
      ],
      [
        "It is not very easy to make her ___ once she gets upset.",
        ["please", "pleasing", "pleased", "pleasure"],
        2,
        "Make + người + tính từ mô tả trạng thái hài lòng. Cách nói tự nhiên hơn là please her.",
      ],
      [
        "Two teenagers were among the fourteen people ___.",
        ["arrests", "arrest", "arresting", "arrested"],
        3,
        "Rút gọn who were arrested.",
      ],
      [
        "Extremely ___ from the hard work, he couldn't walk an inch.",
        ["busy", "excited", "happy", "exhausted"],
        3,
        "Exhausted = kiệt sức.",
      ],
      [
        "Who is that man ___ the red jacket?",
        ["wearing", "having", "doing", "inside of"],
        0,
        "Wearing rút gọn who is wearing.",
      ],
      [
        "She said that the report was a bit ___.",
        ["confused", "confuses", "confusing", "confuse"],
        2,
        "Confusing chỉ báo cáo khiến người đọc bối rối.",
      ],
      [
        "___ water is not safe for drinking.",
        ["Polluted", "Polluting", "Pollute", "Pollutes"],
        0,
        "Nước bị ô nhiễm, dùng phân từ quá khứ.",
      ],
      [
        "He could easily make himself ___ if he tried.",
        ["understand", "understanding", "understood", "be understood"],
        2,
        "Make oneself understood = làm cho người khác hiểu mình.",
      ],
      [
        "Don't leave your bags ___, as they may be removed without notice.",
        ["attended", "attending", "unattended", "unattending"],
        2,
        "Leave bags unattended = để hành lý không người trông.",
      ],
      [
        "Some customers were very ___ about the return policy.",
        ["confusing", "confused", "confuse", "confuses"],
        1,
        "Khách hàng cảm thấy bối rối.",
      ],
    ],
  ],
  [
    "04 · Part 6",
    [
      "Are you an amateur athlete looking for a (16)? Get ready for the premier competition of the year. Test your abilities at the Johannesburg Metropolitan Meet of Champions, (17) athletes from Randburg, Roodepoort, and Sandton will have a chance to represent their hometowns and compete for prizes in a variety of sports. The meet will take place in Roodepoort on 30 March. (18) To register, visit jmmchampions.co.za. (19) athletes are not eligible to participate in the competitions but may register as volunteers for the event.",
    ],
    [
      [
        "16 · Are you an amateur athlete looking for a ___?",
        ["trainer", "scholarship", "teammate", "challenge"],
        3,
        "Cuộc thi là thử thách năng lực.",
      ],
      [
        "17 · Test your abilities at the Johannesburg Metropolitan Meet of Champions, ___ athletes will have a chance to compete.",
        ["with", "yet", "where", "along"],
        2,
        "Where giới thiệu mệnh đề mô tả nơi diễn ra hoạt động.",
      ],
      [
        "18 · ___",
        [
          "Tickets are available at all locations.",
          "It is open to athletes 15 years or older.",
          "Winners will be announced then.",
          "Training is scheduled for the next day.",
        ],
        1,
        "Giới hạn độ tuổi phù hợp trước hướng dẫn đăng ký.",
      ],
      [
        "19 · ___ athletes are not eligible to participate.",
        ["Profession", "Professional", "Professions", "Professionally"],
        1,
        "Cần tính từ bổ nghĩa cho athletes. Giải dành cho người nghiệp dư.",
      ],
    ],
  ],
  [
    "04 · Part 7 · Travel",
    [
      "June 26 · Ms. Ngaire Umaga · 14 Raven Court, Hillsborough, Auckland 1041",
      "Account ID: 3565 · Trip No: Gr867 · Trip: Greece, April 7–17 · Group leader: Jeff Lorber",
      "Dear Ms. Umaga,",
      "We are pleased that you have chosen Explorer Voyage Travel Service to help you plan your upcoming trip to Greece. We have received your registration form and deposit. You will soon be receiving an invoice listing your payments and the balance due. Please make sure that we receive your final payment by December 30 to avoid any late fees. Also, if you decide to cancel your trip, you must notify us in writing at least 10 days before your departure date to receive a refund.",
      "Enclosed is a copy of “Are You Ready to Travel?” This brochure will provide you with information you may find useful in preparing for your trip, including tips about packing, shopping, and sightseeing. You may also check out our Web site for additional material. Just log in using your account ID.",
      "Sincerely, Richard Donaldson, Client Services",
    ],
    [
      [
        "20. Who most likely is Richard Donaldson?",
        [
          "A tour participant",
          "A group leader",
          "A travel agent",
          "An accountant",
        ],
        2,
        "Người viết thuộc bộ phận dịch vụ khách hàng của công ty du lịch.",
      ],
      [
        "21. What is indicated in the letter?",
        [
          "Ms. Umaga canceled her trip.",
          "Ms. Umaga has changed her trip itinerary.",
          "Ms. Umaga needs to correct her registration form.",
          "Ms. Umaga has paid part of the cost of her trip.",
        ],
        3,
        "Công ty đã nhận đặt cọc.",
      ],
      [
        "22. What was sent with the letter?",
        ["An invoice", "A brochure", "A coupon", "A registration form"],
        1,
        "Enclosed chỉ tài liệu gửi kèm. Hóa đơn sẽ đến sau.",
      ],
    ],
  ],
  [
    "04 · Part 7 · Shipment",
    [
      "June 30 · Shipment arrival · Hi Warren,",
      "We will be receiving a shipment of bricks in the morning. [1] When the truck arrives, please take inventory as the shipment is being unloaded and verify that the quantities on the receipt are accurate. [2] In addition, please make sure that the bricks are stacked no more than three bricks high. [3] They are fragile, and I am concerned that they might crack from the pressure if they are stacked in tall piles.",
      "[4] Please also confirm the successful arrival of materials and report any problems to me by e-mail. Thank you.",
      "Delia Kwon · Manager, Reva Development",
    ],
    [
      [
        "23. What is the purpose of the email?",
        [
          "To provide instructions to an employee",
          "To address a mistake with a shipment",
          "To place an order for bricks",
          "To record the inventory for a shipment",
        ],
        0,
        "Quản lý hướng dẫn nhân viên cách nhận hàng.",
      ],
      [
        "24. Why is Ms. Kwon concerned about the shipment?",
        [
          "It may arrive late.",
          "It contains breakable material.",
          "It was very expensive.",
          "It is for an important client.",
        ],
        1,
        "Fragile = dễ vỡ. Xếp cao có thể làm nứt gạch.",
      ],
      [
        "25. Where does this sentence fit best? “The manufacturer has informed me that the truck will be arriving at 7:30 A.M.”",
        ["[1]", "[2]", "[3]", "[4]"],
        0,
        "Giờ xe đến phù hợp sau câu thông báo giao hàng và trước When the truck arrives.",
      ],
    ],
  ],
];
const speech = [
  [
    "Our team intends to merge two reporting tools into one.",
    "Nhóm chúng tôi dự định hợp nhất hai công cụ báo cáo.",
  ],
  [
    "We encouraged each department to participate in a short workshop.",
    "Chúng tôi khuyến khích từng phòng ban tham gia một hội thảo ngắn.",
  ],
  [
    "Several users expressed concern about losing access to older reports.",
    "Một số người dùng bày tỏ lo ngại về việc mất quyền truy cập báo cáo cũ.",
  ],
  [
    "We promised not to remove any files without approval.",
    "Chúng tôi hứa không xóa tệp nào khi chưa được phê duyệt.",
  ],
  [
    "Then we evaluated the risks, tested the new tool, and informed the users of our plan.",
    "Sau đó chúng tôi đánh giá rủi ro, kiểm thử công cụ mới và thông báo kế hoạch cho người dùng.",
  ],
  [
    "Only managers can authorize changes to access rights.",
    "Chỉ quản lý mới có quyền phê duyệt thay đổi quyền truy cập.",
  ],
  [
    "This rule helps us comply with company policy.",
    "Quy tắc này giúp chúng tôi tuân thủ chính sách công ty.",
  ],
  [
    "The first trial exceeded our expectations because everyone could find their reports in seconds.",
    "Đợt thử nghiệm đầu vượt kỳ vọng vì ai cũng có thể tìm báo cáo của mình trong vài giây.",
  ],
];
const discussion = [
  "Which two tools would you like to merge and why?",
  "How do you encourage quieter colleagues to participate?",
  "How would you express concern about a risky change?",
  "How do you evaluate a new tool?",
  "Who can authorize a refund in your company?",
  "What should you never share with a client?",
  "What rules does your team need to comply with?",
  "Can you describe your job using three parallel verbs?",
];
const translations = words.map((w) => [w[7][1], w[7][0]]);
const notes = [
  [
    "Cách dùng dễ nhầm",
    [
      [
        "confidence",
        "sự tự tin",
        [
          "Practice gave me the [confidence] to lead a meeting in English.",
          "Việc luyện tập giúp tôi đủ tự tin để chủ trì cuộc họp bằng tiếng Anh.",
        ],
      ],
      [
        "ability",
        "năng lực",
        [
          "We value her [ability] to explain complex ideas clearly.",
          "Chúng tôi đánh giá cao khả năng giải thích rõ ràng các ý tưởng phức tạp của cô ấy.",
        ],
      ],
      [
        "respond to / reply to",
        "trả lời ai hoặc điều gì, cần giới từ to",
        [
          "We usually [respond to] customer requests within an hour.",
          "Chúng tôi thường phản hồi yêu cầu của khách hàng trong vòng một giờ.",
        ],
        [
          "Please [reply to] my email by Friday.",
          "Vui lòng trả lời email của tôi chậm nhất vào thứ Sáu.",
        ],
      ],
      [
        "answer",
        "trả lời, theo sau trực tiếp bằng tân ngữ",
        [
          "Could you [answer] the client’s question about pricing?",
          "Bạn có thể trả lời câu hỏi của khách hàng về giá không?",
        ],
      ],
      [
        "attend",
        "tham dự một sự kiện, không dùng in",
        [
          "Will you [attend] the training session tomorrow?",
          "Bạn có tham dự buổi đào tạo ngày mai không?",
        ],
      ],
      [
        "participate in",
        "tham gia một hoạt động",
        [
          "All employees can [participate in] the design contest.",
          "Tất cả nhân viên đều có thể tham gia cuộc thi thiết kế.",
        ],
      ],
      [
        "involve",
        "bao gồm, liên quan đến, theo sau là tân ngữ",
        [
          "Will the new role [involve] working on weekends?",
          "Vị trí mới có yêu cầu làm việc vào cuối tuần không?",
        ],
      ],
      [
        "be relevant to",
        "có liên quan đến",
        [
          "This report may [be relevant to] your research.",
          "Báo cáo này có thể liên quan đến nghiên cứu của bạn.",
        ],
      ],
      [
        "seek",
        "tìm kiếm, theo sau là danh từ",
        [
          "We should [seek] advice from an experienced engineer.",
          "Chúng ta nên xin lời khuyên từ một kỹ sư giàu kinh nghiệm.",
        ],
      ],
      [
        "seek to + verb",
        "cố gắng làm gì",
        [
          "We [seek to reduce] the time customers spend waiting.",
          "Chúng tôi cố gắng rút ngắn thời gian chờ của khách hàng.",
        ],
      ],
      [
        "permit (n)",
        "giấy phép",
        [
          "You need a [permit] to park in this area.",
          "Bạn cần giấy phép để đỗ xe ở khu vực này.",
        ],
      ],
      [
        "permit (v)",
        "cho phép",
        [
          "We do not [permit] visitors to enter the lab alone.",
          "Chúng tôi không cho phép khách vào phòng thí nghiệm một mình.",
        ],
      ],
      [
        "proposed",
        "được đề xuất, chưa chắc đã được duyệt",
        [
          "The board has not yet approved the [proposed] budget.",
          "Hội đồng vẫn chưa phê duyệt ngân sách được đề xuất.",
        ],
      ],
    ],
  ],
  [
    "Kết quả và thông báo",
    [
      [
        "increase / decrease",
        "tăng / giảm",
        [
          "Demand tends to [increase] before the holidays.",
          "Nhu cầu thường tăng trước kỳ nghỉ lễ.",
        ],
        [
          "Better tools can [decrease] the time we spend on paperwork.",
          "Công cụ tốt hơn có thể giảm thời gian làm giấy tờ.",
        ],
      ],
      [
        "significantly / substantially / considerably / greatly",
        "đáng kể, thường đi với increase hoặc decrease",
        [
          "The new design [significantly] reduced loading times.",
          "Thiết kế mới giúp giảm đáng kể thời gian tải trang.",
        ],
        [
          "Shipping costs rose [substantially] in May.",
          "Chi phí vận chuyển tăng đáng kể trong tháng 5.",
        ],
        [
          "The revised process is [considerably] faster.",
          "Quy trình sửa đổi nhanh hơn đáng kể.",
        ],
        [
          "Your feedback has [greatly] improved our training materials.",
          "Ý kiến của bạn đã giúp cải thiện đáng kể tài liệu đào tạo của chúng tôi.",
        ],
      ],
      [
        "dramatically",
        "mạnh, rõ rệt",
        [
          "Online orders rose [dramatically] after the campaign.",
          "Đơn hàng trực tuyến tăng mạnh sau chiến dịch.",
        ],
      ],
      [
        "overall (adj)",
        "tổng thể",
        [
          "The [overall] cost includes installation and training.",
          "Tổng chi phí bao gồm cả việc lắp đặt và đào tạo.",
        ],
      ],
      [
        "overalls (n)",
        "quần áo bảo hộ",
        [
          "The mechanic put on a pair of [overalls] before starting work.",
          "Thợ máy mặc bộ đồ bảo hộ trước khi bắt đầu làm việc.",
        ],
      ],
      [
        "profit (n/v)",
        "lợi nhuận, thu lợi",
        [
          "The store made a [profit] in its first month.",
          "Cửa hàng có lãi ngay trong tháng đầu tiên.",
        ],
        [
          "Small businesses can [profit] from selling online.",
          "Các doanh nghiệp nhỏ có thể thu lợi từ việc bán hàng trực tuyến.",
        ],
      ],
      [
        "inform someone / notify someone",
        "báo cho ai",
        [
          "Please [inform the client] of the new deadline.",
          "Vui lòng báo cho khách hàng về thời hạn mới.",
        ],
        [
          "We will [notify you] when your order ships.",
          "Chúng tôi sẽ thông báo cho bạn khi đơn hàng được gửi đi.",
        ],
      ],
      [
        "announce something to someone",
        "công bố điều gì với ai",
        [
          "The director will [announce the results to the team] tomorrow.",
          "Giám đốc sẽ công bố kết quả cho cả nhóm vào ngày mai.",
        ],
      ],
    ],
  ],
  [
    "Công việc và quy định",
    [
      [
        "vendor",
        "nhà cung cấp",
        [
          "Our software [vendor] offers support in Vietnamese.",
          "Nhà cung cấp phần mềm của chúng tôi có dịch vụ hỗ trợ bằng tiếng Việt.",
        ],
      ],
      [
        "sanitation",
        "vệ sinh",
        [
          "All kitchen staff receive training in food [sanitation].",
          "Tất cả nhân viên bếp đều được đào tạo về vệ sinh thực phẩm.",
        ],
      ],
      [
        "in compliance with",
        "tuân thủ, danh từ compliance nằm giữa hai giới từ",
        [
          "The building is [in compliance with] local safety regulations.",
          "Tòa nhà đáp ứng các quy định an toàn của địa phương.",
        ],
      ],
      [
        "ink",
        "mực",
        [
          "Please sign the form in blue [ink].",
          "Vui lòng ký vào biểu mẫu bằng mực xanh.",
        ],
      ],
      [
        "exhausted",
        "kiệt sức",
        [
          "We were [exhausted] after the overnight shift.",
          "Chúng tôi kiệt sức sau ca làm việc xuyên đêm.",
        ],
      ],
    ],
  ],
  [
    "Thi đấu và đăng ký",
    [
      [
        "athlete",
        "vận động viên",
        [
          "Each [athlete] must register before the event.",
          "Mỗi vận động viên phải đăng ký trước sự kiện.",
        ],
      ],
      [
        "represent",
        "đại diện",
        [
          "Two engineers will [represent] our company at the conference.",
          "Hai kỹ sư sẽ đại diện cho công ty chúng tôi tại hội nghị.",
        ],
      ],
      [
        "scholarship",
        "học bổng",
        [
          "She won a [scholarship] to study computer science.",
          "Cô ấy giành được học bổng để học ngành khoa học máy tính.",
        ],
      ],
      [
        "compete for a prize",
        "tranh giải",
        [
          "Five teams will [compete for a prize] of $1,000.",
          "Năm đội sẽ tranh giải thưởng trị giá 1.000 đô la.",
        ],
      ],
      [
        "compete with a rival / compete against a rival",
        "cạnh tranh với đối thủ",
        [
          "How can we [compete with a rival] that offers lower prices?",
          "Làm sao chúng ta có thể cạnh tranh với một đối thủ có giá thấp hơn?",
        ],
        [
          "Our team will [compete against a rival] from Singapore.",
          "Đội chúng tôi sẽ thi đấu với một đối thủ đến từ Singapore.",
        ],
      ],
      [
        "take place / happen",
        "diễn ra",
        [
          "The awards ceremony will [take place] in June.",
          "Lễ trao giải sẽ diễn ra vào tháng 6.",
        ],
        [
          "What will [happen] if the event is canceled?",
          "Điều gì sẽ xảy ra nếu sự kiện bị hủy?",
        ],
      ],
      [
        "visit",
        "đến thăm",
        [
          "The students will [visit] our research center next week.",
          "Các sinh viên sẽ đến thăm trung tâm nghiên cứu của chúng tôi vào tuần tới.",
        ],
      ],
      [
        "eligible for + noun",
        "đủ điều kiện nhận hoặc tham gia",
        [
          "Are interns [eligible for a travel allowance]?",
          "Thực tập sinh có đủ điều kiện nhận trợ cấp đi lại không?",
        ],
      ],
      [
        "eligible to + verb",
        "đủ điều kiện làm gì",
        [
          "All staff members are [eligible to vote] in the election.",
          "Tất cả nhân viên đều đủ điều kiện bỏ phiếu trong cuộc bầu cử.",
        ],
      ],
    ],
  ],
  [
    "Du lịch và thanh toán",
    [
      [
        "provide someone with something / provide something to someone",
        "cung cấp cho ai thứ gì",
        [
          "We [provide guests with a map] of the city.",
          "Chúng tôi cung cấp cho khách một bản đồ thành phố.",
        ],
        [
          "We [provide technical support to customers] in three languages.",
          "Chúng tôi hỗ trợ kỹ thuật cho khách hàng bằng ba ngôn ngữ.",
        ],
      ],
      [
        "deposit",
        "tiền đặt cọc",
        [
          "We paid a [deposit] to reserve the conference room.",
          "Chúng tôi đã đặt cọc để giữ phòng hội nghị.",
        ],
      ],
      [
        "invoice",
        "hóa đơn",
        [
          "Could you send the [invoice] to our accounting department?",
          "Bạn có thể gửi hóa đơn cho phòng kế toán của chúng tôi không?",
        ],
      ],
      [
        "balance due",
        "số tiền còn phải trả",
        [
          "The [balance due] is shown at the bottom of the invoice.",
          "Số tiền còn phải trả được ghi ở cuối hóa đơn.",
        ],
      ],
      [
        "by",
        "chậm nhất vào một thời hạn",
        [
          "Please confirm your booking [by] noon on Friday.",
          "Vui lòng xác nhận đặt chỗ chậm nhất vào trưa thứ Sáu.",
        ],
      ],
      [
        "at least",
        "ít nhất",
        [
          "We need [at least] ten people to run the workshop.",
          "Chúng tôi cần ít nhất mười người để tổ chức hội thảo.",
        ],
      ],
      [
        "enclosed",
        "kèm theo",
        [
          "Please return the [enclosed] form with your signature.",
          "Vui lòng ký và gửi lại biểu mẫu kèm theo.",
        ],
      ],
      [
        "itinerary",
        "lịch trình",
        [
          "I added a factory tour to our [itinerary].",
          "Tôi đã thêm một chuyến tham quan nhà máy vào lịch trình.",
        ],
      ],
      [
        "brochure",
        "tập tài liệu mỏng",
        [
          "The [brochure] lists the available tours and their prices.",
          "Tập tài liệu liệt kê các chuyến tham quan hiện có và giá từng chuyến.",
        ],
      ],
    ],
  ],
  [
    "Giao hàng và thời gian",
    [
      [
        "brick",
        "gạch",
        [
          "One [brick] cracked when we unloaded the truck.",
          "Một viên gạch bị nứt khi chúng tôi dỡ hàng từ xe tải.",
        ],
      ],
      [
        "fragile",
        "dễ vỡ",
        [
          "Please handle these [fragile] items with care.",
          "Vui lòng nhẹ tay với những món đồ dễ vỡ này.",
        ],
      ],
      [
        "next year",
        "năm tới",
        [
          "We plan to open a second office [next year].",
          "Chúng tôi dự định mở văn phòng thứ hai vào năm tới.",
        ],
      ],
      [
        "the following year",
        "năm tiếp theo trong lời kể",
        [
          "We opened our first store in 2022 and added a second one [the following year].",
          "Chúng tôi mở cửa hàng đầu tiên vào năm 2022 và mở thêm cửa hàng thứ hai vào năm sau đó.",
        ],
      ],
      [
        "the coming year",
        "năm sắp tới",
        [
          "What are your main goals for [the coming year]?",
          "Những mục tiêu chính của bạn cho năm sắp tới là gì?",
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
  id: "04",
  title: "Unit 04 · Negation and Parallel Structure",
  topic: "Merging reporting tools",
  intro:
    "Theo trang 33. Phần so sánh, ứng dụng công việc và phân tích Part 5 được bổ sung.",
  words,
  artCaptions,
  notes,
  groups,
  translations,
  speech,
  discussion,
  grammar: grammarPairs,
};
