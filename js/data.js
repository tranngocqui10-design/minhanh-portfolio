/* ============================================================
   NỘI DUNG PORTFOLIO — chỉ cần sửa file này để cập nhật website.
   Không cần đụng vào index.html hay app.js.
   Lưu ý: giữ nguyên dấu nháy và dấu phẩy khi sửa.
   ============================================================ */
window.PORTFOLIO = {

  /* ---------- Thông tin cá nhân ---------- */
  profile: {
    name: "Nguyễn Minh Anh",
    title: "Digital Transformation & Operations Manager",
    location: "TP. Hồ Chí Minh, Việt Nam",
    email: "minhanh.demo@example.com",       // email demo — thay bằng email thật khi dùng
    phone: "+84 000 000 000",                // số demo — xóa dòng này nếu không muốn hiển thị
    showPhone: false,                        // đổi thành true nếu muốn hiện số điện thoại
    linkedin: "https://linkedin.com/in/minhanh-demo",
    linkedinLabel: "linkedin.com/in/minhanh-demo",
    photo: "assets/avatar.jpg",
    cv: "assets/CV_Nguyen_Minh_Anh.pdf",
    tagline: "Tôi biến những vấn đề vận hành phức tạp thành quy trình rõ ràng, dữ liệu dễ ra quyết định và công cụ mà mọi người thật sự sử dụng.",
    badge: "Sẵn sàng trao đổi cơ hội mới",
    summary: [
      "Tôi là quản lý Digital Transformation & Operations với hơn 9 năm kinh nghiệm cải tiến quy trình, triển khai các sáng kiến chuyển đổi số và quản lý dự án liên phòng ban.",
      "Trong công việc, tôi thường đóng vai trò cầu nối giữa nhu cầu kinh doanh và giải pháp công nghệ: xác định vấn đề trong vận hành, đơn giản hóa quy trình, dùng dữ liệu để hỗ trợ quyết định và triển khai công cụ giúp đội ngũ làm việc hiệu quả hơn.",
      "Phong cách của tôi thiên về tính thực tế, có cấu trúc và tập trung vào khả năng triển khai. Tôi đặc biệt quan tâm đến những giải pháp công nghệ đơn giản nhưng tạo ra tác động rõ ràng."
    ]
  },

  /* ---------- Số liệu nổi bật ----------
     value  : số sẽ đếm lên (bỏ trống nếu dùng "text")
     suffix : ký hiệu sau số (+, %, ...)
     text   : hiển thị nguyên văn, không đếm                                   */
  stats: [
    { value: 9,   suffix: "+", label: "năm kinh nghiệm Operations & Digital Transformation" },
    { value: 15,  suffix: "+", label: "dự án cải tiến quy trình và chuyển đổi số" },
    { value: 20,  suffix: "+", label: "quy trình vận hành được chuẩn hóa" },
    { value: 12,  suffix: "h", label: "báo cáo thủ công được tiết kiệm mỗi tuần nhờ dashboard" },
    { text: "3 → 1,5", label: "ngày xử lý trung bình của yêu cầu mua hàng" },
    { value: 180, suffix: "+", label: "nhân viên sử dụng hệ thống request nội bộ" },
    { value: 85,  suffix: "%", label: "adoption của công cụ mới sau 2 tháng" },
    { value: 12,  suffix: "",  label: "use case AI phù hợp để triển khai rộng hơn" }
  ],

  /* ---------- Nguyên tắc làm việc ---------- */
  principles: [
    {
      title: "Simplify before digitize",
      text: "Không nên số hóa một quy trình phức tạp mà chưa xem có thể đơn giản hóa nó trước hay không."
    },
    {
      title: "Data should support decisions",
      text: "Dashboard không nên chỉ có nhiều biểu đồ. Người sử dụng phải hiểu họ cần làm gì khi nhìn thấy dữ liệu."
    },
    {
      title: "Adoption is part of the project",
      text: "Dự án không kết thúc khi hệ thống go-live. Người dùng thực sự dùng được công cụ mới là một phần của kết quả."
    }
  ],
  approach: "Khi bắt đầu một dự án, tôi không bắt đầu bằng công nghệ. Tôi quan sát cách mọi người đang làm việc, xác định vấn đề thật sự nằm ở đâu, rồi mới xem công nghệ có thể giúp như thế nào.",

  /* ---------- Nhóm lọc dự án ---------- */
  tags: {
    process: "Process Improvement",
    data:    "Data & Dashboard",
    ai:      "AI Adoption",
    change:  "Change Management"
  },

  /* ---------- Dự án (thứ tự hiển thị từ trên xuống) ----------
     Thêm dự án mới: copy một khối { ... } bên dưới, đổi id và nội dung. */
  projects: [
    {
      id: "purchase-request",
      title: "Digital Purchase Request Workflow",
      period: "03/2024 – 07/2024",
      role: "Project Lead",
      company: "NovaRetail Group",
      tags: ["process", "change"],
      image: "assets/project-purchase_request.jpg",
      imageAlt: "Giao diện minh họa hệ thống Digital Purchase Request Workflow với các bước phê duyệt và bảng theo dõi yêu cầu",
      highlight: "Thời gian xử lý trung bình giảm từ khoảng 3 ngày xuống 1,5 ngày",
      context: "Quy trình yêu cầu mua hàng nội bộ trước đây dùng email, file Excel và nhiều bước xác nhận thủ công. Nhân viên gửi yêu cầu qua email, sau đó quản lý xác nhận, Finance kiểm tra ngân sách và Procurement tiếp tục xử lý. Vì thông tin nằm ở nhiều nơi nên người gửi khó biết yêu cầu đang ở bước nào.",
      problems: [
        "Thông tin yêu cầu không thống nhất.",
        "Thiếu dữ liệu khi gửi request.",
        "Nhiều email trao đổi qua lại.",
        "Khó kiểm tra trạng thái request.",
        "Không có dashboard tổng hợp.",
        "Báo cáo phải làm thủ công."
      ],
      myRole: [
        "Phỏng vấn người dùng từ Operations, Finance và Procurement.",
        "Mapping toàn bộ quy trình hiện tại.",
        "Xác định các điểm nghẽn.",
        "Thiết kế workflow mới.",
        "Xây dựng requirement cho hệ thống.",
        "Làm việc với vendor triển khai.",
        "Điều phối UAT.",
        "Xây dựng tài liệu hướng dẫn.",
        "Theo dõi adoption sau launch."
      ],
      solution: "Một workflow tập trung: nhân viên tạo request → Manager phê duyệt → Finance kiểm tra ngân sách → Procurement xử lý → người gửi theo dõi trạng thái trong dashboard.",
      results: [
        { value: "3 → 1,5", unit: "ngày", text: "Thời gian xử lý trung bình (khoảng)" },
        { value: "~40%",    unit: "",     text: "Giảm email trao đổi liên quan đến việc kiểm tra trạng thái" },
        { value: "150+",    unit: "",     text: "Request mỗi tháng được quản lý trên hệ thống" }
      ],
      resultNotes: [
        "Người quản lý có dashboard theo dõi request đang chờ duyệt.",
        "Finance có thể xuất báo cáo theo phòng ban và loại chi phí."
      ],
      skills: ["Process Mapping", "Requirement Gathering", "Stakeholder Management", "Project Management", "Workflow Design", "Change Management"]
    },
    {
      id: "ops-dashboard",
      title: "Operations Performance Dashboard",
      period: "08/2023 – 12/2023",
      role: "Project Manager & Dashboard Designer",
      company: "NovaRetail Group",
      tags: ["data"],
      image: "assets/project-dashboard.jpg",
      imageAlt: "Giao diện minh họa Operations Performance Dashboard với các chỉ số doanh thu, giao dịch và hiệu quả theo cửa hàng",
      highlight: "Giảm khoảng 12 giờ làm báo cáo thủ công mỗi tuần",
      context: "Ban quản lý nhận báo cáo từ hơn 40 cửa hàng dưới nhiều file khác nhau. Team Operations mất nhiều thời gian tổng hợp trước cuộc họp tuần.",
      problems: [
        "Dữ liệu phân tán.",
        "Format của các cửa hàng không thống nhất.",
        "Khó so sánh hiệu quả giữa các cửa hàng.",
        "Quản lý nhận thông tin chậm.",
        "Nhiều thời gian dành cho việc tạo báo cáo thay vì phân tích."
      ],
      goal: "Tạo một dashboard chung để quản lý theo dõi hiệu suất hệ thống mà không phải đọc nhiều bảng Excel riêng.",
      myRole: [
        "Làm việc với Store Operations để thống nhất KPI.",
        "Chuẩn hóa cấu trúc dữ liệu đầu vào.",
        "Thiết kế wireframe dashboard.",
        "Làm prototype.",
        "Thu thập feedback từ người dùng và điều chỉnh dashboard.",
        "Viết hướng dẫn sử dụng.",
        "Training cho đội quản lý."
      ],
      solution: "Dashboard gồm: doanh thu, số giao dịch, giá trị giao dịch trung bình, chi phí vận hành, tỷ lệ thiếu hàng, phản hồi khách hàng, hiệu quả theo cửa hàng và xu hướng theo tuần/tháng.",
      results: [
        { value: "~12", unit: "giờ/tuần", text: "Thời gian làm báo cáo thủ công được tiết kiệm" },
        { value: "40+", unit: "cửa hàng", text: "Được theo dõi trên một dashboard chung" }
      ],
      resultNotes: [
        "Giảm số lượng file báo cáo riêng cần theo dõi.",
        "Ban quản lý phát hiện cửa hàng bất thường nhanh hơn.",
        "Dashboard trở thành tài liệu chính trong cuộc họp Operations hàng tuần."
      ],
      skills: ["Google Sheets", "Looker Studio", "Excel", "Dashboard Design", "KPI Design", "Training"]
    },
    {
      id: "ai-pilot",
      title: "Internal AI Productivity Pilot",
      period: "01/2025 – 04/2025",
      role: "Project Lead",
      company: "NovaRetail Group",
      tags: ["ai", "change"],
      image: "assets/project-ai_pilot.jpg",
      imageAlt: "Hình minh họa buổi workshop Internal AI Productivity Pilot với 25 người tham gia từ 5 phòng ban",
      highlight: "18/25 người tham gia tiếp tục dùng AI ít nhất vài lần mỗi tuần",
      context: "Thử nghiệm việc sử dụng Generative AI để giảm thời gian xử lý các công việc lặp lại của nhân viên văn phòng. Nhóm tham gia gồm 25 nhân viên từ Marketing, HR, Operations, Finance và Business Development.",
      problems: [
        "Tóm tắt báo cáo.",
        "Viết email.",
        "Chuẩn bị meeting notes.",
        "Phân tích phản hồi khách hàng.",
        "Chuẩn hóa nội dung báo cáo.",
        "Research ban đầu.",
        "Tạo draft SOP.",
        "Xử lý dữ liệu đơn giản."
      ],
      problemsTitle: "Các use case thử nghiệm",
      myRole: [
        "Thu thập use case.",
        "Phân loại nhiệm vụ phù hợp và không phù hợp với AI.",
        "Thiết kế hướng dẫn sử dụng.",
        "Tổ chức workshop.",
        "Theo dõi thử nghiệm và thu thập feedback.",
        "Xây dựng bộ guideline sử dụng AI có trách nhiệm."
      ],
      solution: "Một chương trình thử nghiệm có cấu trúc: thu thập use case thực tế, hướng dẫn qua workshop, theo dõi quá trình dùng và đúc kết thành bộ guideline sử dụng AI có trách nhiệm cho nhân viên.",
      results: [
        { value: "18/25", unit: "người", text: "Tiếp tục dùng AI ít nhất vài lần mỗi tuần" },
        { value: "12",    unit: "use case", text: "Phù hợp để triển khai rộng hơn" },
        { value: "25",    unit: "người", text: "Tham gia từ 5 phòng ban" }
      ],
      resultNotes: [
        "Một số tác vụ soạn thảo và tổng hợp thông tin giảm đáng kể thời gian thực hiện.",
        "Tạo bộ AI Usage Guidelines cho nhân viên.",
        "Xác định các loại dữ liệu không nên đưa vào công cụ AI công cộng."
      ],
      skills: ["AI Adoption", "Change Management", "Workshop Facilitation", "Process Design", "Responsible AI"]
    },
    {
      id: "sop",
      title: "Store Operations SOP Standardization",
      period: "02/2023 – 06/2023",
      role: "Process Improvement Lead",
      company: "NovaRetail Group",
      tags: ["process"],
      image: "assets/project-sop.jpg",
      imageAlt: "Hình minh họa sơ đồ quy trình và mẫu SOP Opening Store trong dự án chuẩn hóa SOP",
      highlight: "Chuẩn hóa hơn 20 SOP cho toàn hệ thống cửa hàng",
      context: "Các cửa hàng thực hiện một số quy trình theo những cách khác nhau dù thuộc cùng một hệ thống. Dự án review hơn 20 quy trình, gồm: Opening store, Closing store, Inventory checking, Product receiving, Incident reporting, Shift handover, Daily sales reporting và Customer complaint handling.",
      problems: [
        "Quy trình giống nhau nhưng mỗi cửa hàng làm một kiểu.",
        "Có các bước trùng lặp hoặc không cần thiết.",
        "Chưa có nguồn tài liệu chung để đào tạo nhân viên mới."
      ],
      problemsTitle: "Vấn đề",
      myRole: [
        "Quan sát hoạt động tại cửa hàng.",
        "Phỏng vấn Store Manager.",
        "Mapping quy trình hiện tại.",
        "Xác định các bước trùng hoặc không cần thiết.",
        "Thiết kế quy trình chuẩn.",
        "Pilot tại 5 cửa hàng, thu thập feedback, điều chỉnh.",
        "Rollout toàn hệ thống."
      ],
      solution: "Quy trình chuẩn được thiết kế sau khi quan sát và phỏng vấn thực tế, chạy thử tại 5 cửa hàng, điều chỉnh theo phản hồi rồi mới triển khai toàn hệ thống.",
      results: [
        { value: "20+", unit: "SOP", text: "Quy trình vận hành được chuẩn hóa" },
        { value: "5",   unit: "cửa hàng", text: "Pilot trước khi rollout toàn hệ thống" }
      ],
      resultNotes: [
        "Giảm sự khác biệt trong cách xử lý giữa các cửa hàng.",
        "Tạo một thư viện SOP tập trung.",
        "Xây dựng checklist đơn giản để nhân viên dùng trong ca làm việc.",
        "Store Manager có một nguồn tài liệu chung khi đào tạo nhân viên mới."
      ],
      skills: ["Process Improvement", "SOP Development", "Process Mapping", "Pilot & Rollout", "Stakeholder Interviews"]
    }
  ],

  /* ---------- Kinh nghiệm ---------- */
  experience: [
    {
      role: "Digital Transformation & Operations Manager",
      company: "NovaRetail Group",
      note: "Công ty bán lẻ giả lập",
      period: "01/2022 – Hiện tại",
      summary: "Phụ trách các sáng kiến cải tiến vận hành và chuyển đổi số cho hệ thống bán lẻ hơn 40 cửa hàng.",
      highlights: [
        "Dẫn dắt dự án số hóa quy trình yêu cầu mua hàng nội bộ, giảm thời gian xử lý trung bình từ khoảng 3 ngày xuống 1,5 ngày.",
        "Xây dựng hệ thống dashboard quản trị vận hành, giúp đội quản lý giảm khoảng 12 giờ tổng hợp báo cáo thủ công mỗi tuần.",
        "Chuẩn hóa hơn 20 quy trình vận hành giữa các cửa hàng.",
        "Tham gia triển khai hệ thống quản lý task và request nội bộ cho hơn 180 người dùng.",
        "Thiết kế chương trình onboarding công cụ mới, đạt khoảng 85% người dùng chủ động sử dụng sau 2 tháng.",
        "Phối hợp với Finance và Operations tự động hóa một phần quy trình tổng hợp báo cáo chi phí hàng tháng."
      ],
      responsibilities: "Phối hợp Operations, Finance, HR, Marketing và IT · quản lý roadmap chuyển đổi số · làm việc với vendor công nghệ · theo dõi adoption sau triển khai · xây dựng SOP và hướng dẫn vận hành."
    },
    {
      role: "Senior Business Operations Specialist",
      company: "BrightBite Foods",
      note: "Công ty F&B giả lập",
      period: "06/2018 – 12/2021",
      summary: "Phụ trách phân tích hoạt động kinh doanh, báo cáo quản trị và các dự án cải tiến quy trình cho chuỗi F&B.",
      highlights: [
        "Xây dựng dashboard tổng hợp dữ liệu từ 25 cửa hàng, giảm thời gian tạo báo cáo tháng khoảng 60%.",
        "Chuẩn hóa hệ thống báo cáo vận hành từ hơn 10 file riêng lẻ thành một bộ báo cáo thống nhất.",
        "Phân tích dữ liệu bán hàng và đề xuất điều chỉnh lịch nhân sự cho nhóm cửa hàng có lưu lượng khách không ổn định.",
        "Tham gia dự án triển khai quy trình kiểm kê mới, giảm các bước nhập liệu thủ công.",
        "Thiết kế bộ KPI dashboard cho đội Store Operations."
      ],
      responsibilities: ""
    },
    {
      role: "Operations Executive",
      company: "UrbanLink Services",
      note: "Công ty dịch vụ giả lập",
      period: "07/2015 – 05/2018",
      summary: "Quản lý dữ liệu vận hành, chuẩn bị báo cáo tuần, theo dõi yêu cầu khách hàng và phối hợp giữa Sales và Operations.",
      highlights: [
        "Thiết kế tracker theo dõi yêu cầu khách hàng, giúp kiểm soát tốt hơn các yêu cầu quá hạn.",
        "Chuẩn hóa template báo cáo tuần.",
        "Xây dựng checklist bàn giao giữa Sales và Operations.",
        "Tham gia dự án chuyển một số biểu mẫu giấy sang biểu mẫu điện tử."
      ],
      responsibilities: ""
    }
  ],

  /* ---------- Kỹ năng ---------- */
  skills: [
    { group: "Digital Transformation", items: ["Process Digitalization", "Digital Transformation Roadmap", "Workflow Design", "Technology Adoption", "Change Management"] },
    { group: "Operations", items: ["Process Improvement", "SOP Development", "Operations Management", "Root Cause Analysis", "Continuous Improvement"] },
    { group: "Project Management", items: ["Project Planning", "Stakeholder Management", "Requirement Gathering", "Risk Management", "Vendor Coordination"] },
    { group: "Data & Reporting", items: ["Excel", "Google Sheets", "Power BI", "Looker Studio", "Dashboard Design", "Data Visualization", "Management Reporting"] },
    { group: "Automation & AI", items: ["Workflow Automation", "Generative AI", "Claude", "ChatGPT", "Gemini", "No-code / Low-code", "Process Automation"] },
    { group: "Collaboration", items: ["Cross-functional Collaboration", "Workshop Facilitation", "Stakeholder Communication", "Training & User Adoption", "Executive Presentation"] }
  ],

  /* ---------- Học vấn & chứng chỉ ---------- */
  education: {
    degree: "Bachelor of Business Administration",
    school: "University of Economics Ho Chi Minh City",
    note: "Dữ liệu giả lập cho bài tập",
    period: "2011 – 2015",
    major: "Chuyên ngành: Business Administration",
    courses: "Các môn quan tâm: Operations Management, Business Analytics, Project Management, Management Information Systems."
  },
  certifications: [
    { name: "Google Data Analytics Certificate", year: "2023" },
    { name: "Project Management Foundations", year: "2022" },
    { name: "Lean Six Sigma Yellow Belt", year: "2021" },
    { name: "Microsoft Power BI Data Analyst Fundamentals", year: "2020" }
  ],

  /* ---------- Testimonials (dữ liệu giả lập) ---------- */
  testimonials: [
    {
      quote: "Minh Anh có khả năng rất tốt trong việc biến một vấn đề vận hành phức tạp thành một quy trình rõ ràng mà cả business và IT đều có thể hiểu. Trong các dự án cùng làm, Minh Anh luôn giữ được sự cân bằng giữa yêu cầu của người dùng và tính khả thi khi triển khai.",
      name: "Trần Hoàng Nam",
      role: "Head of Operations",
      company: "NovaRetail Group"
    },
    {
      quote: "Điểm mạnh nhất của Minh Anh không chỉ nằm ở việc triển khai công cụ mới mà ở việc giúp người dùng hiểu tại sao họ cần thay đổi cách làm việc. Điều này giúp các dự án có tỷ lệ adoption tốt hơn.",
      name: "Phạm Thu Hà",
      role: "HR & Transformation Director",
      company: "NovaRetail Group"
    },
    {
      quote: "Minh Anh rất mạnh ở việc tổ chức thông tin và chuyển dữ liệu thành những dashboard mà quản lý thực sự sử dụng để ra quyết định.",
      name: "Nguyễn Thanh Long",
      role: "Former Operations Director",
      company: "BrightBite Foods"
    }
  ],

  /* ---------- Chủ đề & cơ hội ---------- */
  topics: ["Digital Transformation", "Future of Work", "Generative AI", "Process Improvement", "Business Operations", "Data Visualization", "Productivity", "Change Management"],
  opportunities: ["Digital Transformation", "Business Operations", "Transformation Project Management", "Process Improvement", "AI Adoption", "Internal Productivity Tools"],
  opportunityText: "Tôi sẵn sàng trao đổi về các dự án hoặc cơ hội hợp tác liên quan đến chuyển đổi số, tối ưu vận hành và ứng dụng AI trong công việc.",
  outsideWork: "Ngoài công việc, tôi thích đọc sách về business và technology, thử nghiệm các công cụ productivity mới, tham gia workshop về innovation, và cuối tuần thì đi hiking, chụp ảnh, khám phá quán cà phê mới.",

  /* ---------- Ghi chú chân trang ---------- */
  disclaimer: "Website này được tạo cho bài thực hành. Tên công ty, trường học, testimonial, email và số điện thoại là dữ liệu giả lập; ảnh dự án chỉ mang tính minh họa."
};
