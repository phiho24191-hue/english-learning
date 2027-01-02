export const examples = {
  knows: ["She know[s] him.", "Cô ấy biết anh ấy."],
  fixes: ["She fix[es] bugs.", "Cô ấy sửa lỗi."],
  fix: ["They [fix] bugs.", "Họ sửa lỗi."],
  negative: ["She [does] not know him.", "Cô ấy không biết anh ấy."],
  question: ["[Does] she know him?", "Cô ấy có biết anh ấy không?"],
  list: ["The [list] of bugs look[s] long.", "Danh sách lỗi có vẻ dài."],
  testing: [
    "[Testing early] save[s] time.",
    "Kiểm thử sớm giúp tiết kiệm thời gian.",
  ],
  never: ["She never repl[ies] late.", "Cô ấy không bao giờ trả lời muộn."],
};

export const endingRules = [
  [
    "A. Thông thường, thêm -s",
    "Thêm -s ngay sau từ gốc. Nếu từ đã kết thúc bằng -e như use, chỉ cần thêm -s.",
    [
      ["Mai check[s] the report every day.", "Mai kiểm tra báo cáo mỗi ngày."],
      ["The app use[s] very little memory.", "Ứng dụng dùng rất ít bộ nhớ."],
    ],
  ],
  [
    "B. Thêm -es sau -s, -sh, -ch, -x, -z",
    "Ví dụ, pass → passes, finish → finishes, watch → watches, fix → fixes và buzz → buzzes. Với -ch, quy tắc này áp dụng khi đọc là /tʃ/. Một số từ gấp đôi z như quiz → quizzes.",
    [
      [
        "He watch[es] a training video every week.",
        "Anh ấy xem một video hướng dẫn mỗi tuần.",
      ],
      ["She finish[es] work at five.", "Cô ấy tan làm lúc năm giờ."],
    ],
  ],
  [
    "C. Phụ âm + y → -ies",
    "Nhìn chữ ngay trước y. Nếu là phụ âm, bỏ y rồi thêm -ies. Trong study và reply, chữ đó là d và l.",
    [
      ["He stud[ies] English after work.", "Anh ấy học tiếng Anh sau giờ làm."],
      ["Mai repl[ies] to emails quickly.", "Mai trả lời email nhanh chóng."],
    ],
  ],
  [
    "D. Nguyên âm + y → thêm -s",
    "Giữ y khi chữ đứng trước là nguyên âm. Play có a trước y nên viết plays. Enjoy có o trước y nên viết enjoys.",
    [
      ["The app play[s] a sound.", "Ứng dụng phát ra một âm thanh."],
      ["She enjoy[s] her work.", "Cô ấy yêu thích công việc của mình."],
    ],
  ],
  [
    "E. Go → goes và do → does",
    "Ghi nhớ hai động từ phổ biến này. Khi do là động từ chính với nghĩa làm, nó cũng chia theo chủ ngữ.",
    [
      ["Linh go[es] to work by bus.", "Linh đi làm bằng xe buýt."],
      [
        "He do[es] the final check.",
        "Anh ấy thực hiện bước kiểm tra cuối cùng.",
      ],
    ],
  ],
  [
    "F. Have → has",
    "Have có dạng riêng là has với he, she, it hoặc một chủ ngữ ngôi thứ ba số ít. Sau does, dùng lại have.",
    [
      ["She [has] a meeting at nine.", "Cô ấy có cuộc họp lúc chín giờ."],
      [
        "[Does] she [have] a meeting at nine?",
        "Cô ấy có cuộc họp lúc chín giờ không?",
      ],
    ],
  ],
];

