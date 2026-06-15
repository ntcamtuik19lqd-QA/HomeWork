1. Test Suite (test.describe)
-Test Suite là tập hợp các test case liên quan.
-Dùng test.describe() để nhóm test và quản lý dễ dàng hơn.
-Có thể áp dụng hooks cho toàn bộ suite.
2. Hooks
-beforeAll: chạy 1 lần trước tất cả test.
-beforeEach: chạy trước mỗi test.
-afterEach: chạy sau mỗi test.
-afterAll: chạy 1 lần sau tất cả test.
3. Assertions
-Assertion dùng để xác nhận kết quả thực tế có đúng như mong đợi.
-Không có assertion thì không thể biết test pass hay fail.
-Playwright sử dụng hàm expect().
4. Generic Assertions
-Dùng cho dữ liệu thông thường (number, string, array...).
-Ví dụ: toBe(), toContain(), toHaveLength().
-Không có cơ chế auto-wait.
5. Web-First Assertions
-Dùng cho UI Web và Locator.
-Có cơ chế auto-wait giúp test ổn định hơn.
-Ví dụ: toBeVisible(), toHaveText(), toHaveURL(), toHaveTitle().
6. Các Assertion phổ biến
-Element State: toBeVisible, toBeHidden, toBeEnabled, toBeDisabled, toBeChecked.
-Text & Content: toContainText, toHaveText.
-Attributes: toHaveAttribute, toHaveClass, toHaveValue, toHaveCount.
- Page: toHaveURL, toHaveTitle.
7. Điều cần nhớ
-test.describe() để nhóm test.
-Hooks giúp chuẩn bị và dọn dẹp dữ liệu.
-expect() dùng để kiểm tra kết quả.
-Ưu tiên Web-First Assertions thay vì waitForTimeout().