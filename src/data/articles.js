export const examples = {
  apple1: ["I want an apple.", "Tôi muốn một quả táo (bất kỳ)."],
  apple2: ["The apple on the plate is red.", "Quả táo trên đĩa màu đỏ."],
  apple3: [
    "Apples are nutritious.",
    "Táo nói chung là thực phẩm giàu dinh dưỡng.",
  ],
  auser: [
    "A user reported a bug.",
    "Một người dùng đã báo cáo một lỗi. (user có âm /j/ ở đầu)",
  ],
  anhour: [
    "It takes an hour.",
    "Việc đó mất một giờ. (hour có âm nguyên âm ở đầu)",
  ],
  anapi: ["We need an API.", "Chúng ta cần một API. (A đọc là /eɪ/)"],
  auniversity: [
    "She works at a university.",
    "Cô ấy làm việc ở một trường đại học. (university bắt đầu bằng âm /j/)",
  ],
  team: [
    "The Vietnam team is collaborating with the Hong Kong team.",
    "Đội ngũ Việt Nam đang hợp tác với đội ngũ Hong Kong.",
  ],
  ourteam: [
    "Our Vietnam team is collaborating with the Hong Kong team.",
    "Đội ngũ Việt Nam của chúng tôi đang hợp tác với đội ngũ Hong Kong.",
  ],
};
export const theRules = [
  [
    "A. Đã đề cập đến trước đó",
    "Lần đầu dùng a/an nếu chưa xác định. Khi nhắc lại đối tượng đã được nhận diện, dùng the.",
    [
      [
        "I found a bug yesterday. The bug has been fixed.",
        "Tôi phát hiện một lỗi hôm qua. Lỗi đó đã được sửa.",
      ],
    ],
  ],
  [
    "B. Được xác định bởi ngữ cảnh",
    "Người nói và người nghe cùng biết đang nhắc đến đối tượng nào.",
    [["The server is undergoing maintenance.", "Máy chủ đang được bảo trì."]],
  ],
  [
    "C. Có thông tin giúp xác định",
    "Cụm từ hoặc mệnh đề bổ nghĩa xác định chính xác đối tượng.",
    [
      [
        "Please review the document that I sent yesterday.",
        "Vui lòng kiểm tra tài liệu mà tôi đã gửi hôm qua.",
      ],
      [
        "The information you provided is incorrect.",
        "Thông tin bạn cung cấp không chính xác.",
      ],
    ],
  ],
  [
    "D. Duy nhất trong ngữ cảnh",
    "Dùng the cho sự vật duy nhất hoặc vai trò có thể xác định trong phạm vi đang nói.",
    [
      ["The sun rises in the east.", "Mặt trời mọc ở phía đông."],
      [
        "The CEO of our company approved the proposal.",
        "Giám đốc điều hành công ty chúng ta đã phê duyệt đề xuất.",
      ],
    ],
  ],
  [
    "E. So sánh nhất và số thứ tự",
    "Thông thường dùng the trước so sánh nhất hoặc số thứ tự khi xác định danh từ.",
    [
      ["This is the best solution.", "Đây là giải pháp tốt nhất."],
      [
        "We released the first version last week.",
        "Chúng tôi phát hành phiên bản đầu tiên tuần trước.",
      ],
    ],
  ],
  [
    "F. Số nhiều và danh từ không đếm được",
    "The không bị giới hạn ở danh từ số ít.",
    [
      [
        "The developers in my team are reviewing the requirements.",
        "Các lập trình viên trong đội tôi đang xem xét yêu cầu.",
      ],
      [
        "The software installed on this server is outdated.",
        "Phần mềm cài trên máy chủ này đã lỗi thời.",
      ],
    ],
  ],
];
export const zeroRules = [
  [
    "A. Danh từ số nhiều nói chung",
    "Nói về một nhóm đối tượng nói chung, không xác định nhóm cụ thể.",
    [
      [
        "Developers need technical skills.",
        "Lập trình viên nói chung cần kỹ năng kỹ thuật.",
      ],
      [
        "Customers expect good service.",
        "Khách hàng nói chung kỳ vọng dịch vụ tốt.",
      ],
    ],
  ],
  [
    "B. Danh từ không đếm được nói chung",
    "Nói về khái niệm, vật chất hoặc danh từ không đếm được theo nghĩa chung.",
    [
      ["Information is important.", "Thông tin là quan trọng."],
      ["Technology is evolving rapidly.", "Công nghệ đang phát triển nhanh."],
      ["Software requires maintenance.", "Phần mềm cần được bảo trì."],
    ],
  ],
  [
    "C. Tên riêng thông thường",
    "Tên người, quốc gia, thành phố, công ty, ngày trong tuần thường không cần the.",
    [
      ["I work in Vietnam.", "Tôi làm việc tại Việt Nam."],
      ["We have a meeting on Monday.", "Chúng tôi có cuộc họp vào thứ Hai."],
    ],
  ],
  [
    "D. Đã có từ hạn định",
    "Không đặt the trước my, your, our, his, her, their, this, that, these hoặc those.",
    [
      [
        "My team is working on a new project.",
        "Đội của tôi đang làm một dự án mới.",
      ],
      ["Please review this document.", "Vui lòng xem xét tài liệu này."],
    ],
  ],
  [
    "E. Hoạt động và khái niệm quen thuộc",
    "Một số cách nói cố định không dùng mạo từ: at home, at work, go to bed, by car.",
    [
      ["I am at work right now.", "Hiện tại tôi đang ở nơi làm việc."],
      ["She goes to work by bus.", "Cô ấy đi làm bằng xe buýt."],
    ],
  ],
  [
    "F. Danh từ số ít chưa xác định",
    "Không dùng the khi nói một đối tượng bất kỳ, nhưng danh từ đếm được số ít thông thường cần a/an.",
    [
      [
        "We need a developer for this project.",
        "Chúng tôi cần một lập trình viên cho dự án này.",
      ],
      [
        "I received an email this morning.",
        "Tôi nhận được một email sáng nay.",
      ],
    ],
  ],
];
export const cmp = [
  [
    "Developers need technical skills.",
    "The developers in my team need technical skills.",
  ],
  [
    "Customers expect good service.",
    "The customers we met yesterday expect good service.",
  ],
  [
    "Servers require maintenance.",
    "The servers in our data center require maintenance.",
  ],
  ["Information is important.", "The information you provided is important."],
  ["I found a bug.", "The bug has been fixed."],
];
export const mistakes = [
  [
    "Vietnam team is collaborating.",
    "The Vietnam team is collaborating.",
    "Team là danh từ đếm được số ít và ở đây là đội cụ thể.",
  ],
  ["The my team", "My team", "My đã là từ hạn định."],
  ["An user", "A user", "User mở đầu bằng âm /j/."],
  ["A hour", "An hour", "Hour mở đầu bằng âm nguyên âm; h câm."],
  [
    "A information",
    "Some information / Information",
    "Information thông thường không đếm được.",
  ],
  ["The Vietnam", "Vietnam", "Tên quốc gia thông thường không dùng the."],
];
export const opts = ["the", "a", "an", "Ø"];
// Each question uses context to establish the intended article.
export const qs = [
  [
    "I found ___ new bug yesterday. It was the first time I had seen it.",
    1,
    "Lỗi mới được giới thiệu lần đầu: a new bug.",
  ],
  [
    "I found a bug yesterday. ___ bug has now been fixed.",
    0,
    "Lỗi đã được nhắc ở câu trước: the bug.",
  ],
  [
    "___ developers need good communication skills, regardless of where they work.",
    3,
    "Developers số nhiều nói chung: không mạo từ.",
  ],
  [
    "Please review ___ information you provided in your last email.",
    0,
    "Thông tin được xác định bằng mệnh đề bổ nghĩa: the information.",
  ],
  [
    "She is ___ experienced software engineer.",
    2,
    "Experienced mở đầu bằng âm nguyên âm: an.",
  ],
  [
    "Our company uses ___ AI to automate manual tasks.",
    3,
    "AI được nói đến như công nghệ nói chung: không mạo từ.",
  ],
  [
    "Of our two regional teams, ___ Hong Kong team is responsible for deployment.",
    0,
    "Một đội cụ thể trong hai đội: the Hong Kong team.",
  ],
  [
    "I work in ___ Vietnam.",
    3,
    "Vietnam là tên quốc gia thông thường: không mạo từ.",
  ],
  [
    "We need ___ API for this new feature, but we have not chosen one yet.",
    2,
    "API chưa được xác định, âm đầu /eɪ/: an API.",
  ],
  [
    "It will take ___ hour to finish the deployment.",
    2,
    "Hour bắt đầu bằng âm nguyên âm, h câm: an hour.",
  ],
  [
    "A user reported a problem. ___ user also attached a screenshot.",
    0,
    "Người dùng đã xuất hiện ở câu trước: the user.",
  ],
  [
    "I received ___ unexpected error message for the first time.",
    2,
    "Unexpected bắt đầu bằng âm nguyên âm: an.",
  ],
  [
    "The meeting will take place on ___ Monday.",
    3,
    "Ngày trong tuần thường không dùng mạo từ.",
  ],
  [
    "We need ___ our developers to review the code.",
    3,
    "Our đã là từ hạn định, không thêm a/an/the.",
  ],
  [
    "This is ___ most important requirement in the entire project.",
    0,
    "So sánh nhất xác định yêu cầu quan trọng nhất: the.",
  ],
  [
    "The manager will assign me ___ task from the backlog, but we have not selected one yet.",
    1,
    "Một nhiệm vụ chưa được xác định: a task.",
  ],
  [
    "___ software generally needs regular maintenance.",
    3,
    "Software không đếm được, nói chung: không mạo từ.",
  ],
  [
    "Please open ___ document attached to this email.",
    0,
    "Tài liệu cụ thể được đính kèm email này: the document.",
  ],
  [
    "We are looking for ___ user with no prior experience of our application.",
    1,
    "User có âm đầu /j/: a user. Đang tìm một người dùng chưa xác định.",
  ],
  [
    "Our client is based in ___ United Kingdom.",
    0,
    "Tên quốc gia United Kingdom dùng the theo quy ước.",
  ],
];
export const ts = [
  [
    "Đội ngũ Việt Nam đang hợp tác với đội ngũ Hong Kong.",
    "The Vietnam team is collaborating with the Hong Kong team.",
    "Hai đội đã xác định: the.",
  ],
  [
    "Tôi đã phát hiện một lỗi hôm qua. Lỗi đó đã được sửa.",
    "I found a bug yesterday. The bug has been fixed.",
    "Lần đầu a; nhắc lại the.",
  ],
  [
    "Tôi cần một giờ để kiểm tra tài liệu này.",
    "I need an hour to review this document.",
    "An hour; this đã là từ hạn định.",
  ],
  [
    "Phần mềm cần được bảo trì thường xuyên.",
    "Software requires regular maintenance.",
    "Software nói chung không cần the.",
  ],
  [
    "Chúng tôi cần một API mới cho tính năng này.",
    "We need a new API for this feature.",
    "New bắt đầu bằng âm phụ âm, nên dùng a new API.",
  ],
  [
    "Lập trình viên cần kỹ năng giao tiếp tốt.",
    "Developers need good communication skills.",
    "Danh từ số nhiều nói chung không có the.",
  ],
  [
    "Vui lòng kiểm tra tài liệu mà tôi đã gửi hôm qua.",
    "Please review the document that I sent yesterday.",
    "Mệnh đề bổ nghĩa xác định tài liệu.",
  ],
  [
    "Đây là giải pháp tốt nhất cho dự án của chúng tôi.",
    "This is the best solution for our project.",
    "The best với so sánh nhất; our không đi cùng the.",
  ],
  [
    "Tôi làm việc tại Việt Nam.",
    "I work in Vietnam.",
    "Tên quốc gia thông thường không dùng the.",
  ],
  [
    "Khách hàng chúng tôi gặp hôm qua đã phê duyệt đề xuất.",
    "The client we met yesterday has approved the proposal.",
    "The client xác định bởi mệnh đề theo sau; the proposal ngụ ý đề xuất mà hai bên đã biết.",
  ],
];