export const baseRules = [
  [
    "A. I và you",
    "Dùng dạng gốc ngay cả khi I hoặc you chỉ một người.",
    [
      ["I [work] from home.", "Tôi làm việc tại nhà."],
      ["You [work] from home.", "Bạn làm việc tại nhà."],
    ],
  ],
  [
    "B. We, they và chủ ngữ số nhiều",
    "Đuôi -s ở developers cho biết có nhiều người. Động từ đi với chủ ngữ số nhiều giữ nguyên.",
    [
      ["The developer check[s] the code.", "Lập trình viên kiểm tra mã nguồn."],
      [
        "The developers [check] the code.",
        "Các lập trình viên kiểm tra mã nguồn.",
      ],
    ],
  ],
  [
    "C. Sau do not và does not",
    "Dùng don’t với I, you, we, they và chủ ngữ số nhiều. Dùng doesn’t với he, she, it và các chủ ngữ ngôi thứ ba số ít khác. Trong cả hai trường hợp, giữ nguyên động từ chính.",
    [
      ["They [don’t] [fix] bugs on Sundays.", "Họ không sửa lỗi vào Chủ nhật."],
      [
        "She [doesn’t] [fix] bugs on Sundays.",
        "Cô ấy không sửa lỗi vào Chủ nhật.",
      ],
    ],
  ],
  [
    "D. Câu hỏi dùng do hoặc does",
    "Chọn do hoặc does theo chủ ngữ. Dù động từ gốc kết thúc bằng -y, không đổi thành -ies khi đã có trợ động từ.",
    [
      ["[Do] they [study] English?", "Họ có học tiếng Anh không?"],
      ["[Does] she [study] English?", "Cô ấy có học tiếng Anh không?"],
    ],
  ],
  [
    "E. Sau can, should, must, will",
    "Dùng dạng gốc với mọi chủ ngữ. Nếu hai động từ cùng phụ thuộc vào can, cả hai cùng giữ nguyên.",
    [
      [
        "She check[s] the file and send[s] it to me.",
        "Cô ấy kiểm tra tệp rồi gửi cho tôi.",
      ],
      [
        "She can [check] the file and [send] it to me.",
        "Cô ấy có thể kiểm tra tệp rồi gửi cho tôi.",
      ],
    ],
  ],
  [
    "F. Sau to trong động từ nguyên mẫu",
    "Trong cấu trúc plan to hoặc want to, chỉ chia plan hoặc want theo chủ ngữ. Động từ sau to giữ dạng gốc.",
    [
      [
        "We [plan] to [fix] the bug today.",
        "Chúng tôi dự định sửa lỗi hôm nay.",
      ],
      ["He plan[s] to [fix] the bug today.", "Anh ấy dự định sửa lỗi hôm nay."],
    ],
  ],
];

export const mistakes = [
  ["she work", "she works", "She là ngôi thứ ba số ít."],
  ["he fixs", "he fixes", "Thêm -es sau -x."],
  ["Linh studys", "Linh studies", "Đổi y sau phụ âm d thành ies."],
  ["she plaies", "she plays", "Trước y là nguyên âm a nên giữ y."],
  ["they goes", "they go", "They đi với dạng gốc."],
  ["does she checks…?", "does she check…?", "Does đã chia theo she."],
  ["he doesn’t has", "he doesn’t have", "Sau doesn’t dùng have."],
  ["it can runs", "it can run", "Sau can luôn dùng dạng gốc."],
];

export const subjects = [
  ["She", "Cô ấy", true],
  ["They", "Họ", false],
  ["I", "Tôi", false],
  ["You", "Bạn", false],
  ["We", "Chúng tôi", false],
  ["He", "Anh ấy", true],
  ["Mai", "Mai", true],
  ["Mai and Linh", "Mai và Linh", false],
  ["The developer", "Lập trình viên", true],
  ["The developers", "Các lập trình viên", false],
];

export const verbs = [
  ["check", "checks", "kiểm tra số liệu", "the figures"],
  ["send", "sends", "gửi báo cáo", "the report"],
  ["fix", "fixes", "sửa lỗi", "bugs"],
  ["watch", "watches", "xem bản trình diễn", "the demo"],
  ["finish", "finishes", "hoàn thành báo cáo", "the report"],
  ["reply", "replies", "trả lời email", "to emails"],
  ["study", "studies", "nghiên cứu kết quả", "the results"],
  ["play", "plays", "phát đoạn ghi âm", "the recording"],
  ["go", "goes", "đến văn phòng", "to the office"],
  ["have", "has", "có một cuộc họp", "a meeting"],
];

export const spelling = {
  check: "Thêm -s vào check.",
  send: "Thêm -s vào send.",
  fix: "Fix kết thúc bằng -x nên thêm -es.",
  watch: "Watch kết thúc bằng -ch đọc là /tʃ/ nên thêm -es.",
  finish: "Finish kết thúc bằng -sh nên thêm -es.",
  reply: "Trước y là phụ âm l, đổi y thành ies.",
  study: "Trước y là phụ âm d, đổi y thành ies.",
  play: "Trước y là nguyên âm a, giữ y rồi thêm -s.",
  go: "Ghi nhớ dạng goes của go.",
  have: "Have đổi thành has.",
};

