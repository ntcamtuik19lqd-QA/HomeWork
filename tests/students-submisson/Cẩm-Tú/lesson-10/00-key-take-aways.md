Key Takeaways – TypeScript, OOP & POM (Lesson 10)
1. TypeScript cơ bản
- TypeScript là superset của JavaScript.
- Cần compile TS sang JS trước khi chạy: npx tsc file.ts -> node file.js.
- Ưu điểm: Type System, phát hiện lỗi sớm, hỗ trợ OOP, Interface, Type Alias, Generic.
2. Type và Interface
- Dùng để định nghĩa cấu trúc dữ liệu.
- Giúp code rõ ràng, dễ đọc và tránh sai kiểu dữ liệu.
- Có thể sử dụng type hoặc interface tùy trường hợp.
3. Class trong TypeScript
- Class gồm Properties (thuộc tính) và Methods (hành vi).
- Giúp gom dữ liệu và hành vi vào cùng một nơi.
- Tăng khả năng tái sử dụng và bảo trì code.
4. Kế thừa (extends)
- Cho phép class con kế thừa thuộc tính và phương thức từ class cha.
- super() dùng để gọi constructor của class cha.
- Giúp giảm lặp code và dễ mở rộng framework.
5. Page Object Model (POM)
- POM là design pattern tổ chức automation test theo từng trang.
- Mỗi Page được biểu diễn bằng một Class.
- Properties chứa Locators, Methods chứa Actions.
6. Lợi ích của POM
- Locator tập trung một chỗ.
- Code dễ đọc, dễ maintain.
- Tái sử dụng được các hành động chung.
- Giảm lặp code giữa các test case.
7. Quy tắc POM
- 1 Page = 1 Class.
- Method nên bắt đầu bằng động từ: login(), logout(), navigate(), clickMenu().
- tách biệt test logic và page logic.
8. Multiple POM với extends
- Có thể tạo BasePage chứa logic dùng chung.
- Các page khác kế thừa BasePage để tái sử dụng code.
Những điều cần nhớ nhất
- TypeScript = JavaScript + Type System.
- Compile TS -> JS trước khi chạy.
- Type & Interface dùng để định nghĩa dữ liệu.
- Class gồm Properties và Methods.
- extends dùng để kế thừa.
- POM = Mỗi Page là một Class.
- Locators -> Properties, Actions -> Methods.
- POM giúp Maintainability, Readability, Reusability.