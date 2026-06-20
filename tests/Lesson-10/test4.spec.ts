import { test, expect } from "@playwright/test";
import { Basepage } from "./base/Base-page";
import { PersonalPage } from "./base/personal-page";
test("personal page", async ({ page }) => {
  const notes = [
    {
      title: "Loạt tàu tư nhân dự kiến đổ bộ Mặt Trăng năm nay",
      content:
        "Nhiều tàu tư nhân Mỹ dự kiến đổ bộ Mặt Trăng trong năm 2026. Các sứ mệnh nhằm thử nghiệm công nghệ mới. Đồng thời phục vụ nghiên cứu khoa học và vận chuyển hàng hóa.",
    },
    {
      title: "Google bổ sung loạt tính năng AI cho Gmail",
      content:
        "Google công bố nhiều tính năng AI mới cho Gmail. Các tính năng giúp cải thiện trải nghiệm người dùng. Xu hướng tích hợp AI đang diễn ra mạnh mẽ trên toàn cầu.",
    },
    {
      title: "Việt Nam có thêm trung tâm nghiên cứu về bản sao số",
      content:
        "Dassault Systèmes thành lập trung tâm R&D tại Việt Nam. Đơn vị tập trung vào AI và công nghệ bản sao số. Đây là bước mở rộng hoạt động nghiên cứu trong nước.",
    },
    {
      title: "Bộ trưởng Nguyễn Mạnh Hùng: Việt Nam nên có triết học về AI",
      content:
        "AI đặt ra nhiều câu hỏi vượt ra ngoài công nghệ. Triết học giúp xác định con người nên làm gì. Đây là góc nhìn về định hướng phát triển AI trong tương lai.",
    },
    {
      title: "Bên trong nhà máy smartphone tự động hóa gần 100% của Xiaomi",
      content:
        "Nhà máy của Xiaomi đạt mức tự động hóa rất cao. Nhiều quy trình được điều hành bằng AI. Hệ thống có thể tự đưa ra quyết định trong sản xuất.",
    },
    {
      title: "Những thí nghiệm cho sự hiện diện của con người trên Mặt Trăng",
      content:
        "Phi hành đoàn Artemis II sẽ thực hiện nhiều nghiên cứu. Các thí nghiệm tập trung vào sức khỏe con người. Mục tiêu là hỗ trợ các sứ mệnh dài hạn trên Mặt Trăng.",
    },
    {
      title: "Một chủ tàu bị phạt 70 triệu đồng vì sử dụng Starlink trái phép",
      content:
        "Thiết bị Starlink được sử dụng khi chưa được cấp phép. Cơ quan chức năng đã xử phạt hành chính. Vụ việc liên quan đến quy định về viễn thông.",
    },
    {
      title: "Ecovacs X12 - robot đầu tiên có hệ thống phun nước vào vết bẩn",
      content:
        "Robot được trang bị cơ chế phun nước trực tiếp. Công nghệ giúp xử lý các vết bẩn cứng đầu. Thiết bị hướng tới nâng cao hiệu quả vệ sinh.",
    },
    {
      title: "Hoài nghi sa thải vì AI là chiêu tẩy trắng",
      content:
        "Nhiều doanh nghiệp viện dẫn AI khi cắt giảm nhân sự. Một số chuyên gia cho rằng đây chưa phải nguyên nhân chính. Quyết định còn liên quan đến nhiều yếu tố kinh doanh.",
    },
    {
      title: "Phát hiện thiên hà cổ xưa nhất lịch sử",
      content:
        "Kính James Webb ghi nhận một thiên hà rất cổ xưa. Thiên thể được ước tính hơn 13 tỷ năm tuổi. Khám phá giúp hiểu thêm về giai đoạn đầu của vũ trụ.",
    },
  ];
  const homePage = new Basepage(page);
  const personalPage = new PersonalPage(page);
  await homePage.goto();
  await personalPage.goto();
  await test.step("add 10 note", async () => {
    await personalPage.add10Note(notes);
  });
  const keword = "AI";
  await test.step("search", async () => {
    await personalPage.searchNote(keword);
  });
  await test.step("verify search result", async () => {
    await personalPage.verifyResultSearch(keword);
  });
});
