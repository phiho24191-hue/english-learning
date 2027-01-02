const words = [
  [
    "Decline",
    "/dɪˈklaɪn/",
    "v., n.",
    "Từ chối; suy giảm",
    [
      "decline (n): sự suy giảm",
      "refuse/reject: từ chối",
      "decrease/fall: giảm",
    ],
    [
      "decline an invitation — từ chối lời mời",
      "decline to do — từ chối làm gì",
      "decline to comment on — từ chối bình luận về",
      "a decline in sales — sự suy giảm doanh số",
    ],
    [
      [
        "Mr. Woo declined to comment on rumors that he is planning to retire.",
        "Ông Woo từ chối bình luận về tin đồn rằng ông đang có kế hoạch nghỉ hưu.",
      ],
      [
        "Retail sales in apparel declined in August after a significant increase in July.",
        "Doanh số bán lẻ hàng may mặc giảm trong tháng 8 sau khi tăng đáng kể trong tháng 7.",
      ],
    ],
    [
      "The client declined our proposal due to budget constraints.",
      "Khách hàng từ chối đề xuất của chúng tôi do hạn chế về ngân sách.",
    ],
  ],
  [
    "Collaborate",
    "/kəˈlæbəreɪt/",
    "v.",
    "Hợp tác; cộng tác",
    [
      "collaboration (n): sự hợp tác",
      "collaborative (adj): mang tính hợp tác",
      "collaboratively (adv): một cách hợp tác",
    ],
    [
      "collaborate on + project/task — hợp tác trong dự án/công việc",
      "collaborate with + person/team — hợp tác với ai",
      "collaborative effort — nỗ lực hợp tác",
      "work collaboratively — làm việc theo tinh thần hợp tác",
    ],
    [
      [
        "Rebecca and I collaborated on the soundtrack for the movie A Year in Denmark.",
        "Rebecca và tôi hợp tác thực hiện phần nhạc phim cho bộ phim A Year in Denmark.",
      ],
    ],
    [
      "Our Vietnam team collaborates with the Hong Kong team on the OCR project.",
      "Đội Việt Nam hợp tác với đội Hong Kong trong dự án OCR.",
    ],
  ],
  [
    "Enlarge",
    "/ɪnˈlɑːrdʒ/",
    "v.",
    "Mở rộng; phóng to",
    ["enlargement (n): sự mở rộng", "enlarged (adj): được mở rộng"],
    [
      "enlarge an image — phóng to ảnh",
      "enlarge a facility — mở rộng cơ sở",
      "by + V-ing — bằng cách làm gì",
    ],
    [
      [
        "By enlarging our facility, we could attract new customers.",
        "Bằng cách mở rộng cơ sở, chúng tôi có thể thu hút khách hàng mới.",
      ],
    ],
    [
      "Users can enlarge the image to review the document more clearly.",
      "Người dùng có thể phóng to ảnh để kiểm tra tài liệu rõ hơn.",
    ],
  ],
  [
    "Undergo",
    "/ˌʌndərˈɡoʊ/",
    "v.",
    "Trải qua một quá trình",
    ["undergo – underwent – undergone", "undergoing (V-ing)"],
    [
      "undergo maintenance — được bảo trì",
      "undergo renovation/repairs — được cải tạo/sửa chữa",
      "undergo an inspection — trải qua cuộc kiểm tra",
      "undergo surgery/testing — trải qua phẫu thuật/kiểm thử",
    ],
    [
      [
        "All restaurants should undergo a health inspection once each year.",
        "Tất cả nhà hàng nên trải qua kiểm tra vệ sinh mỗi năm một lần.",
      ],
    ],
    [
      "The system is currently undergoing maintenance.",
      "Hệ thống hiện đang được bảo trì.",
    ],
  ],
  [
    "Modify",
    "/ˈmɑːdɪfaɪ/",
    "v.",
    "Sửa đổi; điều chỉnh",
    [
      "modification (n): sự sửa đổi",
      "modified (adj): đã được sửa đổi",
      "modifiable (adj): có thể sửa đổi",
      "alter (v): thay đổi",
    ],
    [
      "modify a configuration — sửa cấu hình",
      "modify a procedure — sửa thủ tục",
      "modify the source code — sửa mã nguồn",
      "make modifications to — thực hiện thay đổi đối với",
    ],
    [
      [
        "Please be advised that the travel compensation procedure has been modified.",
        "Xin lưu ý rằng thủ tục bồi hoàn chi phí công tác đã được sửa đổi.",
      ],
    ],
    [
      "We need to modify the existing validation logic.",
      "Chúng ta cần sửa đổi logic kiểm tra dữ liệu hiện tại.",
    ],
  ],
  [
    "Acknowledge",
    "/əkˈnɑːlɪdʒ/",
    "v.",
    "Công nhận; ghi nhận; xác nhận",
    [
      "acknowledgment / acknowledgement (n): sự xác nhận",
      "acknowledged (adj): được công nhận",
    ],
    [
      "acknowledge receipt of — xác nhận đã nhận",
      "acknowledge contributions/efforts — ghi nhận đóng góp/nỗ lực",
      "acknowledge a mistake — thừa nhận sai lầm",
    ],
    [
      [
        "Participants will be awarded a certificate acknowledging their achievement.",
        "Người tham gia sẽ được trao giấy chứng nhận ghi nhận thành tích.",
      ],
      [
        "I am writing to acknowledge receipt of the books I ordered from you.",
        "Tôi viết thư xác nhận đã nhận được những cuốn sách đặt từ bạn.",
      ],
    ],
    [
      "We would like to acknowledge receipt of your feedback.",
      "Chúng tôi xin xác nhận đã nhận được phản hồi của quý vị.",
    ],
  ],
  [
    "Clarify",
    "/ˈklærəfaɪ/",
    "v.",
    "Làm rõ; giải thích rõ",
    ["clarification (n): sự làm rõ"],
    [
      "clarify a requirement — làm rõ yêu cầu",
      "clarify a misunderstanding — làm rõ hiểu lầm",
      "provide clarification — cung cấp giải thích",
      "seek clarification — yêu cầu làm rõ",
    ],
    [
      [
        "I need you to clarify a few points in the contract before I meet with the client.",
        "Tôi cần bạn làm rõ vài điểm trong hợp đồng trước khi tôi gặp khách hàng.",
      ],
    ],
    [
      "Could you clarify the expected behavior of this feature?",
      "Bạn có thể làm rõ hành vi mong đợi của tính năng này không?",
    ],
  ],
  [
    "Boost",
    "/buːst/",
    "v., n.",
    "Tăng; thúc đẩy; cải thiện",
    ["boost (n): sự thúc đẩy"],
    [
      "boost sales — tăng doanh số",
      "boost the economy — thúc đẩy kinh tế",
      "boost productivity — tăng năng suất",
      "boost performance — cải thiện hiệu suất",
      "boost confidence — tăng tự tin",
    ],
    [
      [
        "The company hopes that local production will boost its phone sales.",
        "Công ty hy vọng sản xuất tại địa phương sẽ tăng doanh số điện thoại.",
      ],
    ],
    [
      "AI automation can significantly boost employee productivity.",
      "Tự động hóa AI có thể tăng đáng kể năng suất nhân viên.",
    ],
  ],
  [
    "Vary",
    "/ˈveri/",
    "v.",
    "Thay đổi; khác nhau",
    [
      "variation (n): sự thay đổi",
      "variety (n): sự đa dạng",
      "various (adj): nhiều loại",
      "variable (adj/n): hay thay đổi; biến số",
    ],
    [
      "vary depending on — thay đổi tùy theo",
      "vary from A to B — thay đổi từ A đến B",
      "vary among — khác nhau giữa nhiều đối tượng",
      "vary slightly — khác nhau một chút",
    ],
    [
      [
        "Note that prices vary slightly among online stores.",
        "Lưu ý giá cả có sự khác biệt nhẹ giữa các cửa hàng trực tuyến.",
      ],
    ],
    [
      "Processing time may vary depending on the document size.",
      "Thời gian xử lý có thể thay đổi tùy kích thước tài liệu.",
    ],
  ],
  [
    "Engage",
    "/ɪnˈɡeɪdʒ/",
    "v.",
    "Tham gia; thu hút; tương tác",
    [
      "engagement (n): sự tham gia",
      "engaging (adj): hấp dẫn",
      "engaged (adj): đang tham gia; đã đính hôn",
    ],
    [
      "engage in something — tham gia việc gì",
      "engage with someone — tương tác với ai",
      "engage customers — thu hút khách hàng",
      "be engaged to — đính hôn với",
    ],
    [
      [
        "On Tuesday, the city council engaged in a heated debate.",
        "Vào thứ Ba, hội đồng thành phố tham gia một cuộc tranh luận sôi nổi.",
      ],
    ],
    [
      "Developers should actively engage in technical discussions.",
      "Lập trình viên nên tích cực tham gia thảo luận kỹ thuật.",
    ],
  ],
  [
    "Preserve",
    "/prɪˈzɜːrv/",
    "v.",
    "Bảo tồn; gìn giữ; bảo quản",
    [
      "preservation (n): sự bảo tồn",
      "preservative (n): chất bảo quản",
      "preserved (adj): được bảo quản",
    ],
    [
      "preserve the environment — bảo tồn môi trường",
      "preserve historical records — lưu giữ hồ sơ",
      "preserve data integrity — giữ tính toàn vẹn dữ liệu",
    ],
    [
      [
        "The Winston Green strives to preserve the natural environment.",
        "Winston Green nỗ lực gìn giữ môi trường tự nhiên.",
      ],
    ],
    [
      "We must preserve data integrity during the database migration.",
      "Chúng ta phải duy trì tính toàn vẹn dữ liệu khi di chuyển cơ sở dữ liệu.",
    ],
  ],
  [
    "React",
    "/riˈækt/",
    "v.",
    "Phản ứng",
    ["reaction (n): sự phản ứng", "reactive (adj): có tính phản ứng"],
    [
      "react to — phản ứng với",
      "react quickly/calmly/favorably — phản ứng nhanh/bình tĩnh/tích cực",
      "allergic reaction — phản ứng dị ứng",
    ],
    [
      [
        "The patch contains chemicals that react to certain types of bacteria.",
        "Miếng dán chứa hóa chất phản ứng với một số loại vi khuẩn.",
      ],
    ],
    [
      "Our support team reacted quickly to the production incident.",
      "Đội hỗ trợ phản ứng nhanh với sự cố production.",
    ],
  ],
  [
    "Convert",
    "/kənˈvɜːrt/",
    "v.",
    "Chuyển đổi",
    ["conversion (n): sự chuyển đổi", "convertible (adj): có thể chuyển đổi"],
    ["convert A into B — chuyển A thành B", "convert A to B — chuyển A sang B"],
    [
      [
        "The building was converted to a hotel in 1901.",
        "Tòa nhà được chuyển thành khách sạn năm 1901.",
      ],
    ],
    [
      "Our OCR system converts scanned documents into structured JSON data.",
      "Hệ thống OCR chuyển tài liệu quét thành dữ liệu JSON có cấu trúc.",
    ],
  ],
  [
    "Obtain",
    "/əbˈteɪn/",
    "v.",
    "Có được; đạt được; thu được",
    [
      "obtainment (n): sự đạt được (ít dùng)",
      "obtainable (adj): có thể đạt được",
    ],
    [
      "obtain permission — có được sự cho phép",
      "obtain approval — được phê duyệt",
      "obtain information — thu thập thông tin",
      "obtain access — có quyền truy cập",
    ],
    [
      [
        "The customer must obtain an authorization code for the return.",
        "Khách hàng phải có mã ủy quyền để hoàn trả hàng.",
      ],
    ],
    [
      "I need to obtain permission to access the underlying infrastructure.",
      "Tôi cần được cấp quyền truy cập cơ sở hạ tầng bên dưới.",
    ],
  ],
  [
    "Obstruct",
    "/əbˈstrʌkt/",
    "v.",
    "Cản trở; ngăn chặn",
    [
      "obstruction (n): sự tắc nghẽn",
      "obstructive (adj): gây cản trở",
      "block/hinder: chặn/cản trở",
    ],
    [
      "obstruct the view — cản tầm nhìn",
      "obstruct the entrance — chặn lối vào",
      "obstruct progress — cản tiến độ",
    ],
    [
      [
        "The use of umbrellas is prohibited in the stadium because they obstruct the view.",
        "Việc sử dụng ô bị cấm trong sân vận động vì cản trở tầm nhìn.",
      ],
    ],
    [
      "Unnecessary approval processes can obstruct project progress.",
      "Quy trình phê duyệt không cần thiết có thể cản trở tiến độ dự án.",
    ],
  ],
  [
    "Expect",
    "/ɪkˈspekt/",
    "v.",
    "Mong đợi; dự kiến; kỳ vọng",
    [
      "expectation (n): sự kỳ vọng",
      "expected (adj): dự kiến",
      "unexpected (adj): ngoài dự kiến",
      "anticipate (v): dự liệu",
    ],
    [
      "expect to + V — mong đợi làm gì",
      "expect someone to + V — mong ai làm gì",
      "be expected to + V — dự kiến sẽ",
      "meet/exceed expectations — đáp ứng/vượt kỳ vọng",
      "than expected — so với dự kiến",
    ],
    [
      [
        "The new science museum is expected to attract many tourists to the city.",
        "Bảo tàng khoa học mới dự kiến sẽ thu hút nhiều du khách đến thành phố.",
      ],
    ],
    [
      "The new feature is expected to be released next week.",
      "Tính năng mới dự kiến được phát hành vào tuần tới.",
    ],
  ],
  [
    "Dwindle",
    "/ˈdwɪndəl/",
    "v.",
    "Giảm dần; ngày càng ít đi",
    ["decrease/diminish/decline: suy giảm"],
    [
      "dwindling resources — nguồn lực ngày càng cạn",
      "dwindling interest — sự quan tâm giảm dần",
      "dwindling numbers — số lượng giảm dần",
    ],
    [
      [
        "Interest in the festival has decreased and attendance has dwindled.",
        "Sự quan tâm đến lễ hội và số người tham dự đã giảm dần.",
      ],
    ],
    [
      "The number of active users has dwindled over the past few months.",
      "Số người dùng hoạt động đã giảm dần trong vài tháng qua.",
    ],
  ],
  [
    "Solicit",
    "/səˈlɪsɪt/",
    "v.",
    "Chủ động xin; yêu cầu; kêu gọi",
    ["solicitation (n): sự yêu cầu/kêu gọi"],
    [
      "solicit feedback — chủ động xin phản hồi",
      "solicit donations — kêu gọi quyên góp",
      "solicit nominations — kêu gọi đề cử",
      "solicit advice — xin lời khuyên",
    ],
    [
      [
        "Tappan Foundation is soliciting nominations for this year's best novelist.",
        "Quỹ Tappan đang kêu gọi đề cử tiểu thuyết gia xuất sắc nhất năm nay.",
      ],
    ],
    [
      "We are soliciting feedback from users after the UAT phase.",
      "Chúng tôi đang thu thập phản hồi người dùng sau UAT.",
    ],
  ],
  [
    "Allocate",
    "/ˈæləkeɪt/",
    "v.",
    "Phân bổ; cấp phát",
    ["allocation (n): sự phân bổ", "allocated (adj): được phân bổ"],
    [
      "allocate A to B — phân bổ A cho B",
      "allocate A for B — dành A cho B",
      "allocate resources/a budget — phân bổ nguồn lực/ngân sách",
      "allocate memory — cấp phát bộ nhớ",
    ],
    [
      [
        "Upper management has allocated $20 million for the factory expansion.",
        "Ban quản lý cấp cao đã phân bổ 20 triệu đô la để mở rộng nhà máy.",
      ],
    ],
    [
      "We need to allocate more resources to the AI development team.",
      "Chúng ta cần phân bổ thêm nguồn lực cho đội phát triển AI.",
    ],
  ],
  [
    "Foster",
    "/ˈfɑːstər/",
    "v.",
    "Thúc đẩy; nuôi dưỡng",
    ["promote/encourage/nurture: thúc đẩy/khuyến khích/nuôi dưỡng"],
    [
      "foster innovation — thúc đẩy đổi mới",
      "foster collaboration — thúc đẩy hợp tác",
      "foster creativity — nuôi dưỡng sáng tạo",
      "foster a positive working environment — xây dựng môi trường làm việc tích cực",
    ],
    [
      [
        "The museums now remain open for an extra hour to foster more tourism.",
        "Các bảo tàng hiện mở cửa thêm một giờ để thúc đẩy du lịch.",
      ],
    ],
    [
      "Effective leadership helps foster collaboration among team members.",
      "Khả năng lãnh đạo hiệu quả thúc đẩy hợp tác giữa các thành viên.",
    ],
  ],
];
const artCaptions = [
  "Từ chối một đề xuất hoặc lời mời.",
  "Hai đồng nghiệp cùng thực hiện một công việc.",
  "Dùng kính lúp để phóng to tài liệu.",
  "Kỹ thuật viên đang bảo trì máy chủ.",
  "Sửa đổi mã nguồn hoặc tài liệu.",
  "Xác nhận đã nhận thông tin.",
  "Trao đổi để làm rõ một vấn đề.",
  "Doanh số hoặc hiệu suất tăng lên.",
  "Các sản phẩm có mức giá khác nhau.",
  "Tham gia tích cực vào cuộc thảo luận.",
  "Gìn giữ môi trường tự nhiên.",
  "Phản ứng với cảnh báo hệ thống.",
  "Chuyển đổi tài liệu giấy thành dữ liệu số.",
  "Có được quyền truy cập.",
  "Chiếc ô cản trở tầm nhìn.",
  "Mong đợi một đợt phát hành sản phẩm.",
  "Số lượng giảm dần.",
  "Xin phản hồi từ khách hàng.",
  "Phân bổ nguồn lực giữa các nhóm.",
  "Thúc đẩy sự hợp tác trong nhóm.",
];
const grammars = [
  [
    "Present Simple · Hiện tại đơn",
    "S + V(s/es)",
    "Thói quen, sự thật hoặc trạng thái ổn định.",
    [
      "Prices vary among online stores.",
      "Giá cả khác nhau giữa các cửa hàng trực tuyến.",
    ],
    [
      "Our team collaborates with other departments.",
      "Đội chúng tôi hợp tác với các phòng ban khác.",
    ],
  ],
  [
    "Present Continuous · Hiện tại tiếp diễn",
    "S + am/is/are + V-ing",
    "Hành động đang diễn ra hoặc hoạt động tạm thời.",
    ["The system is undergoing maintenance.", "Hệ thống đang được bảo trì."],
    [
      "We are soliciting customer feedback.",
      "Chúng tôi đang thu thập phản hồi khách hàng.",
    ],
  ],
  [
    "Past Simple · Quá khứ đơn",
    "S + V2/ed",
    "Hành động đã xảy ra và kết thúc trong quá khứ.",
    [
      "Retail sales declined last month.",
      "Doanh số bán lẻ đã giảm tháng trước.",
    ],
    [
      "The client rejected our proposal yesterday.",
      "Khách hàng từ chối đề xuất hôm qua.",
    ],
  ],
  [
    "Present Perfect · Hiện tại hoàn thành",
    "S + have/has + V3",
    "Hành động trong quá khứ có liên hệ với hiện tại.",
    [
      "Management has allocated additional resources.",
      "Ban quản lý đã phân bổ thêm nguồn lực.",
    ],
    [
      "Attendance has dwindled over the past few months.",
      "Lượng người tham dự đã giảm dần trong vài tháng qua.",
    ],
  ],
  [
    "Future Simple · Tương lai đơn",
    "S + will + V",
    "Dự đoán, quyết định hoặc hành động trong tương lai.",
    [
      "AI automation will boost productivity.",
      "Tự động hóa AI sẽ tăng năng suất.",
    ],
    [
      "We will modify the configuration tomorrow.",
      "Chúng tôi sẽ sửa cấu hình ngày mai.",
    ],
  ],
];
const passives = [
  ["Hiện tại đơn", "am/is/are + V3", "The procedure is modified as needed."],
  [
    "Hiện tại tiếp diễn",
    "am/is/are being + V3",
    "The procedure is being modified.",
  ],
  ["Quá khứ đơn", "was/were + V3", "The procedure was modified yesterday."],
  [
    "Hiện tại hoàn thành",
    "have/has been + V3",
    "The procedure has been modified.",
  ],
  ["Tương lai đơn", "will be + V3", "The procedure will be modified."],
  [
    "Động từ khuyết thiếu",
    "modal + be + V3",
    "The procedure must be modified.",
  ],
];
const contrasts = [
  [
    "Decline / Decrease / Dwindle",
    "Decline: suy giảm nói chung, cũng có nghĩa từ chối. Decrease: giảm về lượng/mức độ, có thể nhanh hoặc chậm. Dwindle: nhấn mạnh giảm dần.",
    ["Our resources are dwindling.", "Nguồn lực đang dần cạn kiệt."],
  ],
  [
    "Boost / Foster",
    "Boost: tăng cường kết quả hoặc năng suất. Foster: nuôi dưỡng, tạo điều kiện phát triển.",
    [
      "We aim to boost productivity and foster innovation.",
      "Chúng tôi hướng đến tăng năng suất và thúc đẩy đổi mới.",
    ],
  ],
  [
    "Obtain / Allocate",
    "Obtain: có được nguồn lực. Allocate: phân bổ nguồn lực.",
    [
      "We obtained additional funding and allocated it to the development team.",
      "Chúng tôi nhận thêm tài trợ và phân bổ cho đội phát triển.",
    ],
  ],
  [
    "Clarify / Acknowledge",
    "Clarify: làm rõ thông tin. Acknowledge: xác nhận hoặc ghi nhận.",
    [
      "We acknowledge your feedback, but we need you to clarify a few points.",
      "Chúng tôi ghi nhận phản hồi, nhưng cần bạn làm rõ vài điểm.",
    ],
  ],
];
const qs = [
  [
    "All team members should collaborate ____ the new project.",
    ["with", "on", "at", "from"],
    1,
    "Collaborate on + dự án; collaborate with + người.",
  ],
  [
    "The server is currently ____ maintenance.",
    ["undergo", "underwent", "undergoing", "undergone"],
    2,
    "Hiện tại tiếp diễn: is + V-ing.",
  ],
  [
    "Please be advised that the procedure has been ____.",
    ["modify", "modification", "modifying", "modified"],
    3,
    "Hiện tại hoàn thành bị động: has been + V3.",
  ],
  [
    "Processing times may ____ depending on the file size.",
    ["vary", "various", "variation", "variable"],
    0,
    "Sau may cần động từ nguyên mẫu.",
  ],
  [
    "The new system is expected ____ productivity.",
    ["boost", "boosting", "to boost", "boosted"],
    2,
    "Be expected to + V.",
  ],
  [
    "We have allocated additional resources ____ this project.",
    ["for", "of", "at", "from"],
    0,
    "Allocate resources for a project.",
  ],
  [
    "Could you ____ a few points in the contract?",
    ["clarification", "clarify", "clarified", "clarifying"],
    1,
    "Sau could dùng động từ nguyên mẫu.",
  ],
  [
    "The system converts PDF documents ____ structured data.",
    ["at", "from", "with", "into"],
    3,
    "Convert A into B.",
  ],
  [
    "The number of active users has gradually ____.",
    ["dwindled", "dwindle", "dwindling", "dwindles"],
    0,
    "Hiện tại hoàn thành: has + V3.",
  ],
  [
    "The company is soliciting ____ from its customers to improve the product.",
    ["maintenance", "obstruction", "feedback", "renovation"],
    2,
    "Solicit feedback: chủ động xin phản hồi.",
  ],
];
const translations = [
  [
    "Hệ thống hiện đang được bảo trì.",
    "The system is currently undergoing maintenance.",
  ],
  [
    "Chúng tôi cần làm rõ một số yêu cầu của khách hàng.",
    "We need to clarify some of the client's requirements.",
  ],
  [
    "Đội ngũ Việt Nam đang hợp tác với đội ngũ Hong Kong.",
    "The Vietnam team is collaborating with the Hong Kong team.",
  ],
  [
    "Cấu hình hệ thống đã được sửa đổi.",
    "The system configuration has been modified.",
  ],
  [
    "Chúng tôi xin xác nhận đã nhận được phản hồi của bạn.",
    "We would like to acknowledge receipt of your feedback.",
  ],
  [
    "Tính năng mới dự kiến sẽ được triển khai vào tuần tới.",
    "The new feature is expected to be deployed next week.",
  ],
  [
    "Thời gian xử lý có thể thay đổi tùy thuộc vào kích thước tài liệu.",
    "Processing time may vary depending on the document size.",
  ],
  [
    "Chúng tôi cần phân bổ thêm nguồn lực cho dự án.",
    "We need to allocate more resources to the project.",
  ],
  [
    "Tự động hóa bằng AI có thể giúp tăng năng suất.",
    "AI automation can help boost productivity.",
  ],
  [
    "Tôi cần được cấp quyền truy cập máy chủ.",
    "I need to obtain permission to access the server.",
  ],
];
const reading = [
  "Our team is currently collaborating with several departments to develop a new AI solution.",
  "Before starting development, we need to clarify the client's requirements and allocate sufficient resources to the project.",
  "The system is currently undergoing testing, and several features have been modified based on customer feedback.",
  "We expect the new solution to boost productivity and foster better collaboration among team members.",
];
const discussion = [
  "How do you collaborate with other teams?",
  "How do you clarify unclear client requirements?",
  "How do you allocate resources to different projects?",
  "How can AI boost productivity in your company?",
  "How do you react to unexpected production issues?",
  "What do you expect from your team members?",
  "How do you foster collaboration within your team?",
];

const groups = [["TOEIC Part 5", [], qs]],
  notes = [],
  grammar = grammars;
const readingVi = [
  "Nhóm chúng tôi đang phối hợp với một số phòng ban để phát triển giải pháp AI mới.",
  "Trước khi bắt đầu phát triển, chúng tôi cần làm rõ yêu cầu của khách hàng và phân bổ đủ nguồn lực cho dự án.",
  "Hệ thống đang được kiểm thử và một số tính năng đã được điều chỉnh theo phản hồi của khách hàng.",
  "Chúng tôi kỳ vọng giải pháp mới sẽ tăng năng suất và thúc đẩy sự phối hợp giữa các thành viên trong nhóm.",
];
const speech = reading.map((text, i) => [text, readingVi[i]]);

export default {
  id: "02",
  title: "Unit 02 · Tenses",
  topic: "Project Development",
  intro: "",
  words,
  artCaptions,
  notes,
  groups,
  translations,
  speech,
  discussion,
  passives,
  contrasts,
  grammar,
};