export const questions = [
  [
    "The manager ___ the sales figures every Monday.",
    ["check", "checks", "checking", "checkes"],
    1,
    "The manager tương ứng với she hoặc he. Check kết thúc bằng -ck, chỉ thêm -s.",
  ],
  [
    "Our engineers ___ software bugs every day.",
    ["fixes", "fixing", "fixs", "fix"],
    3,
    "Engineers là số nhiều nên giữ nguyên fix dù từ này kết thúc bằng -x.",
  ],
  [
    "Each trainee ___ a safety video on the first day.",
    ["watches", "watch", "watchs", "watching"],
    0,
    "Each trainee chỉ từng học viên. Watch kết thúc bằng -ch nên thêm -es.",
  ],
  [
    "Mai usually ___ to customer requests within an hour.",
    ["replys", "reply", "replies", "replyes"],
    2,
    "Mai là ngôi ba số ít. Trước y là phụ âm l nên đổi y thành ies.",
  ],
  [
    "The app ___ a short sound when a message arrives.",
    ["plaies", "plays", "play", "playes"],
    1,
    "The app tương ứng với it. Play có nguyên âm a trước y, vì vậy chỉ thêm -s.",
  ],
  [
    "Does the support team ___ a weekly report?",
    ["sends", "sending", "sendes", "send"],
    3,
    "Does đã chia theo chủ ngữ. Sau đó dùng send.",
  ],
  [
    "My supervisor doesn’t ___ time for a long meeting.",
    ["has", "having", "have", "haves"],
    2,
    "Sau doesn’t dùng have. Dạng has chỉ dùng khi have tự chia ở ngôi ba số ít hiện tại đơn.",
  ],
  [
    "The list of open tickets ___ on the dashboard.",
    ["appears", "appear", "appearing", "appeares"],
    0,
    "Danh từ chính là list, số ít. Tickets chỉ bổ nghĩa cho list.",
  ],
  [
    "Trang and Minh ___ to the office by bus.",
    ["goes", "gos", "going", "go"],
    3,
    "Trang and Minh là hai người nên động từ ở dạng gốc.",
  ],
  [
    "The technician never ___ a repair without testing the device.",
    ["finish", "finishes", "finishs", "finishing"],
    1,
    "Never là trạng từ. Finish vẫn chia theo the technician và nhận -es sau -sh.",
  ],
  [
    "The new tool can ___ hundreds of files in a minute.",
    ["checks", "checked", "check", "checking"],
    2,
    "Sau can dùng dạng gốc, dù the new tool là số ít.",
  ],
  [
    "Before each release, Linh reviews the code and ___ the tests.",
    ["runs", "run", "running", "to run"],
    0,
    "Reviews và runs là hai động từ song song cùng chia theo Linh.",
  ],
  [
    "Testing new features ___ time.",
    ["take", "takes", "taking", "to take"],
    1,
    "Cụm Testing new features chỉ một hoạt động. Động từ chính là takes.",
  ],
  [
    "The analyst plans to ___ the results tomorrow.",
    ["studies", "studying", "study", "studys"],
    2,
    "Plans đã chia theo the analyst. Sau plan to dùng study.",
  ],
  [
    "Who usually ___ the final check?",
    ["does", "do", "doing", "to do"],
    0,
    "Who là chủ ngữ chưa xác định. Ở đây does là động từ chính, nghĩa là thực hiện.",
  ],
  [
    "My colleague ___ to the office on Mondays.",
    ["go", "gos", "going", "goes"],
    3,
    "My colleague chỉ một đồng nghiệp. Go đổi thành goes.",
  ],
  [
    "The assistant ___ a copy of each invoice and sends it to the client.",
    ["make", "makes", "making", "to make"],
    1,
    "The assistant là số ít. Makes và sends cùng chia theo chủ ngữ đó.",
  ],
  [
    "You ___ to the main office every Tuesday.",
    ["goes", "gos", "go", "going"],
    2,
    "You đi với dạng gốc go dù chỉ một người hay nhiều người.",
  ],
  [
    "I ___ the files before sending them to the client.",
    ["check", "checks", "checkes", "checking"],
    0,
    "Với I, động từ thường ở hiện tại đơn giữ nguyên dạng gốc.",
  ],
  [
    "The new printer ___ a lot of paper.",
    ["use", "usees", "uses", "using"],
    2,
    "The new printer là một vật. Use đã có e ở cuối, chỉ thêm -s.",
  ],
];

