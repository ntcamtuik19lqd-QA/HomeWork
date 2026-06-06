Key Takeaways – DOM & Playwright Basics
1. DOM Elements
Common HTML Tags
<div>: Thẻ khối (container) dùng để nhóm các phần tử.
<header>: Thẻ ngữ nghĩa dùng cho phần tiêu đề của trang hoặc một section.
<p>: Thẻ văn bản (paragraph).
<a href="">: Thẻ tạo liên kết (hyperlink).
<ul>: Thẻ danh sách không có thứ tự (hiển thị bằng dấu chấm đầu dòng).
2. Selectors
Các loại Selector phổ biến
Playwright Selector (ưu tiên sử dụng)
CSS Selector
XPath

Thứ tự ưu tiên: Playwright Selector → CSS Selector → XPath

3. XPath Selector
XPath Tuyệt Đối (Absolute XPath)
Bắt đầu từ node gốc của DOM.
Ví dụ:
/html/body/div/h1
XPath Tương Đối (Relative XPath)
Không cần đi từ node gốc.
Ví dụ lấy phần tử theo thuộc tính:
//div[@class='class-name']
XPath với nhiều phần tử giống nhau
Dùng index để xác định phần tử cần lấy:
(//div[@class='class-name'])[2]//button
XPath với nhiều thuộc tính
//img[@src='product-02.png' and @alt='product 2']
4. Playwright Basic Syntax
test()
Đơn vị cơ bản để khai báo một test.

Ví dụ:

test('Login successfully', async ({ page }) => {
  // Test steps
});
test.step()
Dùng để chia test thành các bước nhỏ.
Thường tương ứng với từng bước trong Test Case.

Ví dụ:

await test.step('Login', async () => {
  // Actions
});
Click đúp
await page.locator('#btn').dblclick();
Click kết hợp phím modifier
await page.locator('#btn').click({
  modifiers: ['Control']
});

Các modifier phổ biến:

Control
Shift
Alt
Meta
5. Nhập dữ liệu cho các loại Input
Checkbox / Radio Button
Sử dụng:
await page.locator('#checkbox').check();
Bỏ chọn:
await page.locator('#checkbox').uncheck();
Dropdown List
Chọn 1 giá trị
await page.locator('#country').selectOption('VN');
Chọn nhiều giá trị
await page.locator('#country').selectOption([
  'VN',
  'US',
  'JP'
]);
Date Picker
Trường hợp nhập trực tiếp vào input date
Nếu dữ liệu nhận được có dạng:
dd/mm/yyyy
Cần chuyển sang định dạng:
yyyy-mm-dd

Ví dụ:

await page.locator('#date').fill('2026-06-06');
6. Các Hàm Thường Dùng
fill()

Nhập dữ liệu vào textbox.

await page.locator('#username').fill('admin');
click()

Click vào phần tử.

await page.locator('#login').click();
check()

Đánh dấu checkbox hoặc radio button.

await page.locator('#remember').check();
uncheck()

Bỏ đánh dấu checkbox.

await page.locator('#remember').uncheck();
selectOption()

Chọn giá trị trong dropdown.

await page.locator('#role').selectOption('Admin');
dblclick()

Click đúp vào phần tử.

await page.locator('#item').dblclick();
Ghi nhớ
Ưu tiên dùng Playwright Locator.
Hạn chế dùng XPath tuyệt đối vì dễ bị thay đổi khi UI thay đổi.
Với phần tử động, ưu tiên sử dụng:
getByRole()
getByLabel()
getByPlaceholder()
getByText()
getByTestId()
Chỉ dùng XPath khi các locator khác không đáp ứng được.