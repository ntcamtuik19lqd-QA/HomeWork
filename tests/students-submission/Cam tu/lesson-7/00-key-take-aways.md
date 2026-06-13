Key Takeaways - XPath Advanced Methods & Axes (Lesson 7)
1. DOM Relationships
self: node hiện tại
parent: node cha trực tiếp
child: node con trực tiếp
ancestor: tất cả tổ tiên
descendant: tất cả con cháu
sibling: node cùng cấp
following: các node phía sau
preceding: các node phía trước
following-sibling: anh em phía sau
preceding-sibling: anh em phía trước
2. XPath Axes quan trọng
child:: -> con trực tiếp
descendant:: -> tất cả con cháu
parent:: -> cha trực tiếp
ancestor:: -> tất cả tổ tiên
following-sibling:: -> anh em phía sau
preceding-sibling:: -> anh em phía trước
following:: -> tất cả node phía sau trong document
preceding:: -> tất cả node phía trước trong document
ancestor-or-self:: -> tổ tiên hoặc chính nó
descendant-or-self:: -> con cháu hoặc chính nó
3. Wildcard (*)
//* -> chọn tất cả element
//div/* -> chọn tất cả con trực tiếp của div
4. Thuộc tính (@attribute)
//input[@id='username']
5. AND / OR
//button[@type='submit' and @class='btn-primary']
//button[@type='submit' or @type='button']
6. Text Handling
text() -> khớp chính xác
contains() -> chứa chuỗi
normalize-space() -> chuẩn hóa khoảng trắng
7. Công thức ghi nhớ
Parent ↕ Child
Ancestor ↕ Descendant
Preceding ↔ Following
Preceding-Sibling ↔ Following-Sibling
8. Điều cần nhớ khi Automation Testing
Ưu tiên sử dụng XPath Axes khi locator khó xác định.
following-sibling và preceding-sibling là hai axes dùng nhiều nhất.
Kết hợp axes với @attribute, text(), contains(), normalize-space().