export const translations = [
  [
    "Mai kiểm tra báo cáo mỗi sáng.",
    "Mai checks the report every morning.",
    "Mai là ngôi thứ ba số ít nên check thêm -s.",
  ],
  [
    "Các kỹ sư sửa lỗi mỗi ngày.",
    "The engineers fix bugs every day.",
    "The engineers chỉ nhiều người nên giữ nguyên fix.",
  ],
  [
    "Nam sửa lỗi thanh toán vào thứ Sáu hằng tuần.",
    "Nam fixes payment errors every Friday.",
    "Nam là ngôi thứ ba số ít. Fix kết thúc bằng -x nên thêm -es.",
  ],
  [
    "Ứng dụng phát một đoạn ghi âm ngắn.",
    "The app plays a short recording.",
    "The app tương ứng với it. Trước y là a nên giữ y và thêm -s.",
  ],
  [
    "Quản lý của bạn có trả lời email vào buổi tối không?",
    "Does your manager reply to emails in the evening?",
    "Does đã chia theo your manager nên giữ nguyên reply.",
  ],
  [
    "Cô ấy không gửi báo cáo vào cuối tuần.",
    "She doesn’t send reports on weekends.",
    "Sau doesn’t dùng send.",
  ],
  [
    "Linh nghiên cứu kết quả trước mỗi cuộc họp.",
    "Linh studies the results before each meeting.",
    "Linh là ngôi thứ ba số ít. Study có phụ âm d trước y nên đổi thành studies.",
  ],
  [
    "Chúng tôi không có cuộc họp nào vào thứ Hai.",
    "We don’t have any meetings on Mondays.",
    "We đi với don’t. Sau don’t dùng have.",
  ],
  [
    "Anh ấy có thể kiểm tra tệp rồi gửi cho tôi.",
    "He can check the file and send it to me.",
    "Check và send cùng đi sau can nên đều giữ nguyên.",
  ],
  [
    "Mai không bao giờ đi làm muộn.",
    "Mai never goes to work late.",
    "Never là trạng từ. Go vẫn chia theo Mai thành goes.",
  ],
  [
    "Mỗi nhân viên mới đều xem một video hướng dẫn.",
    "Each new employee watches a training video.",
    "Each new employee là số ít. Watch kết thúc bằng -ch nên thêm -es.",
  ],
  [
    "Nam thường kiểm thử xong trước bữa trưa.",
    "Nam usually finishes testing before lunch.",
    "Finish chia theo Nam, thêm -es sau -sh.",
  ],
];

export const forms = {
  affirmative: "Khẳng định",
  negative: "Phủ định",
  question: "Câu hỏi có / không",
  can: "Với can",
  never: "Với never",
};

export function buildSentence(subject, verb, form) {
  const [name, vi, thirdPerson] = subject;
  const [base, third, action, object] = verb;
  const conjugated = thirdPerson ? third : base;
  const agreement = thirdPerson
    ? `${name} là chủ ngữ ngôi ba số ít. ${spelling[base]}`
    : `${name} đi với dạng gốc ${base}.`;
  const aux = thirdPerson ? "does" : "do";
  const afterAux = `Với chủ ngữ ${name}, dùng ${aux}. Động từ sau trợ động từ giữ dạng gốc ${base}.`;

  switch (form) {
    case "negative":
      return [
        `${name} [${aux}n’t] [${base}] ${object}.`,
        `${vi} không ${action}.`,
        afterAux,
      ];
    case "question": {
      const mid =
        name === "I" || name.startsWith("Mai") ? name : name.toLowerCase();
      return [
        `[${thirdPerson ? "Does" : "Do"}] ${mid} [${base}] ${object}?`,
        `${vi} ${base === "have" ? "" : "có "}${action} không?`,
        afterAux,
      ];
    }
    case "can":
      return [
        `${name} [can] [${base}] ${object}.`,
        `${vi} có thể ${base === "have" ? "họp" : action}.`,
        `Sau can luôn dùng dạng gốc ${base}, với mọi chủ ngữ.`,
      ];
    case "never":
      return [
        `${name} never [${conjugated}] ${object}.`,
        `${vi} không bao giờ ${action}.`,
        "Never là trạng từ nên không thay đổi cách chia động từ. " + agreement,
      ];
    default:
      return [
        `${name} [${conjugated}] ${object}.`,
        `${vi} ${action}.`,
        agreement,
      ];
  }
}
